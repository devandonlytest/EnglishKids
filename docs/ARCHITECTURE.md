# Architecture — EduForKids English

## Overview
EduForKids is an interactive English-learning platform designed specifically for children (ages 6–11, Primary School Grades 1–5).

## Technology Stack
- **Frontend**: Next.js 15 (App Router, React 19, Server Components & Client Components).
- **Backend / API**: Node.js runtime via Next.js Route Handlers (`src/app/api/...`), Server Actions, and internal services.
- **Database**: MySQL 8.0+ via Prisma ORM (`provider = "mysql"`).
- **UI/UX System**: TasteSkill (Anti-slop design directives, playful tactile physics, bespoke child-friendly typography: `Outfit`, `Fredoka`, `Quicksand`).
- **Icons & Motion**: Lucide React, Phosphor Icons, Framer Motion (spring physics), Canvas Confetti.
- **AI Integration**: Google Gemini API (`@google/genai`, `gemini-2.5-flash`) for server-side generation of draft lessons, vocabulary with IPA, and quiz sets.
- **Validation**: Zod (strict schema enforcement for environment variables, API requests, and AI outputs).
- **Testing**: Vitest.
- **Deployment Platform**: Vercel App (`vercel.json`, optimized serverless build with Prisma generate).

## Core Modules & Boundaries
1. **Authentication & RBAC (`src/lib/auth.ts`)**:
   - Roles: `ADMIN`, `TEACHER`, `PARENT`, `STUDENT`.
   - Security: HTTP-only, SameSite secure cookies with signed JWT tokens. Passwords hashed using `bcryptjs`.
2. **Curriculum Engine (`src/app/api/curriculum/...`)**:
   - Grades 1–5, English Subject, Lessons, Multimedia Vocabulary (with IPA pronunciation, audio, images), Grammar Points.
   - Publication Lifecycle: `DRAFT` $\rightarrow$ `IN_REVIEW` $\rightarrow$ `APPROVED` $\rightarrow$ `PUBLISHED`.
   - Student Protection: Public and student-facing endpoints strictly serve `PUBLISHED` content only.
3. **Exercise & Gamified Quiz Engine (`src/app/api/exercises/...`)**:
   - Zero Answer Key Leakage: Question endpoints explicitly strip `answerKey` and `explanation` before serving to clients.
   - Server-Side Grading Engine: Evaluates single choice, multiple choice, true/false, and text fill-in questions inside a secure database transaction.
   - Progress Tracking: Computes scores, stars (1–3 stars), and completion state stored in `LessonProgress` and `Attempt`.
4. **AI Generation Pipeline (`src/app/api/ai/...`)**:
   - Accessible only to authorized staff (`ADMIN`, `TEACHER`).
   - Every AI-generated lesson defaults to `PublicationStatus.DRAFT`.
   - Tracked in `AiGenerationJob` with `sourceModel`, `promptVersion`, and audit logging.
5. **Vercel Deployment Architecture**:
   - Unified fullstack application running on Vercel Serverless Node.js runtime.
   - Singleton Prisma client (`src/lib/db.ts`) with connection pooling support.
