import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Database,
  Moon,
  Sparkles,
  Sun,
  Zap
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo } from "../components/BrandLogo.jsx";
import { PlatformIcon } from "../components/PlatformIcon.jsx";
import { HeroVisual } from "../components/HeroVisual.jsx";

const PLATFORMS = [
  { key: "leetcode", name: "LeetCode" },
  { key: "codeforces", name: "Codeforces" },
  { key: "codechef", name: "CodeChef" },
  { key: "gfg", name: "GFG" },
  { key: "github", name: "GitHub" }
];

const HIGHLIGHTS = [
  {
    icon: BarChart3,
    accent: "bg-emerald-500/15 text-emerald-500",
    title: "5 Platforms, One View",
    desc: "Merge solved counts, contest ratings, and streaks into a single live dashboard."
  },
  {
    icon: Sparkles,
    accent: "bg-indigo-500/15 text-indigo-400",
    title: "AI Weak-Topic Coach",
    desc: "Detect real DSA topic gaps and get a clear weekly practice roadmap."
  },
  {
    icon: Database,
    accent: "bg-sky-500/15 text-sky-400",
    title: "Private Supabase Auth",
    desc: "Users stay inside Coding Coach and sync directly to your own Postgres database."
  }
];

export function LandingPage() {
  const {
    currentUser,
    enterAsGuest,
    navigateTo,
    theme,
    toggleTheme
  } = useApp();

  const isSignedIn = Boolean(currentUser && currentUser.provider !== "guest");

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] relative overflow-x-clip flex flex-col">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="animate-pro-float absolute -top-40 right-[-10%] w-[700px] h-[520px] rounded-full bg-emerald-500/15 dark:bg-emerald-500/[0.12] blur-[140px]" />
        <div className="absolute top-[20%] left-[-12%] w-[520px] h-[480px] rounded-full bg-indigo-500/15 dark:bg-indigo-600/[0.14] blur-[140px]" />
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
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="lg:col-span-6 space-y-6 text-center lg:text-left"
            >
              <h1 className="text-4xl sm:text-5xl xl:text-[62px] font-extrabold tracking-[-0.04em] leading-[1.05]">
                Track smarter.{" "}
                <span className="bg-gradient-to-r from-emerald-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                  Rank higher.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[var(--text-secondary)] max-w-lg mx-auto lg:mx-0 leading-relaxed">
                A clean summary of all your coding profiles, streaks, and weak DSA topics. Sign in to unlock your full workspace.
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

              {/* Compact Platform Strip */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
                {PLATFORMS.map((p) => (
                  <div
                    key={p.key}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] text-xs font-medium text-[var(--text-secondary)] shadow-sm"
                  >
                    <PlatformIcon platform={p.key} size={14} />
                    <span>{p.name}</span>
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

        {/* Concise 3-Card Summary Row */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HIGHLIGHTS.map(({ icon: Icon, accent, title, desc }) => (
              <div
                key={title}
                className="pro-card pro-card-hover p-6 space-y-3"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${accent}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold">{title}</h2>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Compact Sign-In CTA */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          <div className="rounded-[24px] bg-gradient-to-r from-[#0f172a] via-[#132a2e] to-[#1e1b4b] border border-emerald-500/20 text-white p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Ready to see your real coding score?
              </h2>
              <p className="text-sm text-slate-300">
                Sign in once and unlock the full dashboard, AI Coach, and leaderboard.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateTo(isSignedIn ? "dashboard" : "signin")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-sm transition-colors shrink-0 cursor-pointer"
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
            <button type="button" onClick={() => enterAsGuest("settings")} className="hover:text-[var(--text-primary)] cursor-pointer">
              Supabase Setup
            </button>
          </div>
          <span>© 2026 Coding Coach</span>
        </div>
      </footer>
    </div>
  );
}
