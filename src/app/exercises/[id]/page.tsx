"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import {
  Star,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowLeft,
  Trophy,
  Volume2,
  ArrowRight,
} from "lucide-react";

interface QuestionOption {
  id: string;
  label: string;
  content: string;
  imageUrl?: string;
  audioUrl?: string;
}

interface Question {
  id: string;
  type: string;
  prompt: string;
  points: number;
  options?: QuestionOption[];
}

interface ExerciseSetData {
  id: string;
  title: string;
  description?: string;
  difficulty: string;
  lesson?: { id: string; title: string; slug: string };
  questions: Question[];
}

interface GradedAnswer {
  questionId: string;
  isCorrect: boolean;
  pointsEarned: number;
  explanation: string | null;
  correctAnswer: Record<string, unknown>;
}

interface SubmissionResult {
  score: number;
  maxScore: number;
  percentage: number;
  starsEarned: number;
  isPassed: boolean;
  gradedAnswers: GradedAnswer[];
}

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ExerciseQuizPage({ params }: PageProps) {
  const { id } = use(params);
  const [exerciseSet, setExerciseSet] = useState<ExerciseSetData | null>(null);
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/exercises/${id}/questions`)
      .then((res) => {
        if (!res.ok) throw new Error("Exercise set not found");
        return res.json();
      })
      .then((data) => {
        setExerciseSet(data.exerciseSet);
        if (data.attemptId) setAttemptId(data.attemptId);
        setLoading(false);
      })
      .catch(() => {
        // Fallback demo questions if database not seeded
        setExerciseSet({
          id: "demo-quiz-1",
          title: "Colors & Greetings Fun Quiz",
          difficulty: "EASY",
          lesson: { id: "l1", title: "Hello & Fun Colors!", slug: "hello-and-colors" },
          questions: [
            {
              id: "q1",
              type: "SINGLE_CHOICE",
              prompt: "What color is the ripe apple?",
              points: 10,
              options: [
                { id: "o1", label: "A", content: "Red" },
                { id: "o2", label: "B", content: "Blue" },
                { id: "o3", label: "C", content: "Green" },
              ],
            },
            {
              id: "q2",
              type: "SINGLE_CHOICE",
              prompt: "What do you say when you meet your teacher in the morning?",
              points: 10,
              options: [
                { id: "o4", label: "A", content: "Goodbye" },
                { id: "o5", label: "B", content: "Hello" },
                { id: "o6", label: "C", content: "Good night" },
              ],
            },
          ],
        });
        setLoading(false);
      });
  }, [id]);

  const selectOption = (questionId: string, label: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: label }));
  };

  const speakPrompt = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSubmit = async () => {
    if (!exerciseSet) return;
    setSubmitting(true);

    const responses = exerciseSet.questions.map((q) => ({
      questionId: q.id,
      answer: answers[q.id] ?? "",
    }));

    try {
      const res = await fetch(`/api/exercises/${id}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attemptId, responses }),
      });

      if (!res.ok) throw new Error("Grading failed");
      const graded = (await res.json()) as SubmissionResult;
      setResult(graded);

      // Trigger celebratory confetti if passed!
      if (graded.isPassed) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#F59E0B", "#10B981", "#0284C7", "#F43F5E"],
        });
      }
    } catch {
      // Local fallback evaluation for demo
      const gradedAnswers: GradedAnswer[] = exerciseSet.questions.map((q) => {
        const studentAns = answers[q.id];
        const isCorrect = (q.id === "q1" && studentAns === "A") || (q.id === "q2" && studentAns === "B");
        return {
          questionId: q.id,
          isCorrect,
          pointsEarned: isCorrect ? 10 : 0,
          explanation: q.id === "q1" ? "Ripe apples are red!" : "We say 'Hello' or 'Good morning'!",
          correctAnswer: { correctOptionLabel: q.id === "q1" ? "A" : "B" },
        };
      });

      const totalScore = gradedAnswers.reduce((acc, a) => acc + a.pointsEarned, 0);
      const maxScore = exerciseSet.questions.length * 10;
      const pct = (totalScore / maxScore) * 100;
      const stars = pct >= 85 ? 3 : pct >= 50 ? 2 : 1;

      setResult({
        score: totalScore,
        maxScore,
        percentage: Math.round(pct),
        starsEarned: stars,
        isPassed: pct >= 50,
        gradedAnswers,
      });

      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });
    } finally {
      setSubmitting(false);
    }
  };

  const restartQuiz = () => {
    setResult(null);
    setAnswers({});
    setCurrentQIndex(0);
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-amber-400 animate-bounce flex items-center justify-center text-3xl">
          ⭐
        </div>
        <p className="font-heading font-black text-xl text-slate-700">
          Đang chuẩn bị câu đố cho bé...
        </p>
      </div>
    );
  }

  if (!exerciseSet || exerciseSet.questions.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-800">Chưa có câu hỏi nào trong bài này</h2>
        <Link href="/" className="btn-tactile-honey inline-block">
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const currentQ = exerciseSet.questions[currentQIndex];
  const isLastQuestion = currentQIndex === exerciseSet.questions.length - 1;
  const allAnswered = exerciseSet.questions.every((q) => Boolean(answers[q.id]));

  // RESULTS VIEW
  if (result) {
    return (
      <div className="max-w-2xl mx-auto py-8 space-y-8">
        <div className="bg-white rounded-4xl p-8 border-3 border-amber-300 shadow-xl text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-amber-100 mx-auto flex items-center justify-center text-5xl">
            {result.starsEarned === 3 ? "🏆" : result.starsEarned >= 2 ? "🎉" : "💪"}
          </div>

          <div className="space-y-1">
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-slate-900">
              {result.isPassed ? "Xuất Sắc! Bé Giỏi Lắm!" : "Cố Lên Nhé Bé Ơi!"}
            </h1>
            <p className="text-slate-500 font-medium text-sm">
              Bé đã hoàn thành bài thử thách &ldquo;{exerciseSet.title}&rdquo;
            </p>
          </div>

          {/* Stars Array */}
          <div className="flex justify-center items-center gap-3 py-2">
            {[1, 2, 3].map((starIdx) => (
              <Star
                key={starIdx}
                className={`w-12 h-12 transition-all duration-300 ${
                  starIdx <= result.starsEarned
                    ? "text-amber-500 fill-amber-400 scale-110 drop-shadow-md"
                    : "text-slate-200 fill-slate-100"
                }`}
              />
            ))}
          </div>

          {/* Score details */}
          <div className="grid grid-cols-2 gap-4 bg-amber-50/70 p-4 rounded-2xl border border-amber-200/80">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase">Điểm số</span>
              <p className="font-heading font-black text-2xl text-amber-900">
                {result.score} / {result.maxScore}
              </p>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase">Tỷ lệ chính xác</span>
              <p className="font-heading font-black text-2xl text-amber-900">
                {result.percentage}%
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={restartQuiz}
              className="btn-tactile-azure w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm lại bài</span>
            </button>
            {exerciseSet.lesson?.slug && (
              <Link
                href={`/lessons/${exerciseSet.lesson.slug}`}
                className="btn-tactile-honey w-full sm:w-auto flex items-center justify-center gap-2"
              >
                <span>Học tiếp bài học</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Detailed Question Review */}
        <div className="space-y-4">
          <h2 className="font-heading font-black text-xl text-slate-900">
            Xem lại đáp án chi tiết:
          </h2>
          {exerciseSet.questions.map((q, idx) => {
            const gr = result.gradedAnswers.find((a) => a.questionId === q.id);
            return (
              <div
                key={q.id}
                className={`p-5 rounded-2xl border-2 bg-white ${
                  gr?.isCorrect ? "border-emerald-200" : "border-rose-200"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-slate-400">
                      Câu {idx + 1}:
                    </span>
                    <p className="font-bold text-slate-800 text-base">{q.prompt}</p>
                    <p className="text-xs text-slate-600">
                      Bé chọn: <strong className="text-slate-900">{answers[q.id] || "Chưa chọn"}</strong>
                    </p>
                    {gr?.explanation && (
                      <p className="text-xs text-emerald-800 font-medium bg-emerald-50 p-2.5 rounded-xl border border-emerald-100 mt-2">
                        💡 Giải thích: {gr.explanation}
                      </p>
                    )}
                  </div>
                  <div>
                    {gr?.isCorrect ? (
                      <CheckCircle2 className="w-7 h-7 text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle className="w-7 h-7 text-rose-500 shrink-0" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // QUIZ IN PROGRESS VIEW
  return (
    <div className="max-w-2xl mx-auto py-6 space-y-8">
      {/* Top Header & Progress */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Link
            href={exerciseSet.lesson?.slug ? `/lessons/${exerciseSet.lesson.slug}` : "/"}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-amber-600"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Thoát ra bài học</span>
          </Link>
          <span className="text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
            Câu {currentQIndex + 1} / {exerciseSet.questions.length}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
          <div
            className="bg-amber-400 h-full rounded-full transition-all duration-300"
            style={{
              width: `${((currentQIndex + 1) / exerciseSet.questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* QUESTION CARD */}
      <div className="card-playful bg-white space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md">
              +{currentQ.points} Điểm
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-slate-900 leading-snug">
              {currentQ.prompt}
            </h2>
          </div>

          <button
            onClick={() => speakPrompt(currentQ.prompt)}
            className="w-11 h-11 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-800 flex items-center justify-center shrink-0 transition-colors shadow-sm"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        {/* OPTIONS LIST */}
        <div className="space-y-3 pt-2">
          {currentQ.options?.map((option) => {
            const isSelected = answers[currentQ.id] === option.label;
            return (
              <button
                key={option.id}
                onClick={() => selectOption(currentQ.id, option.label)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border-2 flex items-center gap-4 transition-all duration-150 active:scale-[0.98] ${
                  isSelected
                    ? "bg-amber-100/80 border-amber-500 shadow-md scale-[1.01]"
                    : "bg-slate-50/60 border-slate-200 hover:border-amber-300 hover:bg-white"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center font-heading font-black text-base transition-colors ${
                    isSelected ? "bg-amber-500 text-white" : "bg-white text-slate-700 border border-slate-300"
                  }`}
                >
                  {option.label}
                </div>
                <span className="font-heading font-bold text-lg text-slate-800">
                  {option.content}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* NAVIGATION CONTROLS */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          onClick={() => setCurrentQIndex((prev) => Math.max(0, prev - 1))}
          disabled={currentQIndex === 0}
          className="btn-tactile-azure text-sm disabled:opacity-40 disabled:pointer-events-none"
        >
          &larr; Câu trước
        </button>

        {isLastQuestion ? (
          <button
            onClick={handleSubmit}
            disabled={!allAnswered || submitting}
            className="btn-tactile-honey text-base py-3 px-8 flex items-center gap-2 disabled:opacity-50"
          >
            <Trophy className="w-5 h-5" />
            <span>{submitting ? "Đang chấm điểm..." : "Nộp bài chấm điểm!"}</span>
          </button>
        ) : (
          <button
            onClick={() => setCurrentQIndex((prev) => Math.min(exerciseSet.questions.length - 1, prev + 1))}
            className="btn-tactile-honey text-sm flex items-center gap-2"
          >
            <span>Câu tiếp theo</span>
            &rarr;
          </button>
        )}
      </div>
    </div>
  );
}
