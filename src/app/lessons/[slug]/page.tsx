"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  Volume2,
  Sparkles,
  ArrowLeft,
  CheckCircle,
  HelpCircle,
  Award,
  BookOpen,
} from "lucide-react";

interface VocabularyItem {
  id: string;
  word: string;
  partOfSpeech?: string;
  pronunciation?: string;
  meaningEn?: string;
  meaningVi?: string;
  exampleEn?: string;
  exampleVi?: string;
  imageUrl?: string;
  audioUrl?: string;
}

interface GrammarPoint {
  id: string;
  title: string;
  structure?: string;
  explanationEn?: string;
  explanationVi?: string;
  examples?: string[];
}

interface LessonData {
  id: string;
  slug: string;
  title: string;
  summary?: string;
  imageUrl?: string;
  audioUrl?: string;
  learningGoals?: string[];
  content?: {
    storyTitle?: string;
    storyParagraphs?: string[];
  };
  vocabulary: VocabularyItem[];
  grammar: GrammarPoint[];
  exerciseSets: Array<{
    id: string;
    title: string;
    difficulty: string;
    _count: { questions: number };
  }>;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function LessonDetailPage({ params }: PageProps) {
  const { slug } = use(params);
  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeVocabId, setActiveVocabId] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/curriculum/lessons/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error("Lesson not found");
        return res.json();
      })
      .then((data) => {
        setLesson(data.lesson);
        setLoading(false);
      })
      .catch(() => {
        // Fallback demo data if database is not migrated yet
        setLesson({
          id: "demo-lesson-1",
          slug: "hello-and-colors",
          title: "Hello & Fun Colors!",
          summary: "Meet new animal friends, learn greetings and discover bright colors like Red, Blue, and Yellow!",
          imageUrl: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80",
          learningGoals: [
            "Greet someone with 'Hello' and 'Goodbye'",
            "Name 3 colors: Red, Blue, Yellow",
            "Ask 'What color is it?'",
          ],
          content: {
            storyTitle: "Sammy the Sunny Cat",
            storyParagraphs: [
              "Sammy is a little cat. He loves bright colors!",
              "Look at the red apple! Look at the blue sky! Look at the yellow sun!",
              "Can you say hello to Sammy?",
            ],
          },
          vocabulary: [
            {
              id: "v1",
              word: "Hello",
              partOfSpeech: "interjection",
              pronunciation: "/həˈləʊ/",
              meaningEn: "Used as a friendly greeting.",
              meaningVi: "Xin chào",
              exampleEn: "Hello, teacher!",
              exampleVi: "Xin chào cô giáo!",
              imageUrl: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=600&q=80",
            },
            {
              id: "v2",
              word: "Red",
              partOfSpeech: "adjective",
              pronunciation: "/red/",
              meaningEn: "The color of ripe strawberries.",
              meaningVi: "Màu đỏ",
              exampleEn: "The apple is red.",
              exampleVi: "Quả táo có màu đỏ.",
              imageUrl: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80",
            },
            {
              id: "v3",
              word: "Blue",
              partOfSpeech: "adjective",
              pronunciation: "/bluː/",
              meaningEn: "The color of the clear sky.",
              meaningVi: "Màu xanh da trời",
              exampleEn: "I see a blue bird.",
              exampleVi: "Tôi thấy một chú chim màu xanh.",
              imageUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
            },
            {
              id: "v4",
              word: "Yellow",
              partOfSpeech: "adjective",
              pronunciation: "/ˈjel.əʊ/",
              meaningEn: "The color of lemons or sunshine.",
              meaningVi: "Màu vàng",
              exampleEn: "The sun is yellow.",
              exampleVi: "Mặt trời màu vàng.",
              imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=600&q=80",
            },
          ],
          grammar: [
            {
              id: "g1",
              title: "What color is it?",
              structure: "It is + [color].",
              explanationEn: "Use this sentence to ask and answer about colors.",
              explanationVi: "Hỏi và trả lời về màu sắc của đồ vật.",
              examples: ["What color is it? - It is red.", "What color is it? - It is blue."],
            },
          ],
          exerciseSets: [
            {
              id: "demo-quiz-1",
              title: "Colors & Greetings Fun Quiz",
              difficulty: "EASY",
              _count: { questions: 2 },
            },
          ],
        });
        setLoading(false);
      });
  }, [slug]);

  const speakText = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.85;
      utterance.pitch = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-amber-400 animate-spin flex items-center justify-center text-3xl">
          🐱
        </div>
        <p className="font-heading font-black text-xl text-slate-700">
          Đang tải bài học vui nhộn...
        </p>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Không tìm thấy bài học</h2>
        <Link href="/" className="btn-tactile-honey inline-block">
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-12 py-4">
      {/* Top Breadcrumb & Title */}
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-500 hover:text-amber-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại trang chủ</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-r from-amber-100 via-orange-50 to-amber-50 p-6 sm:p-8 rounded-4xl border-2 border-amber-200">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-200/80 px-3 py-1 rounded-full">
              Khối 1 • Unit 1
            </span>
            <h1 className="font-heading text-3xl sm:text-5xl font-black text-slate-900">
              {lesson.title}
            </h1>
            <p className="text-base text-slate-600 font-medium">{lesson.summary}</p>
          </div>

          {/* Quick Quiz CTA */}
          {lesson.exerciseSets.length > 0 && (
            <Link
              href={`/exercises/${lesson.exerciseSets[0].id}`}
              className="btn-tactile-coral text-base flex items-center gap-2 self-start md:self-center shrink-0 shadow-lg"
            >
              <Award className="w-5 h-5" />
              <span>Chơi Quiz Thử Thách</span>
            </Link>
          )}
        </div>
      </div>

      {/* STORY / READING SECTION */}
      {lesson.content?.storyParagraphs && (
        <section className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-sky-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-sky-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">📖</span>
              <div>
                <h2 className="font-heading font-black text-2xl text-slate-900">
                  {lesson.content.storyTitle ?? "Reading Time (Góc Đọc Truyện)"}
                </h2>
                <p className="text-xs font-medium text-slate-500">
                  Lắng nghe và đọc theo câu chuyện ngắn cùng Sammy
                </p>
              </div>
            </div>
            <button
              onClick={() =>
                speakText(
                  lesson.content?.storyParagraphs?.join(" ") ?? ""
                )
              }
              className="btn-tactile-azure text-xs sm:text-sm py-2 px-4 flex items-center gap-2"
            >
              <Volume2 className="w-4 h-4" />
              <span>Đọc toàn bài</span>
            </button>
          </div>

          <div className="space-y-3 pt-2">
            {lesson.content.storyParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-lg sm:text-xl text-slate-700 leading-relaxed font-medium bg-sky-50/50 p-4 rounded-2xl border border-sky-100/60 hover:bg-sky-50 transition-colors"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* VOCABULARY FLASHCARD STUDIO */}
      <section className="space-y-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            Flashcard Studio ({lesson.vocabulary.length} Từ Vựng)
          </div>
          <h2 className="font-heading text-3xl font-black text-slate-900 mt-2">
            Từ vựng sắc màu & Phát âm chuẩn IPA
          </h2>
          <p className="text-slate-600 font-medium text-sm mt-1">
            Chạm vào biểu tượng loa để nghe giọng đọc và luyện phát âm theo nhé!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {lesson.vocabulary.map((vocab) => {
            const isSelected = activeVocabId === vocab.id;
            return (
              <div
                key={vocab.id}
                onClick={() => {
                  setActiveVocabId(vocab.id);
                  speakText(vocab.word);
                }}
                className={`card-playful cursor-pointer flex flex-col justify-between overflow-hidden relative ${
                  isSelected ? "border-amber-400 bg-amber-50/40" : "bg-white"
                }`}
              >
                {/* Image */}
                {vocab.imageUrl && (
                  <div className="rounded-2xl overflow-hidden aspect-4/3 mb-4 bg-slate-100 relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={vocab.imageUrl}
                      alt={vocab.word}
                      className="w-full h-full object-cover transform hover:scale-105 transition-transform"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakText(vocab.word);
                      }}
                      className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-amber-400 hover:bg-amber-500 text-amber-950 flex items-center justify-center shadow-md transition-all active:scale-95"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                )}

                {/* Word info */}
                <div className="space-y-1">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-heading font-black text-2xl text-slate-900">
                      {vocab.word}
                    </h3>
                    <span className="text-xs font-mono font-bold text-amber-600 bg-amber-100 px-2 py-0.5 rounded-md">
                      {vocab.pronunciation}
                    </span>
                  </div>

                  <p className="text-sm font-bold text-slate-700">
                    {vocab.meaningVi}
                  </p>

                  {vocab.exampleEn && (
                    <div className="pt-2 text-xs text-slate-500 border-t border-slate-100 mt-2 space-y-0.5">
                      <p className="italic text-slate-700">&ldquo;{vocab.exampleEn}&rdquo;</p>
                      <p className="text-slate-400">{vocab.exampleVi}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* GRAMMAR POINT SECTION */}
      {lesson.grammar.length > 0 && (
        <section className="bg-emerald-50/70 rounded-3xl p-6 sm:p-8 border-2 border-emerald-200 space-y-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🧩</span>
            <div>
              <h2 className="font-heading font-black text-2xl text-emerald-950">
                Mẫu câu ghi nhớ: {lesson.grammar[0].title}
              </h2>
              <p className="text-xs font-medium text-emerald-800">
                {lesson.grammar[0].explanationVi}
              </p>
            </div>
          </div>

          {lesson.grammar[0].structure && (
            <div className="bg-white p-4 rounded-2xl border border-emerald-200 inline-block font-heading font-black text-xl text-emerald-900 shadow-sm">
              Cấu trúc: {lesson.grammar[0].structure}
            </div>
          )}

          {lesson.grammar[0].examples && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {(lesson.grammar[0].examples as string[]).map((ex, index) => (
                <div
                  key={index}
                  className="bg-white/80 p-3.5 rounded-xl border border-emerald-100 flex items-center justify-between"
                >
                  <span className="font-bold text-slate-700 text-sm">{ex}</span>
                  <button
                    onClick={() => speakText(ex)}
                    className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center hover:bg-emerald-200"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* BOTTOM ACTION BAR */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-white rounded-3xl border-2 border-amber-200 shadow-sm">
        <div>
          <h3 className="font-heading font-black text-xl text-slate-900">
            Bé đã nắm vững từ vựng và câu chuyện chưa?
          </h3>
          <p className="text-slate-500 text-sm">
            Cùng làm bài tập trắc nghiệm nhanh để ghi tên vào bảng vinh danh nhé!
          </p>
        </div>

        {lesson.exerciseSets.length > 0 && (
          <Link
            href={`/exercises/${lesson.exerciseSets[0].id}`}
            className="btn-tactile-honey text-base py-3.5 px-8 flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>Làm Quiz Ngay (Nhận 3 Sao)</span>
          </Link>
        )}
      </div>
    </div>
  );
}
