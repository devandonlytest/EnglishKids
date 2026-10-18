import { z } from "zod";

export const questionTypeEnum = z.enum([
  "SINGLE_CHOICE",
  "MULTIPLE_CHOICE",
  "TRUE_FALSE",
  "SHORT_ANSWER",
  "FILL_IN_THE_BLANK",
]);

export const singleChoiceAnswerKeySchema = z.object({
  correctOptionLabel: z.string().min(1),
});

export const multipleChoiceAnswerKeySchema = z.object({
  correctOptionLabels: z.array(z.string().min(1)).min(1),
});

export const trueFalseAnswerKeySchema = z.object({
  correctValue: z.boolean(),
});

export const textAnswerKeySchema = z.object({
  acceptedAnswers: z.array(z.string().min(1)).min(1),
  caseSensitive: z.boolean().default(false),
});

export const answerKeySchema = z.union([
  singleChoiceAnswerKeySchema,
  multipleChoiceAnswerKeySchema,
  trueFalseAnswerKeySchema,
  textAnswerKeySchema,
]);

export const generatedQuestionOptionSchema = z.object({
  label: z.string().min(1).max(10),
  content: z.string().min(1).max(1000),
  imageUrl: z.string().url().optional(),
  audioUrl: z.string().url().optional(),
});

export const generatedQuestionSchema = z.object({
  type: questionTypeEnum,
  prompt: z.string().min(1).max(3000),
  explanation: z.string().max(5000).optional(),
  imageUrl: z.string().url().optional(),
  audioUrl: z.string().url().optional(),
  points: z.number().positive().max(100).default(1),
  options: z.array(generatedQuestionOptionSchema).optional(),
  // Server-only answer key - never exposed to student clients
  answerKey: answerKeySchema,
});

export const generatedExerciseSetSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  difficulty: z.enum(["BEGINNER", "EASY", "MEDIUM", "ADVANCED"]).default("EASY"),
  questions: z.array(generatedQuestionSchema).min(1).max(50),
});

export const generatedVocabularyItemSchema = z.object({
  word: z.string().min(1).max(100),
  partOfSpeech: z.string().max(50).optional(),
  pronunciation: z.string().max(100).optional(),
  meaningEn: z.string().min(1).max(1000),
  meaningVi: z.string().min(1).max(1000),
  exampleEn: z.string().max(1000).optional(),
  exampleVi: z.string().max(1000).optional(),
  imageUrl: z.string().url().optional(),
  audioUrl: z.string().url().optional(),
});

export const generatedGrammarPointSchema = z.object({
  title: z.string().min(1).max(200),
  structure: z.string().max(500).optional(),
  explanationEn: z.string().min(1).max(3000),
  explanationVi: z.string().min(1).max(3000),
  examples: z.array(z.string()).optional(),
});

export const generatedLessonSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).max(100),
  summary: z.string().max(1000),
  learningGoals: z.array(z.string()).min(1),
  content: z.object({
    storyTitle: z.string().optional(),
    storyParagraphs: z.array(z.string()).optional(),
    readingText: z.string().optional(),
    funFacts: z.array(z.string()).optional(),
  }),
  vocabulary: z.array(generatedVocabularyItemSchema).min(1),
  grammar: z.array(generatedGrammarPointSchema).optional(),
  exercises: generatedExerciseSetSchema.optional(),
});

export type GeneratedQuestion = z.infer<typeof generatedQuestionSchema>;
export type GeneratedExerciseSet = z.infer<typeof generatedExerciseSetSchema>;
export type GeneratedLesson = z.infer<typeof generatedLessonSchema>;
