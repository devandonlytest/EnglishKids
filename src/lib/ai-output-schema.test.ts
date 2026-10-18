import { describe, expect, it } from "vitest";
import {
  generatedExerciseSetSchema,
  generatedLessonSchema,
  singleChoiceAnswerKeySchema,
  textAnswerKeySchema,
} from "./ai-output-schema";

describe("AI Output Schemas", () => {
  it("accepts a valid exercise set with typed answerKey without isCorrect on options", () => {
    const result = generatedExerciseSetSchema.safeParse({
      title: "Animal Friends",
      difficulty: "BEGINNER",
      questions: [
        {
          type: "SINGLE_CHOICE",
          prompt: "Which animal says 'meow'?",
          points: 1,
          options: [
            { label: "A", content: "Dog" },
            { label: "B", content: "Cat" },
            { label: "C", content: "Duck" },
          ],
          answerKey: { correctOptionLabel: "B" },
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("validates text and fill-in-the-blank answer keys", () => {
    const valid = textAnswerKeySchema.safeParse({
      acceptedAnswers: ["apple", "Apple"],
      caseSensitive: false,
    });
    expect(valid.success).toBe(true);
  });

  it("validates full lesson schema", () => {
    const result = generatedLessonSchema.safeParse({
      title: "Hello and Goodbye",
      slug: "hello-and-goodbye",
      summary: "Learn basic daily greetings in English.",
      learningGoals: ["Say hello", "Say goodbye", "Introduce yourself"],
      content: {
        storyTitle: "Mia meets Leo",
        storyParagraphs: ["Hello! My name is Mia.", "Hi Mia! I am Leo."],
      },
      vocabulary: [
        {
          word: "Hello",
          partOfSpeech: "interjection",
          pronunciation: "/həˈləʊ/",
          meaningEn: "Used as a greeting",
          meaningVi: "Xin chào",
          exampleEn: "Hello, teacher!",
          exampleVi: "Xin chào cô giáo!",
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid questions without prompt", () => {
    const result = generatedExerciseSetSchema.safeParse({
      title: "Invalid Exercise",
      questions: [
        {
          type: "SINGLE_CHOICE",
          prompt: "",
          points: 1,
          answerKey: { correctOptionLabel: "A" },
        },
      ],
    });
    expect(result.success).toBe(false);
  });
});
