import { GoogleGenAI } from "@google/genai";
import { env } from "./env";
import { generatedLessonSchema, GeneratedLesson } from "./ai-output-schema";

export const PROMPT_VERSION = "eduforkids-lesson-v1.0";

export async function generateAiDraftLesson({
  topic,
  gradeLevel,
  focusAreas,
  vocabularyCount = 4,
  questionCount = 3,
}: {
  topic: string;
  gradeLevel: number;
  focusAreas?: string;
  vocabularyCount?: number;
  questionCount?: number;
}): Promise<GeneratedLesson> {
  const apiKey = env.GEMINI_API_KEY || process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "GEMINI_API_KEY is not configured. Please set GEMINI_API_KEY in your .env or Vercel environment variables."
    );
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `You are an expert English teacher specializing in teaching young children (ages 6 to 11, Primary School Grades 1 to 5).
Your task is to create high quality, engaging, age-appropriate English learning materials.
Always follow these guidelines:
1. Output MUST BE valid JSON strictly matching the requested schema.
2. The language must be playful, friendly, clear, and encouraging.
3. Include both English explanations and natural Vietnamese translations (meaningVi, exampleVi, explanationVi).
4. For questions, provide the correct answer in 'answerKey' server-side format:
   - For SINGLE_CHOICE: answerKey must be { "correctOptionLabel": "A" }
5. NEVER add answers inside the options themselves.
6. Provide an engaging short story or reading text for children with Sammy the cat or friendly animal characters.`;

  const prompt = `Generate an English lesson for Grade ${gradeLevel} children.
Topic: "${topic}".
Focus: ${focusAreas ?? "Vocabulary, greetings, short conversation, simple grammar"}.
Requirements:
- Exactly ${vocabularyCount} core vocabulary items with IPA pronunciation, meanings in EN & VI, example sentences in EN & VI.
- 1 grammar point with simple structure, EN & VI explanations, and 2 example sentences.
- An exercise set with ${questionCount} SINGLE_CHOICE questions. Each question must have 3 options (A, B, C) and an answerKey with correctOptionLabel.
- Engaging story text (3 short paragraphs) suitable for Grade ${gradeLevel} reading level.`;

  const response = await ai.models.generateContent({
    model: env.GEMINI_MODEL || "gemini-2.5-flash",
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      temperature: 0.7,
    },
  });

  const responseText = response.text;
  if (!responseText) {
    throw new Error("No response received from Gemini API");
  }

  const rawJson = JSON.parse(responseText);
  // Strict schema validation with Zod
  const validated = generatedLessonSchema.parse(rawJson);
  return validated;
}
