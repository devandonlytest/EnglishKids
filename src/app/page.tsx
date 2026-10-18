"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Volume2,
  BookOpen,
  ArrowRight,
  Trophy,
  CheckCircle2,
  Heart,
  Play,
  RotateCcw,
} from "lucide-react";

// Interactive Phonics Soundboard data ("One Live Thing" - TasteSkill requirement)
const SOUNDBOARD_WORDS = [
  { word: "Cat", emoji: "🐱", ipa: "/kæt/", vi: "Con mèo", soundText: "Cat! The friendly cat says meow." },
  { word: "Apple", emoji: "🍎", ipa: "/ˈæp.əl/", vi: "Quả táo", soundText: "Apple! A sweet red apple." },
  { word: "Sun", emoji: "☀️", ipa: "/sʌn/", vi: "Mặt trời", soundText: "Sun! The yellow sunshine." },
  { word: "Rainbow", emoji: "🌈", ipa: "/ˈreɪn.bəʊ/", vi: "Cầu vồng", soundText: "Rainbow! Colorful sky." },
  { word: "Star", emoji: "⭐", ipa: "/stɑːr/", vi: "Ngôi sao", soundText: "Star! Twinkle twinkle little star." },
  { word: "Friend", emoji: "🤝", ipa: "/frend/", vi: "Bạn bè", soundText: "Friend! Hello my best friend." },
];

const GRADES_DATA = [
  { level: 1, name: "Lớp 1", stage: "Starters", desc: "Làm quen bảng chữ cái, màu sắc và lời chào đầu tiên.", color: "border-amber-300 bg-amber-50/70", icon: "🌱" },
  { level: 2, name: "Lớp 2", stage: "Movers Prep", desc: "Từ vựng gia đình, đồ chơi, động vật và số đếm đến 20.", color: "border-sky-300 bg-sky-50/70", icon: "🚀" },
  { level: 3, name: "Lớp 3", stage: "Explorers", desc: "Mẫu câu ngắn, hỏi giờ, sở thích và đọc hiểu câu chuyện ngắn.", color: "border-rose-300 bg-rose-50/70", icon: "🎨" },
  { level: 4, name: "Lớp 4", stage: "Achievers", desc: "Ngữ pháp thì hiện tại đơn, miêu tả trường lớp và nghề nghiệp.", color: "border-emerald-300 bg-emerald-50/70", icon: "🏆" },
  { level: 5, name: "Lớp 5", stage: "Flyers", desc: "Tự tin giao tiếp, ngữ pháp mở rộng và chuẩn bị lên cấp 2.", color: "border-purple-300 bg-purple-50/70", icon: "👑" },
];

