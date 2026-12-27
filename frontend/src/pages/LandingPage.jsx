import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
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

const QUICK_STATS = [
  { value: "5", label: "Platforms synced" },
  { value: "365d", label: "Live heatmap" },
  { value: "AI", label: "Weak-topic plan" }
];

const HIGHLIGHTS = [
  {
    icon: BarChart3,
    accent: "bg-[#2cbb5d]/15 text-[#1a7f37] dark:text-[#39d353] border border-[#2cbb5d]/25",
    glow: "group-hover:border-[#2cbb5d]/55",
    spot: "rgba(44, 187, 93, 0.14)",
    barClass:
      "from-[#006d32] via-[#26a641] to-[#39d353] group-hover:from-[#26a641] group-hover:to-[#7ee787]",
    tagClass:
      "text-[#1a7f37] dark:text-[#39d353] bg-[#2cbb5d]/12 border-[#2cbb5d]/25",
    title: "5 Platforms, One View",
    desc: "Merge solved counts, contest ratings, and streaks into a single live pulse.",
    tag: "Live Sync",
    bars: [38, 62, 48, 84, 72, 95]
  },
  {
    icon: Sparkles,
    accent: "bg-indigo-500/15 text-indigo-500 dark:text-indigo-400 border border-indigo-500/20",
    glow: "group-hover:border-indigo-500/50",
    spot: "rgba(99, 102, 241, 0.14)",
    barClass:
      "from-[#0e4429] via-[#2cbb5d] to-[#39d353] group-hover:from-[#2cbb5d] group-hover:to-[#7ee787]",
    tagClass:
      "text-indigo-600 dark:text-indigo-300 bg-indigo-500/10 border-indigo-500/25",
    title: "AI Weak-Topic Coach",
    desc: "Spot real DSA topic gaps and get a laser-focused weekly practice plan.",
    tag: "Smart Engine",
    bars: [50, 42, 68, 60, 88, 79]
  },
  {
    icon: Trophy,
    accent: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20",
    glow: "group-hover:border-amber-500/50",
    spot: "rgba(245, 158, 11, 0.14)",
    barClass:
      "from-[#0e4429] via-[#2cbb5d] to-[#39d353] group-hover:from-[#2cbb5d] group-hover:to-[#7ee787]",
    tagClass:
      "text-amber-600 dark:text-amber-300 bg-amber-500/10 border-amber-500/25",
    title: "Live Contest & Peer Radar",
    desc: "Benchmark against rivals, track upcoming rounds, and defend your daily streak.",
    tag: "Compete",
    bars: [30, 56, 74, 65, 90, 100]
  }
];

