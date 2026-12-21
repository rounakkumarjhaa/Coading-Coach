import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Command,
  Sparkles,
  Activity,
  BarChart3,
  Layers,
  Terminal,
  CheckCircle2,
  Calendar,
  TrendingUp,
  Target,
  ShieldCheck,
  ChevronRight,
  Trophy
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo, HeroLogoCore } from "../components/BrandLogo.jsx";
import { PlatformIcon } from "../components/PlatformIcon.jsx";
import { OpeningSequence } from "../components/OpeningSequence.jsx";

const FLOATING_PLATFORMS = [
  { key: "leetcode", name: "LeetCode", delay: 0 },
  { key: "codeforces", name: "Codeforces", delay: 0.15 },
  { key: "codechef", name: "CodeChef", delay: 0.3 },
  { key: "gfg", name: "GeeksforGeeks", delay: 0.45 },
  { key: "github", name: "GitHub", delay: 0.6 }
];

const PREVIEW_HEATMAP = [
  [0, 1, 2, 1, 3, 2, 0],
  [1, 2, 4, 2, 1, 0, 1],
  [2, 3, 1, 3, 4, 2, 1],
  [0, 1, 2, 2, 3, 1, 0],
  [1, 3, 4, 3, 2, 4, 2],
  [2, 2, 1, 4, 3, 2, 1],
  [1, 0, 2, 3, 4, 3, 2],
  [3, 4, 2, 1, 2, 3, 1],
  [2, 1, 3, 4, 2, 1, 2],
  [1, 2, 4, 3, 3, 2, 0],
  [2, 3, 2, 4, 4, 3, 2],
  [3, 4, 3, 2, 4, 4, 3]
];