export default function HomePage() {
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Play audio pronunciation using Web Speech Synthesis
  const playSound = (word: string, phrase: string) => {
    setActiveWord(word);
    setIsPlaying(true);

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phrase);
      utterance.lang = "en-US";
      utterance.rate = 0.85; // Slightly slower for children
      utterance.pitch = 1.1; // Friendly tone
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsPlaying(false), 1200);
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24 py-4">
      {/* HERO SECTION — Asymmetric Split Screen, Tactile Materials */}
      <section className="relative overflow-hidden rounded-4xl bg-gradient-to-br from-amber-100/90 via-orange-50/70 to-rose-50/80 p-8 sm:p-12 lg:p-16 border-2 border-amber-200/80 shadow-tactile">
        {/* Background ambient shapes */}
        <div className="absolute top-4 right-12 w-32 h-32 bg-amber-300/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-6 left-1/3 w-48 h-48 bg-rose-300/20 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Text & Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/90 border border-amber-300 px-4 py-1.5 rounded-full shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-amber-500 animate-ping" />
              <span className="text-xs sm:text-sm font-bold text-amber-900 font-heading">
                Tiếng Anh Tự Nhiên Dành Cho Trẻ Em 6–11 Tuổi
              </span>
            </div>

            <h1 className="font-heading text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-[1.1]">
              Học tiếng Anh thật vui, <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-500 to-rose-600">
                Tự tin giao tiếp cùng Sammy!
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 font-medium max-w-xl leading-relaxed">
              Khám phá phát âm chuẩn IPA, thế giới từ vựng sống động qua hình ảnh, truyện tranh vui nhộn và thử thách câu đố nhận sao thưởng hấp dẫn.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/lessons/hello-and-colors"
                className="btn-tactile-honey text-base sm:text-lg flex items-center gap-2 group"
              >
                <span>Học bài mẫu ngay</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#phonics-lab"
                className="btn-tactile-azure text-base sm:text-lg flex items-center gap-2"
              >
                <Volume2 className="w-5 h-5" />
                <span>Thử Phonics Soundboard</span>
              </a>
            </div>

            {/* Micro proof points */}
            <div className="flex items-center gap-6 pt-4 text-xs sm:text-sm font-bold text-slate-500">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Không có quảng cáo</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Bảo mật đáp án</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span>Phụ huynh an tâm</span>
              </div>
            </div>
          </div>

          {/* Right Mascot & Interactive Bubble */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-sm">
              {/* Speech bubble */}
              <div className="relative bg-white rounded-3xl p-6 shadow-tactile border-2 border-amber-200 mb-6 animate-bounce [animation-duration:4s]">
                <p className="font-heading font-black text-slate-800 text-lg sm:text-xl">
                  &ldquo;Hello friends! Are you ready to speak English today?&rdquo;
                </p>
                <p className="text-xs font-semibold text-amber-600 mt-1">
                  — Sammy the Cat (Linh vật học tập)
                </p>
                {/* Bubble triangle pointer */}
                <div className="absolute -bottom-3 left-16 w-6 h-6 bg-white border-b-2 border-r-2 border-amber-200 rotate-45" />
              </div>

              {/* Big Mascot Card */}
              <div className="bg-white rounded-4xl p-8 border-3 border-amber-300 shadow-xl flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-3xl bg-amber-400 flex items-center justify-center text-7xl shadow-tactile transform hover:rotate-6 transition-transform cursor-pointer">
                  🐱
                </div>
                <h3 className="font-heading font-black text-2xl text-slate-900 mt-4">
                  Sammy Explorer
                </h3>
                <p className="text-sm font-bold text-slate-500 mt-1">
                  Người bạn đồng hành trong từng bài học
                </p>
                <div className="mt-4 flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-2xl border border-amber-200">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <span className="text-xs font-bold text-amber-900">
                    Thu thập sao và mở khóa huy hiệu mỗi ngày!
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ONE LIVE THING: INTERACTIVE PHONICS SOUNDBOARD */}
      <section id="phonics-lab" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-sky-600 bg-sky-100 px-3 py-1 rounded-full">
              <Volume2 className="w-3.5 h-3.5" />
              Phonics Lab Tương Tác
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-black text-slate-900 mt-2">
              Chạm vào từ để nghe phát âm chuẩn!
            </h2>
            <p className="text-slate-600 font-medium text-base mt-1">
              Bé hãy bấm vào từng từ vựng dưới đây để lắng nghe giọng đọc bản ngữ tự nhiên.
            </p>
          </div>
          <button
            onClick={() => playSound("Hello", "Hello! Welcome to EduForKids English!")}
            className="btn-tactile-azure text-sm self-start sm:self-auto flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Nghe câu chào</span>
          </button>
        </div>

        {/* Word Tiles Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {SOUNDBOARD_WORDS.map((item) => {
            const isActive = activeWord === item.word && isPlaying;
            return (
              <button
                key={item.word}
                onClick={() => playSound(item.word, item.soundText)}
                className={`relative group p-5 rounded-3xl text-center border-2 transition-all duration-150 flex flex-col items-center justify-between ${
                  isActive
                    ? "bg-sky-100 border-sky-400 scale-105 shadow-glow"
                    : "bg-white border-amber-100/90 hover:border-amber-300 hover:-translate-y-1 shadow-sm"
                }`}
              >
                <div className="text-4xl sm:text-5xl my-2 transform group-hover:scale-110 transition-transform">
                  {item.emoji}
                </div>
                <div className="w-full">
                  <div className="font-heading font-black text-xl text-slate-800">
                    {item.word}
                  </div>
                  <div className="text-xs text-sky-600 font-bold font-mono">
                    {item.ipa}
                  </div>
                  <div className="text-xs text-slate-500 font-medium mt-1">
                    {item.vi}
                  </div>
                </div>

                <div
                  className={`mt-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    isActive ? "bg-sky-500 text-white animate-pulse" : "bg-sky-50 text-sky-600 group-hover:bg-sky-500 group-hover:text-white"
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* GRADE LEVELS SECTION */}
      <section id="grades" className="space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-amber-600 bg-amber-100 px-3 py-1 rounded-full">
            <BookOpen className="w-3.5 h-3.5" />
            Lộ Trình Học Tập (Curriculum)
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-slate-900 mt-2">
            Chương trình Tiếng Anh từ Lớp 1 đến Lớp 5
          </h2>
          <p className="text-slate-600 font-medium text-base mt-1">
            Được xây dựng chuẩn theo khung CEFR Quốc tế và khung chuẩn giáo dục Tiểu học.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {GRADES_DATA.map((grade) => (
            <div
              key={grade.level}
              className={`rounded-3xl p-6 border-2 flex flex-col justify-between transition-all hover:-translate-y-1.5 shadow-sm ${grade.color}`}
            >
              <div>
                <div className="text-4xl mb-3">{grade.icon}</div>
                <div className="text-xs font-black uppercase tracking-wider text-slate-500">
                  {grade.stage}
                </div>
                <h3 className="font-heading font-black text-2xl text-slate-900 mt-1">
                  {grade.name}
                </h3>
                <p className="text-xs font-medium text-slate-600 mt-2 leading-relaxed">
                  {grade.desc}
                </p>
              </div>

              <div className="pt-6">
                <Link
                  href={`/lessons/hello-and-colors`}
                  className="w-full text-center py-2.5 px-4 bg-white/90 hover:bg-white text-slate-800 font-bold text-xs rounded-xl border border-slate-200 block shadow-sm hover:border-amber-400 transition-colors"
                >
                  Vào bài học &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED SAMPLE LESSON CARD */}
      <section id="lessons" className="space-y-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-rose-600 bg-rose-100 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            Trải Nghiệm Trực Tiếp
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-black text-slate-900 mt-2">
            Bài học nổi bật: Hello & Fun Colors!
          </h2>
        </div>

        <div className="card-playful grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white">
          <div className="md:col-span-4 rounded-3xl overflow-hidden aspect-video md:aspect-square bg-amber-100 relative shadow-inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=800&q=80"
              alt="Fun colors lesson"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-amber-900">
              Lớp 1 • Miễn phí
            </div>
          </div>

          <div className="md:col-span-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
              <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                4 Từ vựng
              </span>
              <span className="bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full">
                1 Mẫu câu
              </span>
              <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                Quiz trắc nghiệm
              </span>
            </div>

            <h3 className="font-heading text-3xl font-black text-slate-900">
              Hello & Fun Colors! (Gặp gỡ & Sắc màu vui nhộn)
            </h3>

            <p className="text-slate-600 text-base leading-relaxed">
              Cùng mèo Sammy học cách chào hỏi lễ phép, nhận diện 3 màu cơ bản Red, Blue, Yellow qua các đồ vật thân thuộc quanh bé và tham gia trò chơi trả lời nhận 3 sao vàng!
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/lessons/hello-and-colors"
                className="btn-tactile-honey text-sm sm:text-base flex items-center gap-2"
              >
                <Play className="w-4 h-4 fill-amber-950" />
                <span>Bắt đầu bài học ngay</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
