import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Flame,
  Moon,
  Sparkles,
  Sun,
  Trophy,
  Zap
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo } from "../components/BrandLogo.jsx";
import { PlatformIcon } from "../components/PlatformIcon.jsx";
import { HeroVisual } from "../components/HeroVisual.jsx";
import { AmbientCanvas } from "../components/AmbientCanvas.jsx";

const PLATFORMS = [
  { key: "leetcode", name: "LeetCode" },
  { key: "codeforces", name: "Codeforces" },
  { key: "codechef", name: "CodeChef" },
  { key: "gfg", name: "GFG" },
  { key: "github", name: "GitHub" }
];

const HERO_PHRASES = ["Rank higher.", "Stay consistent.", "Code faster."];

const HIGHLIGHTS = [
  {
    icon: BarChart3,
    accent: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20",
    glow: "group-hover:border-emerald-500/45",
    title: "5 Platforms, One View",
    desc: "Merge solved counts, contest ratings, and streaks into a single live pulse.",
    tag: "Live Sync",
    bars: [38, 62, 48, 84, 72, 95]
  },
  {
    icon: Sparkles,
    accent: "bg-indigo-500/15 text-indigo-400 border border-indigo-500/20",
    glow: "group-hover:border-indigo-500/45",
    title: "AI Weak-Topic Coach",
    desc: "Spot real DSA topic gaps and get a laser-focused weekly practice plan.",
    tag: "Smart Engine",
    bars: [50, 42, 68, 60, 88, 79]
  },
  {
    icon: Trophy,
    accent: "bg-amber-500/15 text-amber-400 border border-amber-500/20",
    glow: "group-hover:border-amber-500/45",
    title: "Live Contest & Peer Radar",
    desc: "Benchmark against rivals, track upcoming rounds, and defend your daily streak.",
    tag: "Compete",
    bars: [30, 56, 74, 65, 90, 100]
  }
];

