import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { PublicationStatus, UserRole } from "@prisma/client";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const gradeLevel = searchParams.get("grade") ? Number(searchParams.get("grade")) : undefined;
    const requestedStatus = searchParams.get("status") as PublicationStatus | null;

    const user = await getCurrentUser();
    const isStaff = user && (user.role === UserRole.ADMIN || user.role === UserRole.TEACHER);

    // Enforce publication security: students and anonymous users can ONLY see PUBLISHED content
    const statusFilter = isStaff && requestedStatus ? requestedStatus : PublicationStatus.PUBLISHED;

    const lessons = await prisma.lesson.findMany({
      where: {
        status: statusFilter,
        ...(gradeLevel ? { grade: { level: gradeLevel } } : {}),
      },
      select: {
        id: true,
        slug: true,
        title: true,
        summary: true,
        imageUrl: true,
        audioUrl: true,
        status: true,
        source: true,
        publishedAt: true,
        grade: {
          select: {
            level: true,
            name: true,
          },
        },
        _count: {
          select: {
            vocabulary: true,
            grammar: true,
            exerciseSets: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ lessons });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch lessons", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
