# Workflow: Audit Project

Perform a read-only audit first.
- Inspect package scripts, dependencies, source tree, config, database setup, and tests.
- Never print secret values.
- Do not modify or delete files during the audit.
- Report actual findings, unknowns, risks, and recommended milestones.
- After approval, write findings to `docs/PROJECT_AUDIT.md`.
