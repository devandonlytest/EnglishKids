---
name: taste-skill
description: Anti-slop UI/UX frontend design skill for premium, bespoke web interfaces (based on Leonxlnx/taste-skill). Use this skill whenever designing, building, or reviewing frontend components, landing pages, or student-facing screens. Enforces intentional art direction, child-friendly yet sophisticated aesthetics, bespoke typography, micro-interactions, layout variation, and zero AI-slop templates.
---

# TasteSkill: Anti-Slop Frontend & UX Guidelines for EduForKids

## 1. Core Philosophy (Anti-Slop & High Agency)
Generic AI frontend outputs rely on lazy defaults:
- Centered 3-line headline
- Predictable 3-column feature cards
- "AI-purple" or generic neon gradients
- Monotonous Inter/system fonts
- Static layouts with no tactile feedback

**TasteSkill replaces these defaults with intentional design decisions:**
1. **Brief & Audience First:** EduForKids serves children (and their parents/teachers). The UI must be playful, vibrant, and tactile, yet structured, clean, and legible.
2. **Typography with Character:** Avoid generic `Inter`. Use expressive, legible type pairings:
   - Primary display & headings: `Outfit`, `Fredoka`, or `Plus Jakarta Sans`.
   - Body & lesson text: `Quicksand` or `Nunito` (high legibility for young readers, open counters, friendly geometry).
   - Phonetics & code: `JetBrains Mono`.
3. **Curated Color Palette:** Banish the "AI Purple Gradient". Use joyful, high-contrast, child-friendly color palettes with warm neutral foundations (Cream/Zinc) paired with vibrant primary accents (e.g. Sunny Honey `#F59E0B`, Playful Coral `#F43F5E`, Forest Sage `#10B981`, Ocean Azure `#0284C7`).
4. **Tactile Feedback & Physics:** Children learn through interaction. Every clickable element (vocabulary card, sound button, quiz option) must provide tactile feedback (`:active scale-[0.98]` or `-translate-y-[1px]`, spring physics via Framer Motion, sound effects, celebratory particle effects on success).
5. **Layout Variance:** Use asymmetrical layouts, split screens, interactive drag-and-drop / tap-to-match phonics, and cards with physical materiality (soft shadows tinted to background, 1px inner highlights).

## 2. Technical Stack & Conventions (Next.js + Tailwind)
- **Framework:** Next.js (App Router), React Server Components (RSC) for data fetching, isolated Client Components (`"use client"`) for interactive widgets.
- **Icons:** `@phosphor-icons/react` or `lucide-react` with consistent `strokeWidth={2}`.
- **Micro-Animations:** Framer Motion with spring physics (`stiffness: 120, damping: 14`).
- **Responsive Viewports:** Always use `min-h-[100dvh]` instead of `h-screen` for mobile stability.
- **Audio & Media:** Support inline audio playback with visual soundwave/pulsing states for phonics and listening questions.

## 3. Child-Centered UX Directives
- **Zero Ambiguity:** Big, clear touch targets (minimum `48px` x `48px`) for small hands on tablets/phones.
- **Immediate Sensory Validation:** Immediate positive reinforcement upon answering questions (audio chimes, visual stars/confetti).
- **Safe Exploration:** Clear back navigation, progress indicators, and no punitive error states (encourage retry).
