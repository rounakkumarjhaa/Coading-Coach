import React, { useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Flame,
  Trophy,
  Target,
  ShieldCheck,
  Database,
  Sun,
  Moon,
  CheckCircle2,
  Zap,
  BarChart3,
  Layers,
  Terminal,
  Lock,
  GitBranch,
  Activity
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  Tooltip
} from "recharts";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo } from "../components/BrandLogo.jsx";
import { PlatformIcon } from "../components/PlatformIcon.jsx";
import { FaqSection } from "../components/FaqSection.jsx";

const HERO_VELOCITY = [
  { day: "Mon", solved: 4, commits: 6 },
  { day: "Tue", solved: 7, commits: 9 },
  { day: "Wed", solved: 5, commits: 4 },
  { day: "Thu", solved: 11, commits: 14 },
  { day: "Fri", solved: 8, commits: 10 },
  { day: "Sat", solved: 14, commits: 18 },
  { day: "Sun", solved: 12, commits: 15 }
];

const BENTO_BARS = [
  { m: "Jul", v: 62 },
  { m: "Aug", v: 88 },
  { m: "Sep", v: 74 },
  { m: "Oct", v: 118 },
  { m: "Nov", v: 136 },
  { m: "Dec", v: 164 }
];

const MARQUEE_ITEMS = [
  { key: "leetcode", label: "LeetCode" },
  { key: "codeforces", label: "Codeforces" },
  { key: "codechef", label: "CodeChef" },
  { key: "gfg", label: "GeeksforGeeks" },
  { key: "github", label: "GitHub" }
];

const HEATMAP_COLS = [
  [0, 1, 2, 1, 3, 2, 0],
  [1, 2, 4, 2, 1, 0, 1],
  [2, 3, 1, 3, 4, 2, 1],
  [0, 1, 2, 2, 3, 1, 2],
  [1, 3, 4, 3, 2, 4, 3],
  [2, 2, 1, 4, 3, 2, 1],
  [1, 1, 3, 3, 4, 3, 2],
  [3, 4, 2, 1, 2, 3, 4],
  [2, 1, 3, 4, 3, 2, 1],
  [1, 2, 4, 3, 4, 3, 2],
  [2, 3, 3, 4, 4, 3, 3],
  [3, 4, 4, 3, 4, 4, 4]
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Connect your handles in 10 seconds",
    desc: "Paste any username or profile URL from LeetCode, Codeforces, CodeChef, GeeksforGeeks, or GitHub. Zero OAuth friction for public stats.",
    highlight: "Auto-extracts handles from pasted URLs"
  },
  {
    num: "02",
    title: "Spot real topic gaps & rating trends",
    desc: "Our analytics engine merges 365 days of coding activity, computes your consistency score, and pinpoints the exact DSA topics holding back your next rating jump.",
    highlight: "100% grounded in verified submission counts"
  },
  {
    num: "03",
    title: "Sign in & keep every user in your Supabase DB",
    desc: "Dedicated Supabase Auth with Email/Password, Magic Link, and Google OAuth. Profiles, handles, goals, and snapshots persist safely under Row Level Security.",
    highlight: "Zero redirects to shared or external projects"
  }
];

