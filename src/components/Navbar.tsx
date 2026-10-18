"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Sparkles, Star, BookOpen, User, Volume2, ShieldCheck } from "lucide-react";

export function Navbar() {
  const [stars, setStars] = useState(15);
  const [user, setUser] = useState<{ displayName: string; role: string } | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
          const totalStars = data.user.progress?.reduce(
            (acc: number, p: { starsEarned: number }) => acc + p.starsEarned,
            0
          );
          if (totalStars) setStars(totalStars);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-amber-100/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Mascot */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-2xl bg-amber-400 flex items-center justify-center text-2xl shadow-tactile group-hover:scale-105 group-hover:rotate-3 transition-transform">
            🐱
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-heading text-xl sm:text-2xl font-black tracking-tight text-slate-800">
                Edu<span className="text-amber-500">ForKids</span>
              </span>
              <span className="text-xs bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                English
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium hidden sm:block">
              Learn English with Sammy
            </p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/#grades"
            className="text-base font-bold text-slate-700 hover:text-amber-600 transition-colors flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4 text-amber-500" />
            Khối lớp (Grades 1–5)
          </Link>
          <Link
            href="/#phonics-lab"
            className="text-base font-bold text-slate-700 hover:text-sky-600 transition-colors flex items-center gap-1.5"
          >
            <Volume2 className="w-4 h-4 text-sky-500" />
            Phonics Soundboard
          </Link>
          <Link
            href="/#lessons"
            className="text-base font-bold text-slate-700 hover:text-rose-600 transition-colors flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4 text-rose-500" />
            Bài học nổi bật
          </Link>
        </nav>

        {/* Right side stats & User */}
        <div className="flex items-center gap-3">
          {/* Star Counter */}
          <div className="flex items-center gap-1.5 bg-amber-50 border-2 border-amber-200/60 px-3.5 py-1.5 rounded-full shadow-sm">
            <Star className="w-5 h-5 text-amber-500 fill-amber-400 animate-pulse" />
            <span className="font-heading font-black text-amber-900 text-sm sm:text-base">
              {stars}
            </span>
          </div>

          {/* Profile / Auth */}
          {user ? (
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-full">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-emerald-800">
                {user.displayName}
              </span>
              {user.role !== "STUDENT" && (
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              )}
            </div>
          ) : (
            <Link
              href="/#auth"
              className="btn-tactile-honey text-xs sm:text-sm py-2 px-4 flex items-center gap-1.5"
            >
              <User className="w-4 h-4" />
              Đăng nhập
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
