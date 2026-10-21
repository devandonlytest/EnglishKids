---
name: english-vocab
description: Generates age-appropriate English vocabulary lessons, phonetics, and interactive multiple-choice quizzes for kids.
---

# Skill: English Vocabulary Generator

## Objective
Create structured vocabulary content tailored for young learners (ages 4-8) based on a given topic and difficulty level.

## Parameters Required
- `topic`: Theme of the lesson (e.g., Animals, Fruits, Colors, School Supplies)
- `level`: "Beginner" or "Intermediate"
- `count`: Number of vocabulary items to generate (default: 3)

## Output Schema (Strict JSON)
```json
{
  "module": "English_Vocab",
  "topic": "string",
  "level": "string",
  "items": [
    {
      "word": "string",
      "ipa": "string",
      "vietnamese_meaning": "string",
      "emoji": "string",
      "example_sentence": "string",
      "quiz": {
        "question": "string",
        "options": ["string"],
        "correct_answer": "string",
        "hint": "string"
      }
    }
  ]
}
```
