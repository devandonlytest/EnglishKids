---
name: fe
description: Manages and implements Frontend tasks with an automated Design -> Dev -> QA -> PASS pipeline for kid-friendly UI.
---

# Skill: Frontend Architecture & UI Implementation

## Objective
Guide and execute Frontend tasks for the EduKids learning platform. Build joyful, tactile, accessible, and child-safe (ages 4-8) user interfaces in Next.js 15 / React using Tailwind CSS, Framer Motion, and Lucide React.

---

## ⚡ Autonomous Feature Pipeline (Design ➔ Dev ➔ QA ➔ PASS)

When the user enters a feature command (e.g., `/fe Tạo màn hình login` or `/fe Thêm flashcard từ vựng`), **the agent must execute the following 4-step autonomous loop without requiring manual user intervention**:

### 1. Auto-Tasking & ID Generation
- Read [`.agents/TASKS.md`](../TASKS.md).
- Find the highest existing task IDs (e.g., `FE-004`, `BE-004`).
- Automatically assign the next auto-incremented ID:
  - Frontend: `FE-00X` (e.g. `FE-005: Xây dựng màn hình đăng nhập`).
  - Backend (if APIs/schemas are needed): `BE-00X` (e.g. `BE-005: API xác thực & session`).
- Append the new task(s) to `TASKS.md` under `🔴 TODO` with clear Description and Acceptance Criteria (AC).

### 2. Role @Design (UI Blueprint & TasteSkill)
- Apply [TasteSkill anti-slop guidelines](../taste-skill/SKILL.md):
  - Output a 1-line **Design Read** before code generation.
  - Calibrate the Three Dials: `DESIGN_VARIANCE: 7-8`, `MOTION_INTENSITY: 8-9`, `VISUAL_DENSITY: 3-4`.
  - Font: `font-fun` (Baloo 2 rounded/bubbly), `font-display`/`font-heading` (Nunito rounded), `font-body` (Quicksand) — 100% Vietnamese Unicode subsets.
  - Palette: Warm & playful (`brand-honey`, `brand-azure`, `brand-mint`, etc. — zero AI-purple).
  - Layout: Large buttons, 3D tactile push shadows, generous padding, mascot guide.

### 3. Role @Dev (Implementation)
- Transition task in `TASKS.md` from `[ ] TODO` ➔ `[~] IN_PROGRESS`.
- Implement necessary Backend Route Handlers (`src/app/api/...`) if required by the feature.
- Implement React / Next.js Components (`src/components/...` or `src/app/.../page.tsx`).
- Ensure all interactive elements follow kid-friendly touch sizes ($\ge 56\text{px}$).
- Once code is in place and self-tested, transition status from `[~] IN_PROGRESS` ➔ `[🔍] REVIEW`.

### 4. Role @QA (Automated Verification)
- Run tests (`npm test`) or build checks to ensure no syntax/runtime breakage.
- Verify all Acceptance Criteria (AC) and kid-safe guidelines.
- **Decision:**
  - **If criteria met:** Update task in `TASKS.md` to `[✅] PASS` (or `[X] DONE`) and append completion notes.
  - **If bugs found:** Update task to `[⚠️] FAIR`, document the exact defect, and **DEV automatically re-opens `IN_PROGRESS` and fixes it immediately** until `PASS` is achieved.

---

## 🎨 Design System & Theme Tokens
The project is configured with a custom Tailwind design system defined in `tailwind.config.ts`:

- **Brand Colors:**
  - `brand-honey` (`#F59E0B`): Primary CTA, stars, highlights
  - `brand-coral` (`#F43F5E`): Energetic accents, alerts
  - `brand-azure` (`#0284C7`): Math & logic cards, progress bars
  - `brand-sage` (`#10B981`): Success states, correct answer confirmation
  - `brand-cream` (`#FFFBEB`): Page background tint
  - `brand-mint` (`#ECFDF5`): Soft card backgrounds
  - `brand-lavender` (`#F5F3FF`): Stories and reading themes
- **Typography (100% Vietnamese Unicode Compliant):**
  - `font-fun`: Baloo 2 (`var(--font-baloo)`) — Headings, playful badges, tactile 3D buttons
  - `font-body`: Quicksand (`var(--font-quicksand)`) — Explanations, bilingual hints, lesson stories
  - `font-display` / `font-heading`: Nunito (`var(--font-nunito)`) — Hero titles, main sections
