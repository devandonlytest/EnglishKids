---
name: be
description: Manages and implements Backend tasks (Next.js API route handlers, Prisma ORM, Auth/Security, Gemini AI services, and CMS endpoints).
---

# Skill: Backend Architecture & Implementation

## Objective
Guide and execute Backend tasks for the EduKids platform, including Database schema design with Prisma, Next.js App Router API handlers (`src/app/api/...`), Authentication, Gemini AI integration, and student quiz scoring.

---

## 🛠 Tech Stack & Core Libraries
- **Runtime & Routing:** Next.js 15 App Router Route Handlers (`src/app/api/**/route.ts`).
- **Database & ORM:** PostgreSQL + Prisma (`prisma/schema.prisma`, `src/lib/db.ts`).
- **Data Validation:** Zod (`zod`, `src/lib/ai-output-schema.ts`).
- **Auth & Security:** JWT (`jsonwebtoken`), Password Hashing (`bcryptjs`), Role Guards (`src/lib/auth.ts`).
- **AI Orchestration:** Google GenAI SDK (`@google/genai`, `src/lib/gemini.ts`).
- **Testing:** Vitest (`npm test`).

---

## 🔒 Mandatory Backend & Safety Rules
1. **Never Expose Answer Keys:** Student-facing endpoints (e.g., `GET /api/v1/exercises/*`) must strip correct answers before returning quiz questions to the client. Answer checking and grading happen strictly server-side.
2. **Draft Lifecycle for AI Content:** Any content generated via AI must be marked with `PublicationStatus.DRAFT` or `IN_REVIEW`. Content requires teacher/admin review before being `PUBLISHED`.
3. **Strict Boundary Validation:** Validate all incoming request payloads (`req.json()`) and AI model outputs using Zod schemas before persisting to the database.
4. **Credential & Secret Protection:** Never log, expose in responses, or commit API keys, database credentials, or password hashes.

---

## 📋 Backend Task Checklist (Roadmap)

### [BE-000] Infrastructure & Core Setup
- [x] Configure Prisma Client singleton (`src/lib/db.ts`).
- [x] Setup environment variable validation (`src/lib/env.ts`).
- [x] Healthcheck endpoint (`GET /api/health`).

### [BE-001] Database Schema & Migrations
- [ ] Maintain Prisma schema (`prisma/schema.prisma`) for:
  - Users & Roles (`ADMIN`, `TEACHER`, `PARENT`, `STUDENT`).
  - Curriculum (`Grade`, `Subject`, `Lesson`).
  - Content items (`VocabularyItem`, `Quiz`, `Question`, `Option`).
  - Student Progress (`Attempt`, `LessonProgress`).
  - AI Jobs tracking (`AiGenerationJob`).
- [ ] Run non-destructive migrations: `npm run db:migrate`.

### [BE-002] Content & CMS CRUD APIs
- [ ] Admin / Teacher endpoints for lesson management:
  - `GET /api/v1/curriculum/lessons` - List lessons with pagination and status filters.
  - `POST /api/v1/curriculum/lessons` - Create a new draft lesson.
  - `PUT /api/v1/curriculum/lessons/[id]` - Update lesson content / status.
  - `DELETE /api/v1/curriculum/lessons/[id]` - Archive or delete lesson.

### [BE-003] Authentication & Authorization
- [ ] `POST /api/v1/auth/login` - Verify credentials, issue JWT access/refresh tokens.
- [ ] `POST /api/v1/auth/register` - Create account with role checks.
- [ ] Route middleware / helpers (`requireAuth`, `requireRole(['ADMIN', 'TEACHER'])`).

### [BE-004] AI Content Generation Service
- [ ] `POST /api/v1/ai/generate` - Orchestrate prompts with Gemini API (`@google/genai`).
- [ ] Parse and validate LLM outputs against module Zod schemas (Phonics, Vocab, Math, Stories).
- [ ] Save output as `DRAFT` in DB and link to `AiGenerationJob`.

### [BE-005] Student Quiz Submission & Grading
- [ ] `POST /api/v1/exercises/submit` - Validate student answer choices, calculate score server-side, record `Attempt`, and return encouraging feedback without revealing remaining test keys.

---

## 💻 Standard API Route Handler Template

```typescript
// src/app/api/v1/curriculum/lessons/route.ts
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

const CreateLessonSchema = z.object({
  title: z.string().min(2).max(100),
  slug: z.string().min(2).max(100),
  gradeId: z.string(),
  subjectId: z.string(),
});

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser(req);
    if (!user || (user.role !== "ADMIN" && user.role !== "TEACHER")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validated = CreateLessonSchema.parse(body);

    const lesson = await db.lesson.create({
      data: {
        ...validated,
        createdById: user.id,
        status: "DRAFT",
      },
    });

    return NextResponse.json({ success: true, data: lesson }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Validation failed", details: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
```
