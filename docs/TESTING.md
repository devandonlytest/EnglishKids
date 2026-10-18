# Testing Strategy

## Unit tests
- Request and AI-output schemas
- Scoring logic
- Curriculum validation
- Permission policies

## Integration tests
- Database persistence and foreign-key constraints
- Lesson draft/review/publish transitions
- Quiz submission and scoring
- AI provider error and timeout handling

## Security tests
- Student cannot access admin routes
- Student cannot fetch answer keys before submission
- Unauthorized users cannot publish content
- Invalid AI output is not persisted

## Release checks
- Run tests
- Run TypeScript build
- Validate Prisma schema
- Inspect Git diff
- Verify migration plan and backups
