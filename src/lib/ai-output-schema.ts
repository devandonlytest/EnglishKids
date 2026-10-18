import { z } from "zod";

export const generatedQuestionSchema = z.object({
  type: z.enum([
    "SINGLE_CHOICE",
    "MULTIPLE_CHOICE",
    "TRUE_FALSE",
    "SHORT_ANSWER",
    "FILL_IN_THE_BLANK"
  ]),
  prompt: z.string().min(1).max(3000),
  explanation: z.string().max(5000).optional(),
  points: z.number().positive().max(100),
  options: z.array(z.object({
    label: z.string().min(1).max(10),
    content: z.string().min(1).max(1000),
    isCorrect: z.boolean()
  })).optional(),
  // Treat this as trusted server-side data; never return it to a student client.
  answerKey: z.unknown()
});

export const generatedExerciseSetSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  questions: z.array(generatedQuestionSchema).min(1).max(50)
});

export type GeneratedExerciseSet = z.infer<typeof generatedExerciseSetSchema>;
