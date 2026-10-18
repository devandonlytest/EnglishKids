import { describe, expect, it } from "vitest";
import { generatedExerciseSetSchema } from "./ai-output-schema.js";

describe("generatedExerciseSetSchema", () => {
  it("accepts a valid generated exercise set", () => {
    const result = generatedExerciseSetSchema.safeParse({
      title: "Greetings",
      questions: [{
        type: "SINGLE_CHOICE",
        prompt: "Choose the correct greeting.",
        points: 1,
        options: [
          { label: "A", content: "Hello", isCorrect: true },
          { label: "B", content: "Good night", isCorrect: false }
        ],
        answerKey: { correctOption: "A" }
      }]
    });
    expect(result.success).toBe(true);
  });

  it("rejects empty question prompts", () => {
    const result = generatedExerciseSetSchema.safeParse({
      title: "Greetings",
      questions: [{
        type: "TRUE_FALSE",
        prompt: "",
        points: 1,
        answerKey: { answer: true }
      }]
    });
    expect(result.success).toBe(false);
  });
});
