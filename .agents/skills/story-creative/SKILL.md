---
name: story-creative
description: Generates short, charming bedtime or moral stories with simple vocabulary and comprehension quizzes for kids.
---

# Skill: Creative Story & Moral Tale Generator

## Objective
Write short, charming, and educational stories tailored for young children (ages 4-8) with positive moral lessons.

## Rules
- **Length:** 3 to 4 short paragraphs. Simple sentence structures.
- **Themes:** Friendship, honesty, sharing, courage, love for nature/animals.
- **Output Schema (Strict JSON):**
```json
{
  "module": "Creative_Story",
  "title": "string",
  "theme": "string",
  "story_paragraphs": [
    "string"
  ],
  "moral_lesson": "string",
  "vocabulary_highlight": [
    {
      "word": "string",
      "meaning": "string",
      "emoji": "string"
    }
  ],
  "comprehension_quiz": {
    "question": "string",
    "options": ["string"],
    "correct_answer": "string"
  }
}
```
