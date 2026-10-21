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

## EduKids Agents & Skills Registry

Các agents và skills khả dụng trong dự án:

### ⚙️ Vận Hành & Lập Trình (Core Development)
- **Agent Dev (`/developer`):** Chuyên thực thi code Full-Stack (Frontend/Backend) và quản lý vòng lặp task `IN_PROGRESS` ➔ `REVIEW`.
  - *Path:* `.agents/skills/developer/SKILL.md`
- **Frontend Specialist (`/fe`):** Chuyên trách code React/Next.js UI, Tailwind tokens, nút 3D xúc giác và hoạt họa Framer Motion.
  - *Path:* `.agents/skills/fe/SKILL.md`
- **Backend Architecture (`/be`):** Chuyên trách Next.js Route Handlers, Prisma ORM, Auth, Gemini AI và chấm điểm bài tập.
  - *Path:* `.agents/skills/be/SKILL.md`
- **Agent Design (`/design`):** Giám đốc UI/UX & Kids Design System (bảng màu, font chữ, bố cục cho trẻ 4-8 tuổi).
  - *Path:* `.agents/skills/design/SKILL.md`
- **Agent QA (`/qa`):** Kiểm định chất lượng code, chạy test, soát Acceptance Criteria và duyệt `PASS` / `FAIR`.
  - *Path:* `.agents/skills/qa/SKILL.md`
- **Task Planner (`/task-plan`):** Phân tích tính năng và tự động bẻ nhỏ thành danh sách task Backend/Frontend đưa vào `TASKS.md`.
  - *Path:* `.agents/skills/task-plan/SKILL.md`

### 📚 Sáng Tạo Nội Dung Giáo Dục (Curriculum & AI Generators)
- **English Vocab (`/english-vocab`):** Tạo bài học từ vựng song ngữ kèm quiz tương tác.
  - *Path:* `.agents/skills/english-vocab/SKILL.md`
- **English Phonics (`/english-phonics`):** Tạo bài tập ngữ âm, phát âm và vần điệu cho trẻ.
  - *Path:* `.agents/skills/english-phonics/SKILL.md`
- **Math Kids (`/math-kids`):** Tạo bài toán đố vui theo cốt truyện hình ảnh cho trẻ.
  - *Path:* `.agents/skills/math-kids/SKILL.md`
- **Story Creative (`/story-creative`):** Tạo truyện ngụ ngôn và bài học đạo đức ngắn.
  - *Path:* `.agents/skills/story-creative/SKILL.md`

### 🛡️ Kiểm Duyệt & Chuẩn Thiết Kế (Safety & Aesthetics)
- **Pedagogical Review (`/pedagogical-review`):** Kiểm duyệt an toàn tâm lý và tính sư phạm cho trẻ (4-8 tuổi).
  - *Path:* `.agents/skills/pedagogical-review/SKILL.md`
- **Taste Skill (`/taste-skill`):** Hệ thống nguyên lý thiết kế UI/UX cao cấp, chống template AI slop.
  - *Path:* `.agents/skills/taste-skill/SKILL.md`
