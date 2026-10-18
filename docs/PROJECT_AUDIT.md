# Project Audit — Completed

Status: Audited and upgraded to Fullstack Next.js + Node.js API + MySQL + TasteSkill UI + Vercel App deployment.

## Discovery & Decisions
- **Runtime**: Node.js v22.14.0, npm 10.9.2.
- **Frontend**: Next.js 15 (App Router, React 19, Tailwind CSS, Framer Motion, Canvas Confetti).
- **Backend**: Node.js runtime via Next.js Route Handlers (`src/app/api/...`), Server Actions, and services.
- **Database**: MySQL 8.0+ via Prisma ORM 6.4.
- **UI/UX System**: TasteSkill (`.agents/skills/taste-skill/SKILL.md`) — anti-slop, child-friendly tactile design, custom Google Fonts (`Outfit`, `Fredoka`, `Quicksand`).
- **Security**: Server-only answer keys (`Question.answerKey`), HTTP-only JWT cookies, bcryptjs password hashing.
- **AI Integration**: Google Gemini API (`@google/genai`) generating DRAFT lessons with strict Zod validation.
- **Deployment Target**: Vercel App (`vercel.json`).

## Security Findings & Resolutions
1. **Answer Key Leakage Resolved**: Removed `isCorrect` from `QuestionOption`. Evaluation criteria now exist solely on server in `Question.answerKey`.
2. **Missing Media Resolved**: Added `imageUrl` and `audioUrl` across lessons, vocabulary, and questions for children's listening and phonics.
3. **Database Migration to MySQL**: Migrated Prisma schema to `provider = "mysql"` with `@db.Text` type mappings and connection pooling recommendations.
4. **Child Safety & Guardian Role**: Added `PARENT` to `UserRole` and `parentId` on `User` for guardian supervision.