export function LandingPage() {
  const {
    currentUser,
    setAuthModalOpen,
    enterAsGuest,
    navigateTo,
    setCommandPaletteOpen,
    updateHandle,
    syncAllPlatforms,
    theme,
    toggleTheme
  } = useApp();

  const [previewTab, setPreviewTab] = useState("overview");
  const [quickPlatform, setQuickPlatform] = useState("leetcode");
  const [quickHandle, setQuickHandle] = useState("");
  const [activeStep, setActiveStep] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  const openAuth = () => {
    if (currentUser && currentUser.provider !== "guest") {
      navigateTo("dashboard", "overview");
    } else {
      setAuthModalOpen(true);
    }
  };

  const handleQuickStart = (e) => {
    e.preventDefault();
    const cleaned = quickHandle.trim();
    if (!cleaned) {
      enterAsGuest("platforms");
      return;
    }
    updateHandle(quickPlatform, cleaned);
    enterAsGuest("overview");
    setTimeout(() => {
      syncAllPlatforms({ [quickPlatform]: cleaned });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] relative overflow-x-clip">
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-indigo-500 via-sky-400 to-emerald-400 origin-left z-50 pointer-events-none"
      />
      {/* Ambient Aurora Mesh */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="animate-pro-float absolute -top-48 left-1/2 -translate-x-1/2 w-[1050px] h-[540px] rounded-full bg-indigo-500/20 dark:bg-indigo-600/[0.18] blur-[140px]" />
        <div className="absolute top-[16%] -left-40 w-[520px] h-[520px] rounded-full bg-sky-400/15 dark:bg-sky-500/[0.12] blur-[130px]" />
        <div className="absolute top-[28%] -right-40 w-[520px] h-[520px] rounded-full bg-emerald-400/12 dark:bg-emerald-500/[0.10] blur-[130px]" />
      </div>

      {/* Floating Pill Navbar */}
      <header className="sticky top-0 z-40 px-4 pt-3">
        <div className="max-w-6xl mx-auto h-14 px-4 sm:px-5 rounded-full pro-glass border border-[var(--border-hairline)] shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.5)] flex items-center justify-between gap-4">
          <a href="#/" className="focus:outline-none shrink-0">
            <BrandLogo size={28} />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[var(--text-secondary)]">
            <a href="#preview" className="hover:text-[var(--text-primary)] transition-colors">Product</a>
            <a href="#features" className="hover:text-[var(--text-primary)] transition-colors">Features</a>
            <a href="#workflow" className="hover:text-[var(--text-primary)] transition-colors">How it works</a>
            <a href="#supabase" className="hover:text-[var(--text-primary)] transition-colors">Database</a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:inline-flex items-center px-2.5 py-1.5 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] text-[11px] font-mono-num text-[var(--text-muted)] transition-colors"
            >
              ⌘K
            </button>

            {currentUser && currentUser.provider !== "guest" ? (
              <button
                type="button"
                onClick={() => navigateTo("dashboard", "overview")}
                className="pro-btn-primary px-4 py-2 text-xs"
              >
                Dashboard <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="hidden sm:inline-flex px-3.5 py-2 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={openAuth}
                  className="pro-btn-primary px-4 py-2 text-xs"
                >
                  Get Started <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Flagship Hero */}
      <section className="relative z-10 pt-16 sm:pt-24 pb-16 px-4 sm:px-6 pro-grid-pattern">
        <div className="max-w-6xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-6xl lg:text-[72px] font-extrabold tracking-[-0.04em] leading-[1.03] max-w-4xl mx-auto"
          >
            The operating system for{" "}
            <span className="pro-gradient-text">serious coders.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-6 text-base sm:text-lg lg:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed"
          >
            Unify LeetCode, Codeforces, CodeChef, GeeksforGeeks, and GitHub inside one blistering workspace. Track real velocity, diagnose weak DSA topics, and own your user database on Supabase.
          </motion.p>

          {/* Interactive Quick-Connect Bar right in the Hero */}
          <motion.form
            onSubmit={handleQuickStart}
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="mt-9 max-w-2xl mx-auto p-2 rounded-2xl sm:rounded-full bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-[0_20px_50px_-15px_rgba(99,102,241,0.22)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
          >
            <div className="flex items-center gap-2 pl-3 pr-2 py-1.5 sm:border-r border-[var(--border-hairline)] shrink-0">
              <PlatformIcon platform={quickPlatform} size={18} />
              <select
                value={quickPlatform}
                onChange={(e) => setQuickPlatform(e.target.value)}
                aria-label="Choose coding platform"
                className="bg-transparent text-xs font-semibold text-[var(--text-primary)] focus:outline-none cursor-pointer"
              >
                <option value="leetcode" className="bg-[#0d1018] text-white">LeetCode</option>
                <option value="codeforces" className="bg-[#0d1018] text-white">Codeforces</option>
                <option value="codechef" className="bg-[#0d1018] text-white">CodeChef</option>
                <option value="gfg" className="bg-[#0d1018] text-white">GFG</option>
                <option value="github" className="bg-[#0d1018] text-white">GitHub</option>
              </select>
            </div>
            <input
              type="text"
              value={quickHandle}
              onChange={(e) => setQuickHandle(e.target.value)}
              placeholder="Enter handle (e.g. neal_wu, tourist, torvalds)"
              className="flex-1 bg-transparent px-3 py-2 text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] focus:outline-none"
            />
            <button type="submit" className="pro-btn-primary px-6 py-2.5 text-sm shrink-0">
              <span>Analyze Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-5 text-xs text-[var(--text-muted)]"
          >
            <button
              type="button"
              onClick={() => enterAsGuest("overview")}
              className="hover:text-[var(--text-primary)] font-medium transition-colors inline-flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-indigo-400" /> Launch live demo workspace
            </button>
            <span className="hidden sm:inline opacity-30">•</span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> No credit card needed
            </span>
            <span className="hidden sm:inline opacity-30">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-sky-400" /> Row Level Security built in
            </span>
          </motion.div>

          {/* Interactive Flagship Product Showcase Window */}
          <motion.div
            id="preview"
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 relative"
          >
            {/* Soft outer rim glow */}
            <div className="absolute -inset-1 rounded-[28px] bg-gradient-to-r from-indigo-500/35 via-sky-500/25 to-emerald-500/30 blur-2xl opacity-60 pointer-events-none" />

            <div className="relative rounded-[24px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_32px_90px_-20px_rgba(0,0,0,0.45)] overflow-hidden text-left">
              {/* macOS Chrome Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-400/90" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/90" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
                </div>

                <div className="flex items-center gap-1 p-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)]">
                  {[
                    { id: "overview", label: "Overview" },
                    { id: "coach", label: "AI Coach" },
                    { id: "heatmap", label: "Heatmap" },
                    { id: "db", label: "Supabase" }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setPreviewTab(tab.id)}
                      className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                        previewTab === tab.id
                          ? "bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow-sm"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview Inner Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[380px]">
                {/* Mock Sidebar */}
                <aside className="hidden lg:flex lg:col-span-3 flex-col justify-between border-r border-[var(--border-hairline)] p-4 bg-[var(--bg-subtle)]/50">
                  <div className="space-y-1">
                    {[
                      { id: "overview", label: "Overview", icon: Activity },
                      { id: "coach", label: "AI Diagnostics", icon: Sparkles },
                      { id: "heatmap", label: "Activity Matrix", icon: Flame },
                      { id: "db", label: "Supabase Vault", icon: Database }
                    ].map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPreviewTab(id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                          previewTab === id
                            ? "bg-indigo-500/15 text-indigo-500 dark:text-indigo-300 border border-indigo-500/25"
                            : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                  <div className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold">Live Sync Engine</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    </div>
                    <p className="text-[10px] text-[var(--text-muted)]">
                      5 APIs connected · Edge cached
                    </p>
                  </div>
                </aside>

                {/* Dynamic Preview Panel */}
                <div className="lg:col-span-9 p-5 sm:p-7">
                  <AnimatePresence mode="wait">
                    {previewTab === "overview" && (
                      <motion.div
                        key="overview"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.14 }}
                        className="space-y-5"
                      >
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {[
                            { label: "Problems Solved", val: "1,482", delta: "+38 this wk", color: "text-indigo-400" },
                            { label: "Current Streak", val: "27 days", delta: "Best: 61d", color: "text-amber-400" },
                            { label: "CF Rating", val: "1,894", delta: "Expert · +46", color: "text-sky-400" },
                            { label: "Consistency", val: "94/100", delta: "Top 3%", color: "text-emerald-400" }
                          ].map((kpi) => (
                            <div
                              key={kpi.label}
                              className="p-3.5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
                            >
                              <div className="text-[11px] text-[var(--text-muted)]">{kpi.label}</div>
                              <div className="text-xl font-bold font-mono-num mt-1">{kpi.val}</div>
                              <div className={`text-[10px] font-semibold mt-0.5 ${kpi.color}`}>{kpi.delta}</div>
                            </div>
                          ))}
                        </div>

                        <div className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold">7-Day Coding Velocity</span>
                            <span className="text-[11px] font-mono-num text-emerald-500 font-semibold">+24% vs last week</span>
                          </div>
                          <div className="h-44 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart data={HERO_VELOCITY} margin={{ top: 8, right: 6, left: 6, bottom: 0 }}>
                                <defs>
                                  <linearGradient id="heroGrad1" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.45} />
                                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                                  </linearGradient>
                                  <linearGradient id="heroGrad2" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.35} />
                                    <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                                  </linearGradient>
                                </defs>
                                <XAxis
                                  dataKey="day"
                                  stroke="#64748b"
                                  fontSize={11}
                                  tickLine={false}
                                  axisLine={false}
                                  interval={0}
                                  padding={{ left: 12, right: 12 }}
                                />
                                <Tooltip
                                  contentStyle={{
                                    backgroundColor: "#0d1018",
                                    borderColor: "rgba(255,255,255,0.12)",
                                    borderRadius: "10px",
                                    fontSize: "12px",
                                    color: "#f5f7fb"
                                  }}
                                />
                                <Area type="monotone" dataKey="commits" stroke="#34d399" strokeWidth={2} fill="url(#heroGrad2)" />
                                <Area type="monotone" dataKey="solved" stroke="#818cf8" strokeWidth={2.5} fill="url(#heroGrad1)" />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {previewTab === "coach" && (
                      <motion.div
                        key="coach"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm font-bold">
                            <Sparkles className="w-4 h-4 text-indigo-400" />
                            <span>AI Diagnostic Engine · Live Snapshot</span>
                          </div>
                          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-400">
                            Acceleration Track
                          </span>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3.5">
                          {[
                            { topic: "Dynamic Programming", pct: 34, status: "Gap Detected", color: "bg-rose-500" },
                            { topic: "Graphs & Shortest Path", pct: 48, status: "Below Target", color: "bg-amber-500" },
                            { topic: "Binary Search & Trees", pct: 82, status: "Strong", color: "bg-emerald-500" },
                            { topic: "Arrays & Two Pointers", pct: 91, status: "Mastered", color: "bg-sky-500" }
                          ].map((row) => (
                            <div key={row.topic} className="p-4 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
                              <div className="flex items-center justify-between text-xs mb-2">
                                <span className="font-semibold">{row.topic}</span>
                                <span className="font-mono-num text-[11px] text-[var(--text-muted)]">{row.status}</span>
                              </div>
                              <div className="h-2 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                                <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.pct}%` }} />
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-[var(--text-secondary)]">
                          <strong className="text-[var(--text-primary)]">Today&apos;s Recommendation:</strong> Solve{" "}
                          <em>Coin Change II (LC Med)</em> and <em>Dijkstra Shortest Path (CF 1400)</em> to lift your DP + Graph readiness by +12% this week.
                        </div>
                      </motion.div>
                    )}

                    {previewTab === "heatmap" && (
                      <motion.div
                        key="heatmap"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold">Unified 365-Day Contribution Matrix</h3>
                          <span className="text-xs font-mono-num text-emerald-500 font-semibold">1,940 events combined</span>
                        </div>
                        <div className="p-5 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] grid grid-cols-12 gap-2">
                          {HEATMAP_COLS.map((col, ci) => (
                            <div key={ci} className="flex flex-col gap-2">
                              {col.map((lvl, ri) => (
                                <div
                                  key={ri}
                                  className={`aspect-square rounded-[4px] ${
                                    lvl === 0
                                      ? "bg-slate-200 dark:bg-white/[0.06]"
                                      : lvl === 1
                                      ? "bg-emerald-200 dark:bg-[#0e4429]"
                                      : lvl === 2
                                      ? "bg-emerald-400 dark:bg-[#006d32]"
                                      : lvl === 3
                                      ? "bg-emerald-500 dark:bg-[#26a641]"
                                      : "bg-emerald-600 dark:bg-[#39d353] shadow-[0_0_10px_rgba(52,211,153,0.45)]"
                                  }`}
                                />
                              ))}
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-[var(--text-muted)]">
                          Automatically fuses LeetCode AC counts, Codeforces submissions, CodeChef contests, and GitHub commits into one calendar.
                        </p>
                      </motion.div>
                    )}

                    {previewTab === "db" && (
                      <motion.div
                        key="db"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm font-bold">
                            <Database className="w-4 h-4 text-emerald-500" />
                            <span>Your Own Supabase Postgres Schema</span>
                          </div>
                          <span className="text-[11px] font-mono-num px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 font-semibold">
                            RLS Enabled
                          </span>
                        </div>
                        <pre className="p-4 rounded-2xl bg-[#07090f] text-slate-200 border border-white/10 text-[11px] sm:text-xs font-mono-num overflow-x-auto leading-relaxed">
{`-- supabase/schema.sql (run inside YOUR project)
create table public.profiles (
  id uuid primary key references auth.users(id),
  email text, full_name text, daily_goal int default 2
);
create table public.platform_handles (
  user_id uuid primary key references auth.users(id),
  leetcode text, codeforces text, codechef text, gfg text, github text
);
create table public.platform_snapshots (
  id bigint generated always as identity primary key,
  user_id uuid not null, platform text, payload jsonb
);`}
                        </pre>
                        <p className="text-xs text-[var(--text-muted)]">
                          Sign in stays 100% inside Coding Coach — zero redirects to other projects.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Infinite Platform Marquee */}
      <section className="relative z-10 py-10 border-y border-[var(--border-hairline)] overflow-hidden bg-[var(--bg-elevated)]/60">
        <div className="animate-pro-marquee items-center gap-12 pr-12">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item.key}-${idx}`}
              className="inline-flex items-center gap-3 text-sm font-semibold text-[var(--text-secondary)] opacity-85 hover:opacity-100 transition-opacity shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex items-center justify-center">
                <PlatformIcon platform={item.key} size={20} />
              </div>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Asymmetric Pro Bento Grid */}
      <section id="features" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-24">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-500">
            Crafted for Peak Performance
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-3 leading-tight">
            Everything you need to climb the leaderboard.
          </h2>
          <p className="text-base text-[var(--text-secondary)] mt-4">
            Real data from live platform APIs, wrapped in a fast, zero-clutter interface engineered for daily focus.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Wide card 1: Velocity */}
          <div className="lg:col-span-7 pro-card pro-card-hover p-7 flex flex-col justify-between min-h-[320px]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mb-4">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Real-time growth trajectories</h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-md">
                  Track weekly submissions, 6-month coding volume, and live contest rating curves across Codeforces, CodeChef, and LeetCode.
                </p>
              </div>
            </div>
            <div className="h-36 mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={BENTO_BARS} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="growthGreenGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity={1} />
                      <stop offset="100%" stopColor="#059669" stopOpacity={0.85} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="m" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip
                    cursor={{ fill: "rgba(16,185,129,0.10)" }}
                    contentStyle={{
                      backgroundColor: "#0d1018",
                      borderColor: "rgba(16,185,129,0.35)",
                      borderRadius: "10px",
                      fontSize: "12px",
                      color: "#fff"
                    }}
                  />
                  <Bar dataKey="v" fill="url(#growthGreenGrad)" radius={[8, 8, 4, 4]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Card 2: AI Coach */}
          <div className="lg:col-span-5 pro-card pro-card-hover p-7 flex flex-col justify-between min-h-[320px] relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-violet-500/20 blur-3xl pointer-events-none" />
            <div>
              <div className="w-10 h-10 rounded-xl bg-violet-500/15 text-violet-400 flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">AI Coach diagnostics</h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1.5">
                Grounded exclusively in your solved topic tags — zero generic fluff.
              </p>
            </div>
            <div className="space-y-3 mt-6">
              {[
                { label: "Dynamic Programming", val: "32%", w: "32%", cls: "bg-rose-500" },
                { label: "Graph Traversal", val: "49%", w: "49%", cls: "bg-amber-500" },
                { label: "Greedy & Sorting", val: "86%", w: "86%", cls: "bg-emerald-500" }
              ].map((b) => (
                <div key={b.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span>{b.label}</span>
                    <span className="font-mono-num text-[var(--text-muted)]">{b.val}</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                    <div className={`h-full rounded-full ${b.cls}`} style={{ width: b.w }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Peer Benchmarks */}
          <div className="lg:col-span-5 pro-card pro-card-hover p-7 flex flex-col justify-between min-h-[290px]">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center mb-4">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Live peer leaderboard</h3>
              <p className="text-sm text-[var(--text-secondary)] mt-1.5">
                Compare ratings, solved counts, and GitHub stars against any public developer handle.
              </p>
            </div>
            <div className="space-y-2 mt-6">
              {[
                { rank: "#1", name: "tourist", score: "3,979 CF" },
                { rank: "#2", name: "neal_wu", score: "2,980 LC" },
                { rank: "#3", name: "You", score: "Sync live →", me: true }
              ].map((r) => (
                <div
                  key={r.name}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                    r.me
                      ? "bg-indigo-500/15 border border-indigo-500/30 text-indigo-400"
                      : "bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-mono-num text-[var(--text-muted)]">{r.rank}</span>
                    <span>{r.name}</span>
                  </span>
                  <span className="font-mono-num">{r.score}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Wide card 4: Supabase Auth & Database */}
          <div
            id="supabase"
            className="lg:col-span-7 pro-card pro-card-hover p-7 flex flex-col justify-between min-h-[290px] relative overflow-hidden"
          >
            <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 relative">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Dedicated Supabase Auth &amp; Postgres DB</h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1.5 max-w-lg">
                  Sign in with Email/Password, Magic Link, or Google without ever redirecting to another project. Every user profile, handle, goal, and snapshot persists in your own RLS-protected database.
                </p>
              </div>
              <button
                type="button"
                onClick={() => enterAsGuest("settings")}
                className="pro-btn-secondary px-4 py-2 text-xs shrink-0"
              >
                Configure →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6 relative">
              {[
                { icon: Database, title: "profiles", sub: "Users & daily goals" },
                { icon: GitBranch, title: "platform_handles", sub: "Synced handles" },
                { icon: Layers, title: "platform_snapshots", sub: "JSONB history" }
              ].map(({ icon: Icon, title, sub }) => (
                <div
                  key={title}
                  className="p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)]"
                >
                  <div className="flex items-center gap-2 text-xs font-mono-num font-bold text-emerald-500">
                    <Icon className="w-3.5 h-3.5" /> {title}
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] mt-1">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3-Step Workflow */}
      <section id="workflow" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-24">
        <div className="pro-card p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-500">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              From scattered tabs to daily momentum.
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Pick a step to inspect how Coding Coach turns raw profile URLs into structured weekly progress.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {WORKFLOW_STEPS.map((s, idx) => {
              const selected = activeStep === idx;
              return (
                <button
                  key={s.num}
                  type="button"
                  aria-label={`Step ${s.num}: ${s.title}`}
                  aria-pressed={selected}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all ${
                    selected
                      ? "bg-indigo-500/[0.08] border-indigo-500/40 shadow-sm"
                      : "bg-[var(--bg-subtle)] border-[var(--border-hairline)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-mono-num text-xs font-bold px-2.5 py-1 rounded-lg ${
                        selected
                          ? "bg-gradient-to-r from-indigo-500 to-sky-500 text-white"
                          : "bg-[var(--bg-elevated)] text-[var(--text-muted)]"
                      }`}
                    >
                      {s.num}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-base font-bold">{s.title}</h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                        {s.desc}
                      </p>
                      {selected && (
                        <p className="text-xs font-semibold text-indigo-500 dark:text-indigo-300 mt-2.5 inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {s.highlight}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FaqSection />

      {/* Final High-Impact CTA */}
      <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-24">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#0c4a6e] text-white p-10 sm:p-16 text-center shadow-[0_30px_80px_-20px_rgba(79,70,229,0.5)]">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-indigo-400/25 blur-3xl pointer-events-none" />
          <div className="relative space-y-5 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white/10 border border-white/15">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" /> Ready in under 30 seconds
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Build an unstoppable coding streak.
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Start free, connect your coding profiles, and manage every user in your own Supabase database.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={openAuth}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-slate-900 font-bold text-sm hover:bg-slate-100 shadow-lg transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Create Free Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => enterAsGuest("overview")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Target className="w-4 h-4" /> Explore Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Multi-Column SaaS Footer */}
      <footer className="relative z-10 border-t border-[var(--border-hairline)] py-14 px-4 sm:px-6 bg-[var(--bg-elevated)]/70">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-12 gap-8">
          <div className="col-span-2 md:col-span-4 space-y-3">
            <BrandLogo size={26} />
            <p className="text-xs text-[var(--text-muted)] max-w-xs leading-relaxed">
              Unified competitive programming analytics, data-grounded AI practice coaching, and dedicated Supabase Auth with Row Level Security.
            </p>
            <p className="text-[11px] font-mono-num text-emerald-500 font-semibold">
              ● Live API integrations ready
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-xs">
            <h4 className="font-bold text-[var(--text-primary)] mb-3">Product</h4>
            <ul className="space-y-2 text-[var(--text-secondary)]">
              <li><a href="#preview" className="hover:text-[var(--text-primary)] transition-colors">Showcase</a></li>
              <li><a href="#features" className="hover:text-[var(--text-primary)] transition-colors">Features</a></li>
              <li><a href="#workflow" className="hover:text-[var(--text-primary)] transition-colors">How it works</a></li>
              <li><a href="#faq" className="hover:text-[var(--text-primary)] transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <h4 className="font-bold text-[var(--text-primary)] mb-3">Platforms</h4>
            <ul className="space-y-2 text-[var(--text-secondary)]">
              <li><button type="button" onClick={() => enterAsGuest("platforms")} className="hover:text-[var(--text-primary)] transition-colors">LeetCode</button></li>
              <li><button type="button" onClick={() => enterAsGuest("platforms")} className="hover:text-[var(--text-primary)] transition-colors">Codeforces</button></li>
              <li><button type="button" onClick={() => enterAsGuest("platforms")} className="hover:text-[var(--text-primary)] transition-colors">CodeChef</button></li>
              <li><button type="button" onClick={() => enterAsGuest("platforms")} className="hover:text-[var(--text-primary)] transition-colors">GeeksforGeeks &amp; GitHub</button></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-xs">
            <h4 className="font-bold text-[var(--text-primary)] mb-3">Workspace</h4>
            <ul className="space-y-2 text-[var(--text-secondary)]">
              <li><button type="button" onClick={() => enterAsGuest("overview")} className="hover:text-[var(--text-primary)] transition-colors">Dashboard Overview</button></li>
              <li><button type="button" onClick={() => enterAsGuest("coach")} className="hover:text-[var(--text-primary)] transition-colors">AI Coding Coach</button></li>
              <li><button type="button" onClick={() => enterAsGuest("leaderboard")} className="hover:text-[var(--text-primary)] transition-colors">Peer Leaderboard</button></li>
              <li><button type="button" onClick={() => enterAsGuest("settings")} className="hover:text-[var(--text-primary)] transition-colors">Supabase Settings</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
          <span>© 2026 Coding Coach. Crafted for competitive developers.</span>
          <span className="font-mono-num">Press ⌘K anywhere for Command Palette</span>
        </div>
      </footer>
    </div>
  );
}
