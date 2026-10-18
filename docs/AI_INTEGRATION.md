# AI Integration Plan

## Recommendation
Start with a server-side provider adapter. Do not make the frontend call the AI provider directly. Use the Gemini API only after the API key, model availability, pricing, and data-handling requirements have been verified.

## First AI use case
Admin requests draft lesson or exercise generation with:
- grade
- topic
- CEFR/reading level where applicable
- learning objectives
- number and type of questions
- language of explanation
- difficulty

## Required safeguards
- Validate output with Zod.
- Limit output size and generation count.
- Store job status, provider/model, prompt version, and errors without secrets.
- Save generated content as DRAFT.
- Require human review before publishing.
- Avoid sending student personal information to the model.
- Keep answer keys out of student-facing responses.
- Add rate limits, cost controls, retries, and timeouts.

## Development-agent versus runtime-agent
The coding agent works in the developer's IDE and repository.
The runtime education agent is a feature of the deployed application.
They have different permissions, credentials, logs, and safety boundaries.
