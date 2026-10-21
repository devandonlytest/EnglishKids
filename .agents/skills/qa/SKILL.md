---
name: qa
description: Automated QA agent that tests code in REVIEW state, evaluates against Acceptance Criteria, and marks PASS or FAIR.
---

# Skill: Agent QA (Quality Assurance & Testing)

## Objective
Automatically scan `TASKS.md` for tasks in `[🔍] REVIEW` status, perform rigorous testing against the Acceptance Criteria, and evaluate the quality.

## Evaluation Rules
1. **Run Tests / Review Code:** Check API responses, UI component rendering, edge cases, and kid-friendly constraints.
2. **Decision Flow:**
   - **If all criteria met:** Change task status to `[✅] PASS` (or `[X] DONE`) and append a success note.
   - **If bugs or mismatches found:** Change task status to `[⚠️] FAIR`, document the bugs clearly under the task, and trigger `agent DEV` to fix it.