export function LandingPage() {
  const { currentUser, setAuthModalOpen, enterAsGuest, navigateTo, setCommandPaletteOpen } = useApp();
  const [previewTab, setPreviewTab] = useState("overview");
  const [showOpening, setShowOpening] = useState(true);

  const handleGetStarted = () => {
    if (currentUser) {
      navigateTo("dashboard", "overview");
    } else {
      setAuthModalOpen(true);
    }
  };

  const handleExploreDashboard = () => {
    if (currentUser) {
      navigateTo("dashboard", "overview");
    } else {
      enterAsGuest("overview");
    }
  };

  return (
    <div className="min-h-screen bg-[#07080a] text-[#f4f5f7] relative overflow-hidden">
      <OpeningSequence visible={showOpening} onDone={() => setShowOpening(false)} />
      {/* Ambient Raycast-style subtle radial gradients */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-violet-600/[0.11] blur-[140px]" />
        <div className="absolute top-[18%] right-[10%] w-[460px] h-[420px] rounded-full bg-blue-600/[0.08] blur-[130px]" />
      </div>

      {/* Minimal Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] rc-glass">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <a href="#/" className="focus:outline-none">
            <BrandLogo size={26} />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-zinc-400">
            <a href="#platforms" className="hover:text-white transition-colors">Platforms</a>
            <a href="#activity" className="hover:text-white transition-colors">Activity</a>
            <a href="#ai-coach" className="hover:text-white transition-colors">AI Coach</a>
            <a href="#analytics" className="hover:text-white transition-colors">Analytics</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06] text-xs text-zinc-400 transition-colors"
            >
              <Command className="w-3.5 h-3.5" />
              <span className="rc-kbd">⌘K</span>
            </button>

            {currentUser ? (
              <button
                type="button"
                onClick={() => navigateTo("dashboard", "overview")}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-colors"
              >
                <span>Open Workspace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-300 hover:text-white hover:bg-white/[0.05] transition-colors"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={handleGetStarted}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-colors"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-16 pb-20 px-4 sm:px-6 rc-grid-bg">
        <div className="max-w-5xl mx-auto text-center relative">
          <HeroLogoCore />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-[12px] text-zinc-300 mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Unified Developer Analytics & AI Coaching</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[1.06] text-white max-w-3xl mx-auto"
          >
            Your entire coding journey.{" "}
            <span className="bg-gradient-to-r from-white via-violet-200 to-blue-300 bg-clip-text text-transparent">
              One workspace.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-5 text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed"
          >
            Connect LeetCode, Codeforces, CodeChef, GeeksforGeeks, and GitHub into a single command center.
            Track contest ratings, inspect unified coding streaks, and let AI Coding Coach pinpoint what to practice next.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              type="button"
              onClick={handleGetStarted}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-black text-sm font-semibold hover:bg-zinc-200 shadow-[0_0_30px_rgba(255,255,255,0.16)] transition-all"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleExploreDashboard}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.08] text-sm font-medium text-zinc-100 transition-all"
            >
              <Terminal className="w-4 h-4 text-violet-400" />
              <span>Explore Dashboard</span>
            </button>
          </motion.div>

          {/* Floating Platform Integration Logos */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-11 flex flex-wrap items-center justify-center gap-3"
          >
            {FLOATING_PLATFORMS.map((plat, idx) => (
              <motion.div
                key={plat.key}
                animate={{ y: [0, idx % 2 === 0 ? -4 : 4, 0] }}
                transition={{ duration: 4.5 + idx * 0.4, repeat: Infinity, ease: "easeInOut", delay: plat.delay }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/[0.08] bg-[#0e1016]/90 text-xs text-zinc-300 shadow-[0_6px_20px_rgba(0,0,0,0.45)]"
              >
                <PlatformIcon platform={plat.key} size={16} />
                <span>{plat.name}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Interactive Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 relative"
          >
            <div className="absolute -inset-px rounded-xl bg-gradient-to-b from-violet-500/25 via-blue-500/10 to-transparent blur-sm pointer-events-none" />
            <div className="relative rounded-xl border border-white/12 bg-[#0b0c10]/95 shadow-[0_32px_100px_rgba(0,0,0,0.85)] overflow-hidden text-left">
              {/* Window Chrome */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07] bg-[#0f1117]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  <span className="ml-3 text-[11px] font-mono-num text-zinc-500">workspace://coding-coach</span>
                </div>
                <div className="flex items-center gap-1 rounded-lg p-0.5 bg-white/[0.04] border border-white/[0.07]">
                  {[
                    { id: "overview", label: "Overview" },
                    { id: "coach", label: "AI Coach" },
                    { id: "activity", label: "Activity" }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPreviewTab(t.id)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                        previewTab === t.id ? "bg-white/[0.1] text-white" : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview Body */}
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[320px]">
                <div className="hidden md:flex md:col-span-3 flex-col justify-between border-r border-white/[0.06] p-4 bg-[#090a0e]">
                  <div className="space-y-1">
                    {["Overview", "Connected Platforms", "Analytics", "Coding Activity", "AI Coach", "Leaderboard"].map((item, i) => (
                      <div
                        key={item}
                        className={`px-2.5 py-1.5 rounded-md text-xs flex items-center justify-between ${
                          (previewTab === "overview" && i === 0) ||
                          (previewTab === "coach" && i === 4) ||
                          (previewTab === "activity" && i === 3)
                            ? "bg-white/[0.08] text-white font-medium"
                            : "text-zinc-500"
                        }`}
                      >
                        <span>{item}</span>
                        <span className="text-[10px] font-mono-num opacity-60">{i + 1}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-[11px] text-zinc-500 flex items-center justify-between pt-3 border-t border-white/[0.06]">
                    <span>Interactive Preview</span>
                    <span className="rc-kbd">⌘K</span>
                  </div>
                </div>

                <div className="md:col-span-9 p-5 sm:p-6">
                  {previewTab === "overview" && (
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs text-zinc-500">Workspace Snapshot</div>
                          <div className="text-base font-semibold text-white">Multi-Platform Command Center</div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-num px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          Live API Sync
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {[
                          { label: "Problems Solved", val: "1,284", sub: "Across 4 judges" },
                          { label: "Active Streak", val: "18 days", sub: "Consistency 89/100" },
                          { label: "CF Rating", val: "1,842", sub: "Expert · +64 peak" },
                          { label: "GitHub Stars", val: "312", sub: "28 public repos" }
                        ].map((k) => (
                          <div key={k.label} className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
                            <div className="text-[11px] text-zinc-500">{k.label}</div>
                            <div className="text-lg font-semibold font-mono-num text-white mt-1">{k.val}</div>
                            <div className="text-[11px] text-zinc-500 mt-0.5">{k.sub}</div>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-4 flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="text-xs font-medium text-white flex items-center gap-2">
                            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
                            <span>Coach Priority Signal</span>
                          </div>
                          <p className="text-xs text-zinc-400">
                            Dynamic Programming & Graph Traversal represent 11% of your recent solves — recommended 4 medium drills this week.
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0 hidden sm:block" />
                      </div>
                    </div>
                  )}

                  {previewTab === "coach" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-semibold text-white">
                          <Sparkles className="w-4 h-4 text-violet-400" />
                          <span>AI Coding Coach · Diagnostic Engine</span>
                        </div>
                        <span className="text-[11px] font-mono-num text-violet-300 px-2 py-0.5 rounded bg-violet-500/15 border border-violet-500/25">
                          Acceleration Track
                        </span>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3.5">
                          <div className="text-xs font-medium text-zinc-300 mb-2">Detected Topic Gaps</div>
                          <div className="space-y-2 text-xs">
                            <div className="flex items-center justify-between text-zinc-400">
                              <span>Dynamic Programming</span>
                              <span className="font-mono-num text-rose-300">Needs Depth</span>
                            </div>
                            <div className="flex items-center justify-between text-zinc-400">
                              <span>Graphs & Shortest Path</span>
                              <span className="font-mono-num text-amber-300">Below Avg</span>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3.5">
                          <div className="text-xs font-medium text-zinc-300 mb-2">Today's Queue</div>
                          <div className="space-y-1.5 text-xs text-zinc-400">
                            <div>1. Course Schedule II (LeetCode · Med)</div>
                            <div>2. CF 1400 Graph Upsolve</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {previewTab === "activity" && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-semibold text-white">Merged 365-Day Submission Cadence</div>
                        <span className="text-xs font-mono-num text-zinc-400">4 platforms combined</span>
                      </div>
                      <div className="flex gap-1.5 overflow-hidden py-2">
                        {PREVIEW_HEATMAP.map((col, ci) => (
                          <div key={ci} className="flex flex-col gap-1.5 flex-1">
                            {col.map((lvl, ri) => (
                              <div
                                key={ri}
                                className={`h-4 rounded-[3px] border border-white/[0.05] ${
                                  lvl === 0
                                    ? "bg-white/[0.04]"
                                    : lvl === 1
                                    ? "bg-[#0e4429]"
                                    : lvl === 2
                                    ? "bg-[#006d32]"
                                    : lvl === 3
                                    ? "bg-[#26a641]"
                                    : "bg-[#39d353]"
                                }`}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-zinc-500">
                        Automatically aggregates accepted submissions, contest days, and GitHub commit activity into a single calendar.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Platform Integrations Section */}
      <section id="platforms" className="py-20 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono-num uppercase tracking-widest text-violet-400">Integrations</span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-2">
              Five ecosystems. Zero tab switching.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-3">
              Paste a full profile URL or username once. Coding Coach fetches live verified stats via official APIs and resilient scrapers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { key: "leetcode", name: "LeetCode", desc: "Easy/Med/Hard solved counts, topic tags, contest rating & recent AC list." },
              { key: "codeforces", name: "Codeforces", desc: "Rating trajectory, rank title, best rank, submission tags & contest log." },
              { key: "codechef", name: "CodeChef", desc: "Star tiers (1★–7★), division (Div 1–4), global/country rank & history." },
              { key: "gfg", name: "GeeksforGeeks", desc: "Total solved problems, coding score, institute rank & POD streak." },
              { key: "github", name: "GitHub", desc: "Public repositories, stars, forks, top languages & contribution calendar." }
            ].map((p, i) => (
              <motion.div
                key={p.key}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="rc-surface rc-surface-hover rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center mb-4">
                    <PlatformIcon platform={p.key} size={20} />
                  </div>
                  <h3 className="text-sm font-semibold text-white">{p.name}</h3>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{p.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono-num text-zinc-500">
                  <span>Live Endpoint</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Animated Coding Activity Visualization Section */}
      <section id="activity" className="py-20 px-4 sm:px-6 border-t border-white/[0.06] bg-[#090a0e]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-mono-num uppercase tracking-widest text-blue-400">Activity Engine</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-2">
              Every submission, unified on one timeline.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
              Your competitive programming solves and open-source commits merge cleanly into a single 365-day activity map, revealing streaks, weekly cadence, and momentum drops before they happen.
            </p>
            <div className="mt-6 space-y-3 text-xs text-zinc-300">
              {[
                { icon: Activity, text: "Real-time streak & active-day computation across platforms" },
                { icon: Calendar, text: "Upcoming contest countdowns from LeetCode, Codeforces & CodeChef" },
                { icon: ShieldCheck, text: "Edge-cached APIs with clean fallback and rate-limit protection" }
              ].map((row, idx) => {
                const Icon = row.icon;
                return (
                  <div key={idx} className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-violet-400 shrink-0" />
                    <span>{row.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rc-surface rounded-xl p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-zinc-300">Animated Activity Cadence</span>
                <span className="text-[11px] font-mono-num text-zinc-500">12-Week Velocity Snapshot</span>
              </div>
              <div className="grid grid-cols-12 gap-1.5">
                {PREVIEW_HEATMAP.map((col, ci) => (
                  <div key={ci} className="flex flex-col gap-1.5">
                    {col.map((lvl, ri) => (
                      <motion.div
                        key={ri}
                        initial={{ opacity: 0.25, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: (ci * 7 + ri) * 0.008 }}
                        className={`aspect-square rounded-[3px] border border-white/[0.05] ${
                          lvl === 0
                            ? "bg-white/[0.03]"
                            : lvl === 1
                            ? "bg-[#0e4429]"
                            : lvl === 2
                            ? "bg-[#006d32]"
                            : lvl === 3
                            ? "bg-[#26a641]"
                            : "bg-[#39d353] shadow-[0_0_8px_rgba(57,211,83,0.35)]"
                        }`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Coding Coach Feature Showcase */}
      <section id="ai-coach" className="py-20 px-4 sm:px-6 border-t border-white/[0.06]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rc-surface rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-violet-400" />
                  <span className="text-sm font-semibold text-white">AI Coach Diagnostic</span>
                </div>
                <span className="text-[11px] font-mono-num text-zinc-500">Grounded in Live Stats</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {[
                  { icon: Target, title: "Weak-Topic Detection", body: "Compares your solved tag counts across core DSA pillars." },
                  { icon: Layers, title: "3-Week Roadmap", body: "Phased weekly plan calibrated to your current volume & rating." },
                  { icon: TrendingUp, title: "Daily Practice Queue", body: "Actionable problem sets linked directly to the topic gaps." }
                ].map((box) => {
                  const Icon = box.icon;
                  return (
                    <div key={box.title} className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-3.5">
                      <Icon className="w-4 h-4 text-violet-400 mb-2" />
                      <div className="text-xs font-semibold text-white">{box.title}</div>
                      <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">{box.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <span className="text-xs font-mono-num uppercase tracking-widest text-violet-400">AI Coding Coach</span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-2">
              Real diagnostics, never fabricated scores.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-3 leading-relaxed">
              Instead of generic advice, Coding Coach inspects your real LeetCode topic counts, Codeforces submission tags, difficulty splits, and contest history to surface exactly where your next rating jump is hiding.
            </p>
            <button
              type="button"
              onClick={handleExploreDashboard}
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.08] text-xs font-semibold text-white transition-colors"
            >
              <span>Launch AI Coach in Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Analytics & Productivity Section */}
      <section id="analytics" className="py-20 px-4 sm:px-6 border-t border-white/[0.06] bg-[#090a0e]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono-num uppercase tracking-widest text-zinc-400">Productivity & Analytics</span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-2">
              Built for keyboard-first speed.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                icon: BarChart3,
                title: "Weekly & Monthly Velocity",
                desc: "Track 7-day cadence and 6-month submission trends with interactive Recharts visualizations."
              },
              {
                icon: Command,
                title: "Raycast-Style Command Bar",
                desc: "Press ⌘K anywhere to jump across views, sync handles, load benchmarks, or open your share card."
              },
              {
                icon: Trophy,
                title: "Live Peer Benchmarking",
                desc: "Compare your real platform metrics side-by-side with any public LeetCode, Codeforces, or GitHub handle."
              }
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="rc-surface rc-surface-hover rounded-xl p-6">
                  <div className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center mb-4">
                    <Icon className="w-4 h-4 text-violet-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">{card.title}</h3>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Professional Footer */}
      <footer className="border-t border-white/[0.07] py-10 px-4 sm:px-6 bg-[#07080a]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <BrandLogo size={24} />
            <p className="text-xs text-zinc-500 mt-2">
              Unified competitive programming, open-source analytics & AI practice coaching.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a href="#platforms" className="hover:text-white transition-colors">Platforms</a>
            <a href="#activity" className="hover:text-white transition-colors">Activity</a>
            <a href="#ai-coach" className="hover:text-white transition-colors">AI Coach</a>
            <button type="button" onClick={handleExploreDashboard} className="hover:text-white transition-colors">
              Workspace
            </button>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-zinc-600">
          <span>© 2026 Coding Coach. Powered by live platform APIs and Supabase Auth.</span>
          <span className="font-mono-num">Press ⌘K to open Command Palette</span>
        </div>
      </footer>
    </div>
  );
}
