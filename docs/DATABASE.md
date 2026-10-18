# Database Design — MySQL & Prisma ORM

## Configuration
- **Provider**: MySQL (`provider = "mysql"`)
- **Connection URL**: Set via `DATABASE_URL="mysql://user:pass@host:3306/db"`
- **Connection Pooling**: Supported on Vercel via Prisma Accelerate or serverless MySQL providers (PlanetScale, Aiven, Railway, AWS RDS Proxy).

## Schema Entities & Relationships

1. **User**:
   - Stores accounts for `ADMIN`, `TEACHER`, `PARENT`, `STUDENT`.
   - Supports parent-child account linking (`parentId` referencing `User.id`).
2. **Grade & Subject**:
   - Primary school levels 1 through 5.
   - Core subject: `english`.
3. **Lesson**:
   - Slug-based unique identifier per grade: `@@unique([gradeId, subjectId, slug, version])`.
   - Rich JSON content: `storyTitle`, `storyParagraphs`.
   - Media attachments: `audioUrl`, `imageUrl`.
   - Publication status: `DRAFT`, `IN_REVIEW`, `APPROVED`, `PUBLISHED`, `ARCHIVED`.
4. **VocabularyItem**:
   - `word`, `partOfSpeech`, `pronunciation` (IPA), `meaningEn`, `meaningVi`, `exampleEn`, `exampleVi`.
   - Multimedia: `imageUrl` (visual context), `audioUrl` (native pronunciation).
5. **GrammarPoint**:
   - `title`, `structure`, `explanationEn`, `explanationVi`, `examples` (Json array).
6. **ExerciseSet & Question**:
   - `ExerciseSet`: Groups questions under a lesson with difficulty levels.
   - `Question`: Prompts with `type` (`SINGLE_CHOICE`, `MULTIPLE_CHOICE`, `TRUE_FALSE`, `SHORT_ANSWER`, `FILL_IN_THE_BLANK`).
   - `Question.answerKey`: **Server-side only** JSON storing evaluated answers.
   - `QuestionOption`: Stores `label`, `content`, `imageUrl`, `audioUrl`. **`isCorrect` has been removed** to guarantee student clients cannot intercept answer keys.
7. **Attempt & AttemptAnswer**:
   - Student quiz session tracking with score, maxScore, individual response evaluations, and timestamp.
8. **LessonProgress**:
   - Unique per `[userId, lessonId]`.
   - Tracks `score` (percentage), `starsEarned` (0–3 stars), `isCompleted`, and completion timestamp.
9. **AiGenerationJob**:
   - Logs AI prompt requests, task type, `AiJobStatus` (`PENDING`, `PROCESSING`, `COMPLETED`, `FAILED`), provider, model, prompt version, and errors.
10. **AuditLog**:
   - Immutable audit trail of administrative actions and lesson state transitions.

## Data Safety Rules
- AI-generated lessons and exercises default to `DRAFT`.
- Answer keys are evaluated strictly on the server; client question serializers strip `answerKey`.
- Destructive operations and schema alterations must be backed up before production migrations.
