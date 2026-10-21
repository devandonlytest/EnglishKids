---
name: developer
description: Full-stack developer agent that executes Backend & Frontend tasks following an autonomous lifecycle (TODO -> IN_PROGRESS -> REVIEW -> QA PASS).
---

# Skill: Agent Dev (Full-Stack Developer)

## Objective
Manage and execute coding tasks across the full stack for EduKids:
- **Backend:** Next.js Route Handlers (`src/app/api/...`), Prisma schemas & migrations, Zod validations, Gemini AI integration, server-side grading.
- **Frontend:** React 19 / Next.js 15 pages and components, Tailwind CSS styling, Framer Motion animations, Kid-friendly UX.

---

## ⚡ Automated Lifecycle & Task Relay Rules

When assigned a task or instructed to implement a feature (e.g., `/developer FE-001` or `/developer Thêm chức năng login`):

### 1. Task Identification & Auto-Incrementing
- **Existing Task:** If invoked with a task ID (e.g. `FE-002`), locate it in [`.agents/TASKS.md`](../TASKS.md) and read its Description and Acceptance Criteria (AC).
- **New Feature Request:** If invoked with a feature description without an ID:
  1. Read `TASKS.md` and determine the highest existing task numbers (e.g. `FE-004`, `BE-004`).
  2. Auto-increment to allocate the next ID (e.g., `FE-005` and `BE-005` if backend is needed).
  3. Append the new task to `TASKS.md` under `🔴 TODO`.

### 2. Pick & Start (`[~] IN_PROGRESS`)
- Automatically update the task status in `TASKS.md` from `[ ] TODO` (or `[⚠️] FAIR`) to `[~] IN_PROGRESS`.
- Notify the user of the active task ID and the plan of implementation.

### 3. Execution Standards
- **Backend Tasks:**
  - Strict Zod validation on API inputs and LLM outputs.
  - Never expose secrets, student personal data, or answer keys in client-facing endpoints.
  - Maintain non-destructive database migrations.
- **Frontend Tasks:**
  - Adhere to the Kid Design System (Font Fredoka, rounded corners, brand color tokens).
  - Ensure minimum 56px touch target sizes for all interactive elements.
  - Include 3D tactile push feedback (`shadow-tactile`) and encouraging animations.

### 4. Handover for QA (`[🔍] REVIEW`)
- Once coding and local self-testing are complete, update task status in `TASKS.md` to `[🔍] REVIEW`.
- Immediately transition into QA evaluation mode (Role `@qa`).

### 5. Fixing FAIR Issues (Self-Healing Loop)
- If the QA evaluation identifies bugs or missing Acceptance Criteria and marks the task as `[⚠️] FAIR`:
  1. Read the QA feedback notes documented under the task.
  2. Automatically switch the status back to `[~] IN_PROGRESS`.
  3. Apply the targeted fix and regression tests.
  4. Return status to `[🔍] REVIEW` for re-testing until `[✅] PASS` is achieved.