- **Tactile Shadows (3D Buttons):**
  - Default: `shadow-tactile` (`0 6px 0 0 rgba(0, 0, 0, 0.08)`)
  - Active/Pressed: `active:translate-y-1 active:shadow-tactile-active`
- **Border Radius:** `rounded-3xl` (28px), `rounded-4xl` (36px), or `rounded-full` for pill tags.

---

## 🧸 Kid-Friendly UX Guidelines (Ages 4-8)
1. **Large Touch Targets:** Minimum button size `56px` to `64px` height with generous padding (`px-6 py-4`).
2. **Tactile Push Feedback:** Buttons must give physical feedback when clicked/tapped (press down effect with shadow reduction).
3. **Audio-Visual Affirmation:**
   - On correct answer: Trigger celebration confetti (`canvas-confetti`) + happy tone/avatar chime.
   - On wrong answer: Gentle wobble/shake animation with warm encouraging words ("Try again! 🌟"). Never display harsh red alerts.
4. **Bilingual Accessibility:** English target words are highlighted with pronunciation guide and simple Vietnamese meaning.
5. **Read Aloud Support:** Integrate Web Speech API (`window.speechSynthesis`) or native audio cues for every vocabulary item and story sentence.

---

## 📋 Frontend Task Checklist (Roadmap)

### [FE-000] Foundation & Navigation
- [x] Responsive Kids Navigation bar (`src/components/Navbar.tsx`) with mascot avatar & star counter.
- [x] Configure Tailwind theme tokens, rounded corners, and tactile shadow utilities.
- [x] Global layout wrapper with soft cream background (`src/app/layout.tsx`).

### [FE-001] Interactive Vocabulary Learning Component
- [ ] Create `VocabularyCard.tsx` displaying:
  - Big illustrated emoji or image.
  - Target English word (Large `font-fun` text).
  - Audio speech button (TTS trigger).
  - Vietnamese meaning & sample sentence.
  - Interactive flip / reveal interaction.

### [FE-002] API Integration & Data Fetching
- [ ] Fetch lesson lists and details from `/api/v1/curriculum/lessons`.
- [ ] Implement friendly loading skeletons (pulsing cartoon cards) and network retry states.
- [ ] Support local caching with React hooks.

### [FE-003] Interactive Quiz & Math Puzzles
- [ ] Build `QuizRunner.tsx` component:
  - Single/Multiple choice 2x2 large grid buttons.
  - Visual math representation (candies, apples, stars emojis).
  - Framer motion bounce-in transitions between questions.
  - Confetti explosion upon completing the quiz.
  - Server submission to `POST /api/v1/exercises/submit`.

### [FE-004] Admin CMS Dashboard
- [ ] Dashboard layout for teachers/parents:
  - List of draft and published lessons.
  - Lesson creation modal with AI generation trigger (`POST /api/v1/ai/generate`).
  - Preview mode showing how the child will see the lesson.

---

## 💻 Standard Component Templates

### 1. Tactile 3D Push Button (`KidsButton.tsx`)
```tsx
"use client";

import React from "react";
import { motion } from "framer-motion";

interface KidsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "honey" | "azure" | "sage" | "coral";
  size?: "md" | "lg";
}

const colorStyles = {
  honey: "bg-amber-400 hover:bg-amber-500 text-slate-900 border-b-4 border-amber-600",
  azure: "bg-sky-400 hover:bg-sky-500 text-white border-b-4 border-sky-600",
  sage: "bg-emerald-400 hover:bg-emerald-500 text-white border-b-4 border-emerald-600",
  coral: "bg-rose-400 hover:bg-rose-500 text-white border-b-4 border-rose-600",
};

export function KidsButton({
  children,
  variant = "honey",
  size = "lg",
  className = "",
  ...props
}: KidsButtonProps) {
  const sizeStyle = size === "lg" ? "px-6 py-4 text-xl" : "px-4 py-2.5 text-base";

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ y: 3 }}
      className={`rounded-2xl font-black font-fun tracking-wide shadow-tactile transition-colors select-none ${colorStyles[variant]} ${sizeStyle} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
```

### 2. Audio Pronunciation Helper (Web Speech API)
```tsx
export function speakWord(text: string, lang = "en-US") {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = 0.85; // Slightly slower for kids
  utterance.pitch = 1.1; // Friendly pitch
  window.speechSynthesis.speak(utterance);
}
```
