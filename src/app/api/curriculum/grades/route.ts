import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { PublicationStatus } from "@prisma/client";

export async function GET() {
  try {
    const rawGrades = await prisma.grade.findMany({
      orderBy: { level: "asc" },
      include: {
        lessons: {
          where: {
            status: PublicationStatus.PUBLISHED,
          },
          select: { id: true },
        },
      },
    });

    const grades = rawGrades.map((g) => ({
      id: g.id,
      level: g.level,
      name: g.name,
      lessonCount: g.lessons.length,
    }));

    return NextResponse.json({ grades });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch grades", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
