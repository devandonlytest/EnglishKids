import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { PublicationStatus, UserRole } from "@prisma/client";

interface RouteParams {
  params: Promise<{ slug: string }>;
}

const statusUpdateSchema = z.object({
  status: z.enum(["DRAFT", "IN_REVIEW", "APPROVED", "PUBLISHED", "ARCHIVED"]),
});

export async function POST(req: Request, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const user = await getCurrentUser();

    if (!user || (user.role !== UserRole.ADMIN && user.role !== UserRole.TEACHER)) {
      return NextResponse.json({ error: "Unauthorized. Teacher or Admin role required." }, { status: 403 });
    }

    const body = await req.json();
    const { status } = statusUpdateSchema.parse(body);

    const lesson = await prisma.lesson.findFirst({
      where: { slug },
    });

    if (!lesson) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }

    const updated = await prisma.$transaction(async (tx) => {
      const updatedLesson = await tx.lesson.update({
        where: { id: lesson.id },
        data: {
          status: status as PublicationStatus,
          reviewedById: user.userId,
          publishedAt: status === "PUBLISHED" ? new Date() : lesson.publishedAt,
        },
      });

      // Also update linked exercise sets if publishing
      if (status === "PUBLISHED") {
        await tx.exerciseSet.updateMany({
          where: { lessonId: lesson.id },
          data: { status: PublicationStatus.PUBLISHED },
        });
      }

      // Record audit log
      await tx.auditLog.create({
        data: {
          actorUserId: user.userId,
          action: "UPDATE_LESSON_STATUS",
          entityType: "Lesson",
          entityId: lesson.id,
          metadata: { previousStatus: lesson.status, newStatus: status, slug },
        },
      });

      return updatedLesson;
    });

    return NextResponse.json({
      message: `Lesson status updated to ${status}`,
      lesson: updated,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid status value", details: error.errors }, { status: 422 });
    }
    return NextResponse.json(
      { error: "Failed to update publication status", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
