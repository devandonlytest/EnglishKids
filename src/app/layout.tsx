import type { Metadata } from "next";
import { Outfit, Fredoka, Quicksand } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

const quicksand = Quicksand({
  subsets: ["latin", "vietnamese"],
  variable: "--font-quicksand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EduForKids English — Joyful English Learning for Children",
  description: "An interactive, age-appropriate English curriculum designed for children featuring phonics, stories, audio pronunciation, and gamified quizzes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${fredoka.variable} ${quicksand.variable}`}>
      <body className="min-h-[100dvh] flex flex-col bg-[#fffdfa] text-slate-800 antialiased selection:bg-amber-200">
        <Navbar />
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </main>
        <footer className="border-t border-amber-100 bg-amber-50/50 py-8 text-center text-sm text-slate-500">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-medium text-slate-600">
              🦁 <span className="font-bold text-amber-600 font-heading">EduForKids English</span> — Learning through Joy & Curiosity.
            </p>
            <p className="text-xs text-slate-400">
              Safe learning space for children • Vercel Ready • MySQL Powered
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
