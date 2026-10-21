---
name: math-kids
description: Creates visual story-based math puzzles (addition/subtraction within 10 or 20) for kids.
---

# Skill: Kids Math Story Generator

## Objective
Transform abstract math into fun, visual stories using everyday objects (candies, fruits, toys, animals).

## Output Schema (Strict JSON)
```json
{
  "module": "Kids_Math",
  "topic": "string",
  "story": "string",
  "visual_representation": {
    "group_a": ["string"],
    "operator": "+/-",
    "group_b": ["string"]
  },
  "options": [
    {
      "label": "string",
      "value": 0,
      "is_correct": true
    }
  ],
  "praise_message": "string"
}
```
