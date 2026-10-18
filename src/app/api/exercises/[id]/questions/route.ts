import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { PublicationStatus, UserRole } from "@prisma/client";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(req: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const user = await getCurrentUser();
    const isStaff = user && (user.role === UserRole.ADMIN || user.role === UserRole.TEACHER);

    const exerciseSet = await prisma.exerciseSet.findUnique({
      where: { id },
      include: {
        lesson: {
          select: { id: true, title: true, slug: true },
        },
        questions: {
          orderBy: { position: "asc" },
          select: {
            id: true,
            type: true,
            prompt: true,
            points: true,
            position: true,
            imageUrl: true,
            audioUrl: true,
            // CRITICAL DEFENSE: answerKey and explanation are explicitly EXCLUDED
            options: {
              orderBy: { position: "asc" },
              select: {
                id: true,
                label: true,
                content: true,
                imageUrl: true,
                audioUrl: true,
                position: true,
              },
            },
          },
        },
      },
    });

    if (!exerciseSet) {
      return NextResponse.json({ error: "Exercise set not found" }, { status: 404 });
    }

    if (!isStaff && exerciseSet.status !== PublicationStatus.PUBLISHED) {
      return NextResponse.json({ error: "Exercise set is not published" }, { status: 403 });
    }

    // If user is a student, record or get active attempt
    let attemptId: string | null = null;
    if (user) {
      const attempt = await prisma.attempt.create({
        data: {
          userId: user.userId,
          exerciseSetId: exerciseSet.id,
        },
      });
      attemptId = attempt.id;
    }

    return NextResponse.json({
      exerciseSet: {
        id: exerciseSet.id,
        title: exerciseSet.title,
        description: exerciseSet.description,
        difficulty: exerciseSet.difficulty,
        lesson: exerciseSet.lesson,
        questions: exerciseSet.questions,
      },
      attemptId,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load questions", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
