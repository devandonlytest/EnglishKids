---
name: EduKids Project Overview & Architecture
description: Comprehensive technical overview, stack specifications, and architecture guidelines for the EduKids project.
version: 1.0.0
---

# EduKids Project Overview

## 1. Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Framer Motion (animations), Lucide React (icons), Zustand (State Management).
- **Backend / AI Orchestrator:** Node.js, Express (or Next.js API Routes), Google Gemini API / OpenAI API.
- **Data Exchange Format:** Pure JSON payloads matching specific agent schemas.

## 2. Core Architecture Rules
- **Decoupled Logic:** AI agents handle content generation and structured formatting (JSON). Frontend renders components dynamically based on JSON schemas.
- **Strict Validation:** All JSON returned by agents must pass validation before rendering to prevent UI crashes.
- **Localization:** Bilingual approach (Simple English for children, friendly Vietnamese for system prompts, UI hints, and rewards).