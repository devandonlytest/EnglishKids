# Skill: Database Migration

- Confirm the target environment is local development, staging, or production.
- Inspect the current schema and migration history first.
- Prefer additive, reversible changes.
- Never reset or drop a database to make a migration pass without explicit approval.
- Do not print database credentials.
- Explain data backfill, indexes, constraints, lock risks, and rollback strategy.
- Run schema validation and tests after migration.
