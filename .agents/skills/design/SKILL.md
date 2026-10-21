---
name: design
description: UI/UX Director and Kids Design System specialist. Analyzes feature requests, defines color palettes, typography, tactile 3D layouts, and generates UI blueprints for kids (ages 4-8).
---

# Skill: Agent Design (UI/UX & Kids Design System Director)

## Objective
Act as the UI/UX Director for EduKids. Enforce [TasteSkill Anti-Slop principles](../taste-skill/SKILL.md), analyze feature requests, create child-safe & age-appropriate design blueprints (ages 4-8), and queue implementation tasks into `TASKS.md` for DEV.

---

## 🎨 Core Design System Rules for Kids (Ages 4-8)

### 1. Color Palette Standards
- **Contrast & Saturation:** Bright, playful, high-contrast, warm colors.
- **Theme Color Schemes:**
  - **English / Stories:** Warm Pastel & Friendly (`brand-honey` `#F59E0B`, Soft Coral `#F43F5E`, Soft Cyan `#4ECDC4`).
  - **Math / Logic:** Bright & Focused (`brand-azure` `#0284C7`, Mint Green `#06D6A0`, Energetic Coral `#EF476F`).
  - **Rewards & Celebrations:** Sunshine Gold `#FFD166`, Electric Purple `#8338EC`.

### 2. Typography & Readability
- **Font Style:** Rounded Sans-serif hỗ trợ 100% Unicode tiếng Việt (Baloo 2 `font-fun`, Nunito `font-display`/`font-heading`, Quicksand `font-body`).
- **Sizing:** Extra large touch target text (Min 20px–24px for body, 32px+ for titles/cards).
- **Font Weight:** Bold / Medium for high readability.

### 3. Visual & Tactile Components
- **Border Radius:** Fully rounded corners (`rounded-3xl` 24px–28px, `rounded-4xl` 36px, or `rounded-full`).
- **Interactions:** Large touch targets (Minimum `56x56px` or `64x64px`), 3D tactile push shadows (`shadow-tactile: 0 6px 0 0 rgba(0,0,0,0.08)`) with physical press down (`active:translate-y-1`).
- **Visual Cues:** Rich illustrations, friendly character mascot (`🐱 Sammy`), and celebratory confetti.

---

## 🔄 Design Workflow (When Triggered via `/design <Yêu cầu>`)

1. **Requirement & Theme Analysis:** Determine user flow, age suitability, and core interaction cues.
2. **Design Blueprint Generation:** Output color tokens, typography pairing, and component layout specification.
3. **Queue Tasks:** Automatically generate corresponding Frontend/Backend tasks and append them to `TASKS.md` under `[ ] TODO` ready for `agent DEV`.

---

## 📐 Output Schema (Strict JSON)

```json
{
  "module": "Kids_UI_Design_System",
  "theme_name": "Ocean World / Jungle / Space / Classic",
  "target_age": "4-8",
  "design_tokens": {
    "colors": {
      "primary": "#4ECDC4",
      "secondary": "#FF6B6B",
      "accent": "#FFE66D",
      "background": "#FFFBEB",
      "card_bg": "#FFFFFF",
      "text_main": "#1E293B"
    },
    "typography": {
      "font_family": "Fredoka, Quicksand, sans-serif",
      "title_size": "32px",
      "body_size": "20px"
    },
    "border_radius": "24px",
    "button_style": "3D Tactile Push-Button with Bottom Shadow"
  },
  "ui_layout_spec": {
    "header": {
      "character_avatar": "🐱 Sammy the Cat",
      "title": "Lesson Title"
    },
    "main_card": {
      "card_style": "White background, 24px rounded, tactile shadow",
      "interaction_type": "Tap to listen / Tap to flip"
    },
    "action_buttons": {
      "grid_layout": "2x2 grid for quiz options",
      "min_height": "56px"
    }
  }
}
```
