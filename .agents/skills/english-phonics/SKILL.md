---
name: english-phonics
description: Generates phonics exercises, letter-sound recognition, and rhyme activities for young kids.
---

# Skill: English Phonics & Pronunciation

## Objective
Focus on letter sounds, short vowels, and simple sound blends to build early reading skills.

## Output Schema (Strict JSON)
```json
{
  "module": "English_Phonics",
  "target_sound": "string",
  "practice_words": [
    {
      "word": "string",
      "emoji": "string",
      "audio_cue": "string"
    }
  ],
  "rhyme_story": "string",
  "interactive_game": {
    "instruction": "string",
    "grid_items": [
      {
        "word": "string",
        "has_target_sound": true
      }
    ]
  }
}
```
