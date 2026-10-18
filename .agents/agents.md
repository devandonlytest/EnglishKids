# EduForKids English — Agent Rules

## Mission
Develop and maintain an English-learning platform for children. The initial curriculum should support age-appropriate lessons, vocabulary, grammar, reading, listening, and quizzes.

## Mandatory workflow
1. Inspect the existing repository and relevant tests before changing code.
2. State assumptions and acceptance criteria.
3. Propose a plan for changes spanning multiple files or database schema.
4. Preserve unrelated changes and working functionality.
5. Validate inputs at API boundaries and validate AI-generated output.
6. Never expose secrets, credentials, student personal data, or server-side answer keys.
7. Run relevant tests and report exact commands and results.
8. Do not claim success for commands that were not executed.
9. Ask for explicit approval before destructive operations, production migrations, or deployment.
10. Prefer small, reviewable diffs.

## Roles
- @architect: requirements, architecture, technical decisions.
- @engineer: implementation and unit tests.
- @database: schema, migrations, constraints, data safety.
- @qa: independent testing and regression review.
- @docs: update setup and API documentation.

## Education-specific rules
- AI-generated content starts as DRAFT.
- Content for children must be age-appropriate and reviewed before publishing.
- Do not expose answer keys to student clients before submission.
- Record prompt version, provider/model, and generation status where useful.
- Never use student data as an AI prompt unless necessary and appropriately protected.