export function LandingPage() {
  const { currentUser, enterAsGuest, navigateTo, theme, toggleTheme } = useApp();
  const isSignedIn = Boolean(currentUser && currentUser.provider !== "guest");

  const [phraseIndex, setPhraseIndex] = useState(0);
  const [cursor, setCursor] = useState({ x: 50, y: 25, active: false });

  useEffect(() => {
    const id = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % HERO_PHRASES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    setCursor({ x, y, active: true });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursor((c) => ({ ...c, active: false }))}
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] relative overflow-x-clip flex flex-col"
    >
      {/* Live Animated Particle & Code-Glyph Constellation */}
      <AmbientCanvas />

      {/* Interactive Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: cursor.active ? 1 : 0.45,
          background: `radial-gradient(620px circle at ${cursor.x}% ${cursor.y}%, rgba(52,211,153,0.11), rgba(99,102,241,0.06) 35%, transparent 65%)`
        }}
      />

      {/* Ambient Aurora Mesh */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="animate-pro-float absolute -top-44 right-[-8%] w-[680px] h-[520px] rounded-full bg-emerald-500/18 dark:bg-emerald-500/[0.13] blur-[140px]" />
        <div className="absolute top-[22%] left-[-12%] w-[540px] h-[480px] rounded-full bg-indigo-500/18 dark:bg-indigo-600/[0.15] blur-[140px]" />
      </div>

      {/* Slim Floating Navbar */}
      <header className="sticky top-0 z-40 px-4 pt-3">
        <div className="max-w-6xl mx-auto h-14 px-4 sm:px-5 rounded-full pro-glass border border-[var(--border-hairline)] shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] flex items-center justify-between gap-4">
          <a href="#/" className="focus:outline-none shrink-0">
            <BrandLogo size={28} />
          </a>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] flex items-center justify-center transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            {isSignedIn ? (
              <button
                type="button"
                onClick={() => navigateTo("dashboard", "overview")}
                className="pro-btn-primary px-4 py-2 text-xs"
              >
                Open Workspace <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => navigateTo("signin")}
                  className="px-3.5 py-2 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo("signin")}
                  className="pro-btn-primary px-4 py-2 text-xs"
                >
                  Get Started <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Focused Above-the-Fold Split Hero */}
      <main className="relative z-10 flex-1">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-16 pro-grid-pattern">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy with Morphing Animated Headline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-6 space-y-6 text-center lg:text-left"
            >
              <h1 className="text-4xl sm:text-5xl xl:text-[62px] font-extrabold tracking-[-0.04em] leading-[1.06]">
                <span className="block">Track smarter.</span>
                <span className="block min-h-[1.15em] relative overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={HERO_PHRASES[phraseIndex]}
                      initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -20, filter: "blur(6px)" }}
                      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent"
                    >
                      {HERO_PHRASES[phraseIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-lg mx-auto lg:mx-0 leading-relaxed">
                A crisp summary of all your coding profiles, daily streaks, and weak DSA topics. Sign in to unlock your full command center.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigateTo(isSignedIn ? "dashboard" : "signin")}
                  className="pro-btn-primary px-6 py-3 text-sm"
                >
                  <span>{isSignedIn ? "Open Dashboard" : "Sign In to Start"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => enterAsGuest("overview")}
                  className="pro-btn-secondary px-6 py-3 text-sm"
                >
                  <Zap className="w-4 h-4 text-emerald-500" />
                  <span>Quick Demo</span>
                </button>
              </div>

              {/* Animated Platform Pills */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
                {PLATFORMS.map((p, idx) => (
                  <motion.div
                    key={p.key}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.05 }}
                    whileHover={{ y: -2, scale: 1.04 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-emerald-500/40 text-xs font-medium text-[var(--text-secondary)] shadow-sm transition-colors"
                  >
                    <PlatformIcon platform={p.key} size={14} />
                    <span>{p.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Interactive 3D Visual Scene */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6"
            >
              <HeroVisual />
            </motion.div>
          </div>
        </section>

        {/* Animated 3-Card Creative Summary Row */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HIGHLIGHTS.map(({ icon: Icon, accent, glow, title, desc, tag, bars }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                whileHover={{ y: -5 }}
                className={`group pro-card p-6 space-y-4 transition-colors duration-300 ${glow} relative overflow-hidden`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono-num uppercase tracking-wider font-bold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                    {tag}
                  </span>
                </div>

                <div>
                  <h2 className="text-base font-bold">{title}</h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-1.5">
                    {desc}
                  </p>
                </div>

                {/* Live Animated Mini Spark Bars */}
                <div className="h-10 flex items-end gap-1.5 pt-2">
                  {bars.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: "18%" }}
                      whileInView={{ height: `${h}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.55, delay: idx * 0.08 + i * 0.05 }}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-emerald-600/70 to-emerald-300/90 group-hover:from-emerald-500 group-hover:to-teal-200 transition-colors"
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Creative Animated CTA Banner */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#07131a] via-[#0c2624] to-[#17153b] border border-emerald-500/25 text-white p-8 sm:p-11 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-[0_24px_70px_-20px_rgba(16,185,129,0.28)]">
            <motion.div
              animate={{ x: ["-15%", "15%", "-15%"] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-20 left-1/3 w-96 h-60 rounded-full bg-emerald-400/20 blur-3xl"
            />
            <div className="relative space-y-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                <Flame className="w-3.5 h-3.5 text-amber-300" /> Level up every day
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ready to see your real coding score?
              </h2>
              <p className="text-sm text-slate-300">
                Sign in once and unlock the full dashboard, AI Coach, and live leaderboard.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo(isSignedIn ? "dashboard" : "signin")}
              className="relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-sm shadow-[0_0_28px_rgba(52,211,153,0.4)] transition-all hover:scale-[1.03] shrink-0 cursor-pointer"
            >
              <span>{isSignedIn ? "Go to Workspace" : "Sign In Now"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </main>

      {/* Minimal Clean Footer */}
      <footer className="relative z-10 border-t border-[var(--border-hairline)] py-7 px-4 sm:px-6 bg-[var(--bg-elevated)]/60">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <BrandLogo size={22} />
          <div className="flex items-center gap-5 font-medium">
            <button type="button" onClick={() => navigateTo("signin")} className="hover:text-[var(--text-primary)] cursor-pointer">
              Sign In
            </button>
            <button type="button" onClick={() => enterAsGuest("overview")} className="hover:text-[var(--text-primary)] cursor-pointer">
              Workspace
            </button>
            <button type="button" onClick={() => enterAsGuest("leaderboard")} className="hover:text-[var(--text-primary)] cursor-pointer">
              Leaderboard
            </button>
          </div>
          <span>© 2026 Coding Coach</span>
        </div>
      </footer>
    </div>
  );
}