function SpotlightCard({ item, idx }) {
  const { icon: Icon, accent, glow, spot, barClass, tagClass, title, desc, tag, bars } = item;
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
      active: true
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.35, delay: idx * 0.07 }}
      whileHover={{ y: -5 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`group pro-card p-6 space-y-4 transition-colors duration-300 ${glow} relative overflow-hidden`}
    >
      {/* Pointer-tracking inner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}% ${pos.y}%, ${spot}, transparent 70%)`
        }}
      />

      <div className="relative flex items-center justify-between">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${accent}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span
          className={`text-[10px] font-mono-num uppercase tracking-wider font-bold border px-2.5 py-0.5 rounded-full ${tagClass}`}
        >
          {tag}
        </span>
      </div>

      <div className="relative">
        <h2 className="text-base font-bold">{title}</h2>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-1.5">{desc}</p>
      </div>

      {/* Live Animated Mini LeetCode-Green Spark Bars */}
      <div className="relative h-10 flex items-end gap-1.5 pt-2">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: "18%" }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: idx * 0.08 + i * 0.05 }}
            className={`flex-1 rounded-t-md bg-gradient-to-t transition-colors ${barClass}`}
          />
        ))}
      </div>
    </motion.div>
  );
}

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

      {/* Interactive LeetCode-Green Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{
          opacity: cursor.active ? 1 : 0.48,
          background: `radial-gradient(640px circle at ${cursor.x}% ${cursor.y}%, rgba(44,187,93,0.13), rgba(57,211,83,0.05) 36%, transparent 66%)`
        }}
      />

      {/* Ambient Aurora Mesh (LeetCode Green + deep Indigo balance) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="animate-pro-float absolute -top-44 right-[-8%] w-[680px] h-[520px] rounded-full bg-[#2cbb5d]/16 dark:bg-[#2cbb5d]/[0.14] blur-[145px]" />
        <div className="absolute top-[24%] left-[-12%] w-[520px] h-[460px] rounded-full bg-indigo-500/14 dark:bg-indigo-600/[0.13] blur-[145px]" />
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
                className="lc-btn-shimmer pro-btn-primary px-4 py-2 text-xs"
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
                  className="lc-btn-shimmer pro-btn-primary px-4 py-2 text-xs"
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
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-14 pro-grid-pattern">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy with Morphing Animated Headline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-6 space-y-5 text-center lg:text-left"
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
                      className="inline-block lc-gradient-text"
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
                  className="lc-btn-shimmer inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2cbb5d] to-[#26a641] hover:from-[#39d353] hover:to-[#2cbb5d] text-[#050a07] font-bold px-6 py-3 text-sm shadow-[0_8px_28px_-6px_rgba(44,187,93,0.6)] transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>{isSignedIn ? "Open Dashboard" : "Sign In to Start"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => enterAsGuest("overview")}
                  className="pro-btn-secondary px-6 py-3 text-sm"
                >
                  <Zap className="w-4 h-4 text-[#2cbb5d] dark:text-[#39d353]" />
                  <span>Quick Demo</span>
                </button>
              </div>

              {/* Animated Platform Pills */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
                {PLATFORMS.map((p, idx) => (
                  <motion.div
                    key={p.key}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.05 }}
                    whileHover={{ y: -2, scale: 1.04 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-[#2cbb5d]/50 text-xs font-medium text-[var(--text-secondary)] shadow-sm transition-colors"
                  >
                    <PlatformIcon platform={p.key} size={14} />
                    <span>{p.name}</span>
                  </motion.div>
                ))}
              </div>

              {/* Compact Proof Strip */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-2 border-t border-[var(--border-hairline)]">
                {QUICK_STATS.map((s) => (
                  <div key={s.label} className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-sm font-extrabold font-mono-num text-[#1a7f37] dark:text-[#39d353]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {s.value}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{s.label}</span>
                  </div>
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
            {HIGHLIGHTS.map((item, idx) => (
              <SpotlightCard key={item.title} item={item} idx={idx} />
            ))}
          </div>
        </section>

        {/* Creative Animated CTA Banner */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-[#06110b] via-[#0b2316] to-[#12162c] border border-[#2cbb5d]/30 text-white p-8 sm:p-11 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-[0_24px_70px_-20px_rgba(44,187,93,0.32)]">
            <motion.div
              animate={{ x: ["-15%", "15%", "-15%"] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-20 left-1/3 w-96 h-60 rounded-full bg-[#2cbb5d]/22 blur-3xl"
            />
            <div className="relative space-y-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#39d353]">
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
              className="lc-btn-shimmer relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#2cbb5d] hover:bg-[#39d353] text-[#050a07] font-bold text-sm shadow-[0_0_30px_rgba(44,187,93,0.45)] transition-all hover:scale-[1.03] shrink-0 cursor-pointer"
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
            <button
              type="button"
              onClick={() => navigateTo("signin")}
              className="hover:text-[var(--text-primary)] cursor-pointer"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => enterAsGuest("overview")}
              className="hover:text-[var(--text-primary)] cursor-pointer"
            >
              Workspace
            </button>
            <button
              type="button"
              onClick={() => enterAsGuest("leaderboard")}
              className="hover:text-[var(--text-primary)] cursor-pointer"
            >
              Leaderboard
            </button>
          </div>
          <span>© 2026 Coding Coach</span>
        </div>
      </footer>
    </div>
  );
}
