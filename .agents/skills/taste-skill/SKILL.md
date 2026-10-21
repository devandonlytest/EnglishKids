---
name: taste-skill
description: Anti-slop UI/UX frontend design framework from Leonxlnx/taste-skill. Enforces brief inference, the Three Dials (Variance, Motion, Density), bespoke typography, tactile physics, and zero generic AI templates.
---

# TasteSkill: Anti-Slop Frontend & UX Design Framework

> Based on [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (v2) — adapted for EduKids.

## 🎯 Core Philosophy: Banishing AI Slop
Default LLM code generation falls back to predictable, lazy "AI slop":
- ❌ Centered 3-line headline with generic subtext.
- ❌ Predictable 3-column equal feature cards.
- ❌ "AI-purple" or monotonous neon gradient backgrounds.
- ❌ Monotonous system fonts (`Inter`, default `sans-serif`).
- ❌ Flat, static layouts with zero physical materiality or tactile feedback.

**TasteSkill replaces lazy defaults with intentional art direction, rigorous brief inference, and tactile sensory feedback.**

---

## 🧭 Section 0: Brief Inference (Read the Room First)
Before writing any code or HTML/CSS, the agent must inspect the context and output a **Design Read**:

### 0.A Inferred Signals
1. **Target Audience:** Children (ages 4–8) and parents/teachers. Needs high clarity, playful warmth, and zero cognitive friction.
2. **Page Kind:** Interactive learning screen, quiz exercise, flashcard deck, or admin dashboard.
3. **Vibe Cues:** Tactile, joyful, encouraging, soft-rounded, energetic without being noisy.

### 0.B Mandatory Output: "Design Read"
Before rendering code, output a 1-line **Design Read**:
> *Design Read: [Inferred Vibe] + [Typography Pairing] + [Dominant Palette] + [Core Tactile Interaction]*

---

## 🎛 Section 1: The Three Dials (1–10 Scale)

Every screen or component must calibrate the three global design dials:

| Dial | Scale (1–10) | EduKids Standard | Meaning & Application |
| :--- | :---: | :---: | :--- |
| **`DESIGN_VARIANCE`** | 1 (Rigid grid) ➔ 10 (Asymmetric art) | **7 – 8** | Avoid uniform 3-card rows. Use asymmetric hero layouts, floating sticker badges, split-screen learning decks, and playful cards. |
| **`MOTION_INTENSITY`** | 1 (Static) ➔ 10 (Physics engine) | **8 – 9** | Spring physics (`stiffness: 120, damping: 14`), tactile button push (`:active scale-[0.98]`), confetti celebrations, wobble on error. |
| **`VISUAL_DENSITY`** | 1 (Airy gallery) ➔ 10 (Cockpit) | **3 – 4** | Generous whitespace, big touch targets ($\ge 56\text{px}$), maximum 1 primary task per screen for young minds. |

---

## 🎨 Section 2: Anti-Slop Aesthetic Directives

### 1. Typography with Soul (No Generic Inter)
- **Headings & CTA Badges:** `font-fun` (`Fredoka` or `Outfit`) — Rounded, friendly, expressive.
- **Body & Story Reading:** `font-body` (`Quicksand` or `Nunito`) — Open counters, high legibility for young readers.
- **Phonetics & IPA:** `font-mono` (`JetBrains Mono`) for clear syllable division.

### 2. Curated Color Harmonies (Zero AI-Purple)
- **Foundation Tint:** Warm cream (`#FFFBEB`) or soft mint (`#ECFDF5`), never cold blue-white `#FFFFFF` full-screen glare.
- **Vibrant Intentional Accents:**
  - Honey Amber: `#F59E0B` (Rewards, primary CTA)
  - Coral Rose: `#F43F5E` (High energy accents)
  - Ocean Azure: `#0284C7` (Math & logic modules)
  - Forest Sage: `#10B981` (Success confirmations)

### 3. Tactile Materiality & Micro-Interactions
- **3D Push Buttons:** Buttons must feel like physical plastic toys with bottom border shadows (`shadow-tactile: 0 6px 0 0 rgba(0,0,0,0.08)`).
- **Physical Feedback:** `:active:translate-y-1` or Framer Motion `whileTap={{ y: 3 }}` to provide satisfying click feedback.
- **Immediate Sensory Validation:**
  - Correct answer: Instant confetti explosion (`canvas-confetti`) + happy avatar chime.
  - Incorrect answer: Gentle cartoon wobble (`shake`) + warm encouragement ("Try again! 🌟").

### 4. Layout Variety
- Replace 3-card grids with **staggered heights, floating badges, split cards, or 2x2 interactive matrices**.
- Wrap interactive cards with material borders (e.g., `border-4 border-amber-200` with `rounded-3xl`).

---

## 💻 Section 3: Technical Architecture Guardrails (Next.js 15 + Tailwind)
1. **Server vs. Client Boundaries:** Keep data fetching in Server Components (RSC); isolate interactive widgets with `"use client"`.
2. **Mobile Viewport Stability:** Always use `min-h-[100dvh]` instead of `h-screen` to prevent iOS/Android address bar jump.
3. **Touch Safety:** All interactive elements must strictly adhere to touch targets $\ge 56\text{px} \times 56\text{px}$.

---

## ✅ Section 4: Pre-Flight Anti-Slop Audit Checklist

Before delivering frontend code, verify:
- [ ] Did I output a one-line **Design Read**?
- [ ] Are `DESIGN_VARIANCE`, `MOTION_INTENSITY`, and `VISUAL_DENSITY` calibrated for kids?
- [ ] Is there **zero** generic Inter font or AI-purple gradient?
- [ ] Do all buttons have **tactile 3D press feedback**?
- [ ] Are touch targets $\ge 56\text{px}$?
- [ ] Is the layout asymmetric or dynamic rather than a flat 3-column template?
