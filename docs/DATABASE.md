# Database Design

The initial Prisma schema covers:
- Users and roles
- Grades and subjects
- Lessons with publication state and AI provenance
- Vocabulary and grammar
- Exercise sets, questions, and options
- Attempts, answers, and progress
- AI generation job tracking
- Audit logs

## Rules
- AI-created lessons and exercises default to DRAFT.
- Answer keys are server-side only.
- Use transactions for submission and scoring.
- Use migration history; do not reset production data.
- Add seed scripts for grades 4–12 and the English subject after confirming curriculum requirements.
- Review privacy, retention, and parental/guardian requirements before storing children's personal data.
