import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { PublicationStatus, UserRole } from "@prisma/client";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(req: Request, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const user = await getCurrentUser();
    const isStaff = user && (user.role === UserRole.ADMIN || user.role === UserRole.TEACHER);

    const lesson = await prisma.lesson.findFirst({
      where: {
        slug,
        ...(isStaff ? {} : { status: PublicationStatus.PUBLISHED }),
      },
      include: {
        grade: true,
        subject: true,
        vocabulary: {
          orderBy: { position: "asc" },
        },
        grammar: {
          orderBy: { position: "asc" },
        },
        exerciseSets: {
          where: isStaff ? {} : { status: PublicationStatus.PUBLISHED },
          select: {
            id: true,
            title: true,
            description: true,
            difficulty: true,
            _count: {
              select: { questions: true },
            },
          },
        },
      },
    });

    if (!lesson) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }

    return NextResponse.json({ lesson });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch lesson", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
