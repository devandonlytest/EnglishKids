---
name: task-plan
description: Analyzes feature requests and automatically generates structured Backend and Frontend implementation tasks.
---

# Skill: Task Planner & Architecture Breakdown

## Objective
When given a feature request, analyze its impact on both **Backend (CMS/API/Database)** and **Frontend (UI/Learning App)**, then break it down into atomic, testable tasks.

## Task Generation Rules
1. **Backend Tasks:** Focus on Database schema, RESTful APIs, Admin Authentication, and CMS validation rules.
2. **Frontend Tasks:** Focus on State management, API integration, UI rendering using JSON schemas, and Kid-friendly UX (animations, audio cues).
3. **Acceptance Criteria (AC):** Every task must have clear test conditions.

## Output Format (Markdown Task List)
Generate output ready to append to `TASKS.md` following this format:
- [ ] **[BE-001] [Task Title]**
  - *Description:* ...
  - *Acceptance Criteria:* ...
- [ ] **[FE-001] [Task Title]**
  - *Description:* ...
  - *Acceptance Criteria:* ...
