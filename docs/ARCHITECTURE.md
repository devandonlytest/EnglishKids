# Architecture — EduForKids English

## Proposed architecture
- Frontend: React + Vite (to be added after requirements are confirmed).
- Backend: Node.js + TypeScript + Express.
- Database: PostgreSQL.
- ORM/migrations: Prisma.
- Validation: Zod.
- Tests: Vitest.
- AI provider: server-side adapter, initially optional.

## Core modules
- Authentication and authorization
- Curriculum: grades, subjects, lessons
- Vocabulary and grammar
- Exercise sets and questions
- Quiz attempts, scoring, and progress
- AI generation jobs and review workflow
- Audit logs and administration

## Security boundaries
- Keep provider API keys on the server.
- Enforce role-based access control on every protected API.
- Do not return answer keys to student clients before submission.
- Rate-limit expensive AI endpoints.
- Validate generated content before persistence.
- Require human review before publication.

## Decision gate
Confirm project requirements and target deployment before adding frontend, auth provider, queues, file storage, or production infrastructure.
