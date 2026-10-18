# Security Checklist

- [ ] `.env` is ignored by Git.
- [ ] API keys exist only in server-side environment variables.
- [ ] Authentication and authorization are enforced on the backend.
- [ ] Student-facing APIs never expose answer keys before submission.
- [ ] AI generation endpoints require administrator/teacher permissions.
- [ ] AI output is schema-validated and size-limited.
- [ ] Expensive endpoints are rate-limited.
- [ ] Logs do not contain passwords, tokens, or unnecessary student data.
- [ ] Production migrations require review and backup.
- [ ] Dependencies are audited and updated deliberately.
- [ ] Child privacy, consent, and data-retention requirements are reviewed.
