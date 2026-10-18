import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { generateAiDraftLesson, PROMPT_VERSION } from "@/lib/gemini";
import { AiJobStatus, ContentSource, PublicationStatus, QuestionType, UserRole } from "@prisma/client";

const requestSchema = z.object({
  topic: z.string().min(2).max(100),
  gradeLevel: z.number().int().min(1).max(5),
  focusAreas: z.string().max(200).optional(),
  vocabularyCount: z.number().int().min(2).max(10).default(4),
  questionCount: z.number().int().min(1).max(10).default(3),
});

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== UserRole.ADMIN && user.role !== UserRole.TEACHER)) {
      return NextResponse.json({ error: "Unauthorized. Teacher or Admin role required." }, { status: 403 });
    }

    const body = await req.json();
    const data = requestSchema.parse(body);

    const grade = await prisma.grade.findUnique({
      where: { level: data.gradeLevel },
    });
    if (!grade) {
      return NextResponse.json({ error: `Grade ${data.gradeLevel} not found` }, { status: 404 });
    }

    const subject = await prisma.subject.findFirst({
      where: { slug: "english" },
    });
    if (!subject) {
      return NextResponse.json({ error: "English subject not found" }, { status: 404 });
    }

    // 1. Create AI Generation Job Record
    const job = await prisma.aiGenerationJob.create({
      data: {
        requestedById: user.userId,
        taskType: "GENERATE_LESSON_DRAFT",
        input: data as object,
        status: AiJobStatus.PROCESSING,
        provider: "Google Gemini",
        model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
        promptVersion: PROMPT_VERSION,
      },
    });

    try {
      // 2. Call Gemini API
      const generated = await generateAiDraftLesson(data);

      // Unique slug handling
      const baseSlug = generated.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const timestampSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

      // 3. Save Lesson as DRAFT (Defense rule: AI content starts as DRAFT)
      const lesson = await prisma.lesson.create({
        data: {
          gradeId: grade.id,
          subjectId: subject.id,
          createdById: user.userId,
          slug: timestampSlug,
          title: generated.title,
          summary: generated.summary,
          learningGoals: generated.learningGoals as object,
          content: generated.content as object,
          status: PublicationStatus.DRAFT, // MUST BE DRAFT
          source: ContentSource.AI,
          sourceModel: process.env.GEMINI_MODEL || "gemini-2.5-flash",
          promptVersion: PROMPT_VERSION,
          vocabulary: {
            create: generated.vocabulary.map((v, index) => ({
              word: v.word,
              partOfSpeech: v.partOfSpeech,
              pronunciation: v.pronunciation,
              meaningEn: v.meaningEn,
              meaningVi: v.meaningVi,
              exampleEn: v.exampleEn,
              exampleVi: v.exampleVi,
              imageUrl: v.imageUrl,
              audioUrl: v.audioUrl,
              position: index,
            })),
          },
          grammar: generated.grammar
            ? {
                create: generated.grammar.map((g, index) => ({
                  title: g.title,
                  structure: g.structure,
                  explanationEn: g.explanationEn,
                  explanationVi: g.explanationVi,
                  examples: (g.examples ?? []) as object,
                  position: index,
                })),
              }
            : undefined,
          exerciseSets: generated.exercises
            ? {
                create: [
                  {
                    title: generated.exercises.title,
                    description: generated.exercises.description,
                    status: PublicationStatus.DRAFT,
                    source: ContentSource.AI,
                    questions: {
                      create: generated.exercises.questions.map((q, qIndex) => ({
                        type: QuestionType.SINGLE_CHOICE,
                        prompt: q.prompt,
                        points: q.points,
                        position: qIndex,
                        explanation: q.explanation,
                        answerKey: q.answerKey as object,
                        options: q.options
                          ? {
                              create: q.options.map((opt, oIndex) => ({
                                label: opt.label,
                                content: opt.content,
                                position: oIndex,
                              })),
                            }
                          : undefined,
                      })),
                    },
                  },
                ],
              }
            : undefined,
        },
        include: {
          vocabulary: true,
          grammar: true,
          exerciseSets: {
            include: { questions: { include: { options: true } } },
          },
        },
      });

      // 4. Update Job to COMPLETED
      await prisma.aiGenerationJob.update({
        where: { id: job.id },
        data: {
          status: AiJobStatus.COMPLETED,
          completedAt: new Date(),
          output: { lessonId: lesson.id, slug: lesson.slug } as object,
        },
      });

      return NextResponse.json({
        message: "AI Draft Lesson generated successfully. Saved as DRAFT pending review.",
        jobId: job.id,
        lesson,
      });
    } catch (genError) {
      // Mark job as FAILED
      await prisma.aiGenerationJob.update({
        where: { id: job.id },
        data: {
          status: AiJobStatus.FAILED,
          completedAt: new Date(),
          errorCode: "GENERATION_FAILED",
          errorMessage: genError instanceof Error ? genError.message : "Unknown AI error",
        },
      });
      throw genError;
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Validation failed", details: error.errors }, { status: 422 });
    }
    return NextResponse.json(
      {
        error: "AI generation failed",
        details: error instanceof Error ? error.message : "Internal error",
      },
      { status: 500 }
    );
  }
}
