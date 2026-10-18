import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { AttemptStatus, QuestionType } from "@prisma/client";

interface RouteParams {
  params: Promise<{ id: string }>;
}

const submitSchema = z.object({
  attemptId: z.string().optional(),
  responses: z.array(
    z.object({
      questionId: z.string(),
      answer: z.unknown(),
    })
  ),
});

export async function POST(req: Request, { params }: RouteParams) {
  try {
    const { id: exerciseSetId } = await params;
    const user = await getCurrentUser();
    const body = await req.json();
    const data = submitSchema.parse(body);

    const exerciseSet = await prisma.exerciseSet.findUnique({
      where: { id: exerciseSetId },
      include: {
        questions: {
          include: { options: true },
        },
        lesson: {
          select: { id: true },
        },
      },
    });

    if (!exerciseSet) {
      return NextResponse.json({ error: "Exercise set not found" }, { status: 404 });
    }

    let totalScore = 0;
    let maxPossibleScore = 0;

    const gradedAnswers: Array<{
      questionId: string;
      isCorrect: boolean;
      pointsEarned: number;
      explanation: string | null;
      correctAnswer: unknown;
    }> = [];

    // Evaluate each question using server-side answer keys
    for (const q of exerciseSet.questions) {
      maxPossibleScore += q.points;
      const studentSub = data.responses.find((r) => r.questionId === q.id);
      const studentAns = studentSub?.answer;
      let isCorrect = false;

      const rawKey = q.answerKey as Record<string, unknown>;

      if (q.type === QuestionType.SINGLE_CHOICE) {
        const expected = String(rawKey?.correctOptionLabel ?? "").trim().toUpperCase();
        const actual = String(
          typeof studentAns === "object" && studentAns !== null && "selectedOptionLabel" in studentAns
            ? (studentAns as { selectedOptionLabel: string }).selectedOptionLabel
            : studentAns ?? ""
        )
          .trim()
          .toUpperCase();
        isCorrect = expected === actual;
      } else if (q.type === QuestionType.TRUE_FALSE) {
        const expected = Boolean(rawKey?.correctValue);
        const actual = Boolean(studentAns);
        isCorrect = expected === actual;
      } else if (q.type === QuestionType.MULTIPLE_CHOICE) {
        const expected = Array.isArray(rawKey?.correctOptionLabels)
          ? (rawKey.correctOptionLabels as string[]).map((s) => String(s).trim().toUpperCase()).sort()
          : [];
        const actual = Array.isArray(studentAns)
          ? studentAns.map((s) => String(s).trim().toUpperCase()).sort()
          : [];
        isCorrect = JSON.stringify(expected) === JSON.stringify(actual);
      } else if (
        q.type === QuestionType.SHORT_ANSWER ||
        q.type === QuestionType.FILL_IN_THE_BLANK
      ) {
        const accepted = Array.isArray(rawKey?.acceptedAnswers)
          ? (rawKey.acceptedAnswers as string[])
          : [];
        const isCaseSensitive = Boolean(rawKey?.caseSensitive);
        const actualStr = String(studentAns ?? "").trim();

        isCorrect = accepted.some((acc) =>
          isCaseSensitive
            ? acc.trim() === actualStr
            : acc.trim().toLowerCase() === actualStr.toLowerCase()
        );
      }

      const pointsEarned = isCorrect ? q.points : 0;
      totalScore += pointsEarned;

      gradedAnswers.push({
        questionId: q.id,
        isCorrect,
        pointsEarned,
        explanation: q.explanation,
        correctAnswer: q.answerKey,
      });
    }

    const percentage = maxPossibleScore > 0 ? (totalScore / maxPossibleScore) * 100 : 0;
    const starsEarned = percentage >= 85 ? 3 : percentage >= 60 ? 2 : percentage >= 30 ? 1 : 0;

    // Database updates within transaction if user is logged in
    if (user) {
      await prisma.$transaction(async (tx) => {
        // Find or create attempt
        const attempt = data.attemptId
          ? await tx.attempt.findUnique({ where: { id: data.attemptId } })
          : await tx.attempt.create({
              data: {
                userId: user.userId,
                exerciseSetId: exerciseSet.id,
              },
            });

        if (attempt) {
          // Record answers
          for (const ans of gradedAnswers) {
            const studentSub = data.responses.find((r) => r.questionId === ans.questionId);
            await tx.attemptAnswer.upsert({
              where: {
                attemptId_questionId: {
                  attemptId: attempt.id,
                  questionId: ans.questionId,
                },
              },
              update: {
                response: (studentSub?.answer ?? {}) as object,
                isCorrect: ans.isCorrect,
                pointsEarned: ans.pointsEarned,
              },
              create: {
                attemptId: attempt.id,
                questionId: ans.questionId,
                response: (studentSub?.answer ?? {}) as object,
                isCorrect: ans.isCorrect,
                pointsEarned: ans.pointsEarned,
              },
            });
          }

          // Complete attempt
          await tx.attempt.update({
            where: { id: attempt.id },
            data: {
              status: AttemptStatus.GRADED,
              submittedAt: new Date(),
              score: totalScore,
              maxScore: maxPossibleScore,
            },
          });
        }

        // Update student's lesson progress
        await tx.lessonProgress.upsert({
          where: {
            userId_lessonId: {
              userId: user.userId,
              lessonId: exerciseSet.lesson.id,
            },
          },
          update: {
            score: Math.round(percentage),
            starsEarned: Math.max(starsEarned, 0),
            isCompleted: percentage >= 60,
            completedAt: percentage >= 60 ? new Date() : undefined,
          },
          create: {
            userId: user.userId,
            lessonId: exerciseSet.lesson.id,
            score: Math.round(percentage),
            starsEarned,
            isCompleted: percentage >= 60,
            completedAt: percentage >= 60 ? new Date() : undefined,
          },
        });
      });
    }

    return NextResponse.json({
      score: totalScore,
      maxScore: maxPossibleScore,
      percentage: Math.round(percentage),
      starsEarned,
      isPassed: percentage >= 60,
      gradedAnswers,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid submission data", details: error.errors }, { status: 422 });
    }
    return NextResponse.json(
      { error: "Failed to grade submission", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
