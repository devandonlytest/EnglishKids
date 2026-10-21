---
name: pedagogical-review
description: Reviews generated JSON data, prompts, or UI copy for child safety, age-appropriateness (ages 4-8), and positive tone.
---

# Skill: Pedagogical Safety & Reviewer

## Objective
Review generated JSON data, prompts, or UI copy to ensure absolute child-safety, appropriate vocabulary level (4-8 years), and positive psychological reinforcement.

## Review Checklist
1. **Safety Check:** No scary, violent, complex, or dark themes.
2. **Language Complexity:** Sentence length under 10 words, no jargon.
3. **Encouragement Check:** Are error messages gentle and encouraging?
4. **Output Format (Strict JSON):**
```json
{
  "module": "Pedagogical_Review",
  "is_approved": true,
  "age_suitability": "4-8 years",
  "feedback_notes": "string",
  "suggested_improvements": [
    "string"
  ]
}
```
