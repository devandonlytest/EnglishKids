# EduForKids — English

Starter scaffold for an English-learning platform for children.

## Goals
- Build a maintainable Node.js application with an English curriculum.
- Use AI coding agents to plan, implement, test, and maintain the project.
- Keep generated learning content as drafts until reviewed.
- Keep API keys and answer keys on the server.

## Before running
This is a starter scaffold, not a finished application. Review the audit and architecture docs, then choose the frontend and backend framework before implementing the UI.

### Suggested stack
- Node.js LTS
- TypeScript
- Express (API)
- PostgreSQL
- Prisma ORM
- Zod for request and AI-output validation
- Vitest for tests
- React/Vite for frontend when ready

The starter package uses TypeScript + Express as an API foundation. The frontend can be added in a separate `apps/web` workspace later.

## Setup
1. Install Node.js LTS and PostgreSQL.
2. Copy `.env.example` to `.env` and update local values.
3. Install dependencies: `npm install`
4. Generate Prisma client: `npm run db:generate`
5. Validate schema: `npm run db:validate`
6. Create the initial migration against a local development database: `npm run db:migrate`
7. Start development server: `npm run dev`

Do not run migrations against production without review and a backup.

## Suggested first milestones
1. Confirm requirements and architecture.
2. Implement authentication and roles.
3. Implement subjects, grade levels, lessons, vocabulary, grammar, and quizzes.
4. Add AI content generation behind an admin-only endpoint.
5. Add student practice and progress tracking.
6. Add automated tests and CI.

See `docs/` and `.agents/` for the project plan and coding-agent workflows.
