import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  Command,
  Sparkles,
  Activity,
  BarChart3,
  ShieldCheck,
  Calendar,
  ArrowRight,
  Trophy,
  Database,
  CheckCircle2,
  Flame
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo } from "../components/BrandLogo.jsx";
import { PlatformIcon } from "../components/PlatformIcon.jsx";

const CATEGORY_STRIP = [
  { key: "leetcode", label: "LeetCode", tab: "platforms" },
  { key: "codeforces", label: "Codeforces", tab: "platforms" },
  { key: "codechef", label: "CodeChef", tab: "platforms" },
  { key: "gfg", label: "GeeksforGeeks", tab: "platforms" },
  { key: "github", label: "GitHub", tab: "platforms" },
  { key: "coach", label: "AI Coach", icon: Sparkles, color: "bg-[#f3e8ff] text-[#6d28d9]", tab: "coach" },
  { key: "analytics", label: "Analytics", icon: BarChart3, color: "bg-[#e0f2fe] text-[#0369a1]", tab: "analytics" },
  { key: "activity", label: "Contests", icon: Calendar, color: "bg-[#fef3c7] text-[#b45309]", tab: "activity" }
];

const LATEST_CARDS = [
  {
    eyebrow: "NEW WORKSPACE",
    title: "Your coding journey. Reimagined.",
    desc: "One Apple-clean dashboard for LeetCode, Codeforces, CodeChef, GFG & GitHub.",
    bg: "bg-[#1d1d1f] text-white",
    eyebrowColor: "text-white/60",
    descColor: "text-white/75",
    accent: "bg-white/10 text-white",
    tag: "Live API Sync",
    tab: "overview"
  },
  {
    eyebrow: "AI CODING COACH",
    title: "Spot every weak topic instantly.",
    desc: "Diagnostics grounded strictly in your real submission history & contest tags.",
    bg: "bg-gradient-to-br from-[#2b1055] via-[#4a0057] to-[#7b1fa2] text-white",
    eyebrowColor: "text-purple-200/80",
    descColor: "text-purple-100/80",
    accent: "bg-white/15 text-white",
    tag: "3-Week Roadmap",
    tab: "coach"
  },
  {
    eyebrow: "DEDICATED AUTH",
    title: "Sign in & stay right here.",
    desc: "Powered by your own Supabase Auth & Postgres database with Row Level Security.",
    bg: "bg-white text-[#1d1d1f] border border-black/[0.06]",
    eyebrowColor: "text-[#0071e3]",
    descColor: "text-[#6e6e73]",
    accent: "bg-[#f5f5f7] text-[#1d1d1f]",
    tag: "Supabase Ready",
    tab: "settings"
  },
  {
    eyebrow: "UNIFIED HEATMAP",
    title: "Every streak on one calendar.",
    desc: "Merge competitive submissions and GitHub commits across 365 days automatically.",
    bg: "bg-gradient-to-br from-[#e8f8ee] to-[#c7f2d6] text-[#0c2d19]",
    eyebrowColor: "text-[#0d6832]",
    descColor: "text-[#1b4d2e]/80",
    accent: "bg-white/80 text-[#0c2d19]",
    tag: "365-Day View",
    tab: "activity"
  }
];

const MINI_HEATMAP = [
  [0, 1, 2, 1, 3, 2, 0],
  [1, 2, 4, 2, 1, 1, 2],
  [2, 3, 1, 3, 4, 2, 1],
  [1, 2, 3, 4, 3, 1, 2],
  [2, 4, 4, 3, 2, 4, 3],
  [3, 2, 3, 4, 4, 3, 2],
  [1, 3, 2, 3, 4, 4, 3],
  [2, 4, 4, 3, 4, 3, 4]
];

export function LandingPage() {
  const {
    currentUser,
    setAuthModalOpen,
    enterAsGuest,
    navigateTo,
    setCommandPaletteOpen
  } = useApp();

  const carouselRef = useRef(null);
  const [selectedFeature, setSelectedFeature] = useState(null);

  const openAuthOrWorkspace = () => {
    if (currentUser && currentUser.provider !== "guest") {
      navigateTo("dashboard", "overview");
    } else {
      setAuthModalOpen(true);
    }
  };

  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] selection:bg-[#0071e3]/20">
      {/* Slim Apple frosted-glass navbar */}
      <header className="sticky top-0 z-40 apple-glass border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4">
          <a href="#/" className="focus:outline-none shrink-0">
            <BrandLogo size={24} />
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[12px] font-medium text-[#1d1d1f]/80">
            <a href="#latest" className="hover:text-[#0071e3] transition-colors">Latest</a>
            <a href="#only-here" className="hover:text-[#0071e3] transition-colors">Features</a>
            <a href="#platforms" className="hover:text-[#0071e3] transition-colors">Platforms</a>
            <a href="#database" className="hover:text-[#0071e3] transition-colors">Supabase Auth</a>
            <button
              type="button"
              onClick={() => enterAsGuest("overview")}
              className="hover:text-[#0071e3] transition-colors"
            >
              Workspace
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Open command palette"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-[11px] font-medium text-[#6e6e73] transition-colors"
            >
              <Command className="w-3 h-3" />
              <span>⌘K</span>
            </button>

            {currentUser && currentUser.provider !== "guest" ? (
              <button
                type="button"
                onClick={() => navigateTo("dashboard", "overview")}
                className="apple-btn-primary px-4 py-1.5 text-xs"
              >
                Open Workspace
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => setAuthModalOpen(true)}
                  className="px-3 py-1 text-xs font-medium text-[#1d1d1f] hover:text-[#0071e3] transition-colors"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={openAuthOrWorkspace}
                  className="apple-btn-primary px-4 py-1.5 text-xs"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Apple-style two-tone Hero Header + Category Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.03em] leading-[1.08] max-w-3xl"
          >
            <span className="bg-gradient-to-r from-[#4a0057] via-[#0071e3] to-[#1d1d1f] bg-clip-text text-transparent">
              Coding Coach.
            </span>{" "}
            <span className="text-[#6e6e73]">
              The best way to master the code you love.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col items-start lg:items-end gap-2.5 shrink-0"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={openAuthOrWorkspace}
                className="apple-btn-primary px-5 py-2.5 text-sm"
              >
                <span>Start Free</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => enterAsGuest("overview")}
                className="apple-btn-secondary px-5 py-2.5 text-sm"
              >
                Explore Workspace
              </button>
            </div>
            <p className="text-xs text-[#6e6e73]">
              5 live coding platforms &bull; Supabase Auth &amp; Postgres ready
            </p>
          </motion.div>
        </div>

        {/* Horizontal Apple Store Category Icon Strip */}
        <div className="mt-12 flex items-center gap-4 sm:gap-7 overflow-x-auto pb-3 no-scrollbar">
          {CATEGORY_STRIP.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => enterAsGuest(item.tab)}
                className="group flex flex-col items-center gap-2.5 shrink-0 min-w-[78px] focus:outline-none"
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-[0_4px_16px_rgba(0,0,0,0.05)] group-hover:scale-105 group-hover:shadow-[0_10px_24px_rgba(0,0,0,0.1)] transition-all ${
                    item.color || "bg-white border border-black/[0.04]"
                  }`}
                >
                  {Icon ? (
                    <Icon className="w-7 h-7" />
                  ) : (
                    <PlatformIcon platform={item.key} size={30} />
                  )}
                </div>
                <span className="text-xs font-medium text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION: The latest. Take a look at what's new. */}
      <section id="latest" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-[-0.025em]">
            <span className="text-[#1d1d1f]">The latest.</span>{" "}
            <span className="text-[#6e6e73]">Take a look at what&apos;s new.</span>
          </h2>
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              aria-label="Scroll left"
              className="w-9 h-9 rounded-full bg-[#e8e8ed] hover:bg-[#dcdce2] text-[#1d1d1f] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              aria-label="Scroll right"
              className="w-9 h-9 rounded-full bg-[#e8e8ed] hover:bg-[#dcdce2] text-[#1d1d1f] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="flex gap-5 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory"
        >
          {LATEST_CARDS.map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => enterAsGuest(card.tab)}
              className={`apple-bento snap-start text-left min-w-[300px] sm:min-w-[360px] h-[360px] p-7 flex flex-col justify-between relative overflow-hidden ${card.bg}`}
            >
              <div>
                <p className={`text-[11px] font-bold uppercase tracking-wider ${card.eyebrowColor}`}>
                  {card.eyebrow}
                </p>
                <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight leading-tight mt-2">
                  {card.title}
                </h3>
                <p className={`text-sm mt-2.5 leading-relaxed ${card.descColor}`}>
                  {card.desc}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${card.accent}`}>
                  {card.tag}
                </span>
                <span className="apple-plus-btn bg-white/90 text-[#1d1d1f] shadow">
                  <Plus className="w-5 h-5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION: Only at Coding Coach. The total package. (Inspired directly by Apple Store screenshot!) */}
      <section id="only-here" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="mb-7">
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-[-0.025em]">
            <span className="text-[#4a0057]">Only at Coding Coach.</span>{" "}
            <span className="text-[#6e6e73]">The total package.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: Warm Butter Yellow (#f9e076) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            onClick={() => enterAsGuest("overview")}
            className="lg:col-span-4 rounded-[28px] bg-[#f9e076] text-[#1d1d1f] p-7 pb-0 flex flex-col justify-between min-h-[470px] overflow-hidden cursor-pointer relative shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#1d1d1f]/65">
                Coding Coach App
              </p>
              <h3 className="text-[28px] font-bold tracking-tight leading-[1.12] mt-2">
                Put your goals on it.
              </h3>
              <p className="text-[15px] text-[#1d1d1f]/80 mt-2.5 leading-snug max-w-[270px]">
                Make every streak unmistakably yours with daily targets and live progress synced to Supabase.
              </p>
            </div>

            {/* Clean Apple-style phone frame preview */}
            <div className="mt-6 mx-auto w-[86%] rounded-t-[34px] bg-white border-[7px] border-b-0 border-[#1d1d1f] pt-3 px-4 pb-5 shadow-xl relative">
              <div className="w-16 h-4 rounded-full bg-[#1d1d1f] mx-auto mb-4" />
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>Daily Streak</span>
                  <span className="inline-flex items-center gap-1 text-[#0d6832] bg-[#e8f8ee] px-2 py-0.5 rounded-full">
                    <Flame className="w-3 h-3" /> 18d
                  </span>
                </div>
                <div className="grid grid-cols-8 gap-1">
                  {MINI_HEATMAP.map((col, ci) => (
                    <div key={ci} className="flex flex-col gap-1">
                      {col.map((lvl, ri) => (
                        <div
                          key={ri}
                          className={`aspect-square rounded-[3px] ${
                            lvl === 0
                              ? "bg-[#f0f0f3]"
                              : lvl === 1
                              ? "bg-[#b7e4c7]"
                              : lvl === 2
                              ? "bg-[#74c69d]"
                              : lvl === 3
                              ? "bg-[#34c759]"
                              : "bg-[#00823b]"
                          }`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
                <div className="pt-2 flex items-center justify-between text-[11px] text-[#6e6e73]">
                  <span>Today: 3/2 goal met</span>
                  <CheckCircle2 className="w-4 h-4 text-[#34c759]" />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedFeature("goals");
              }}
              aria-label="Learn more about daily goals"
              className="apple-plus-btn bg-white/95 text-[#1d1d1f] shadow-md absolute bottom-5 right-5"
            >
              <Plus className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Card 2: Sky Blue (#7ad4ff) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            onClick={() => enterAsGuest("platforms")}
            className="lg:col-span-4 rounded-[28px] bg-[#7ad4ff] text-[#0c2340] p-7 pb-0 flex flex-col justify-between min-h-[470px] overflow-hidden cursor-pointer relative shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
          >
            <div>
              <h3 className="text-[28px] font-bold tracking-tight leading-[1.15]">
                Sync 5 platforms with live APIs or one click.
              </h3>
            </div>

            {/* Clean Apple-style floating white bag/card visual */}
            <div className="mt-8 mx-auto w-[86%] rounded-t-[28px] bg-white px-5 pt-6 pb-8 shadow-[0_-8px_30px_rgba(12,35,64,0.12)] space-y-3">
              {[
                { key: "leetcode", name: "LeetCode", metric: "Easy / Med / Hard" },
                { key: "codeforces", name: "Codeforces", metric: "Live Rating & Rank" },
                { key: "codechef", name: "CodeChef", metric: "Stars & Division" },
                { key: "github", name: "GitHub", metric: "Repos & Stars" }
              ].map((plat) => (
                <div
                  key={plat.key}
                  className="flex items-center justify-between py-2 border-b border-black/[0.06] last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <PlatformIcon platform={plat.key} size={22} />
                    <div>
                      <p className="text-xs font-bold text-[#1d1d1f]">{plat.name}</p>
                      <p className="text-[10px] text-[#6e6e73]">{plat.metric}</p>
                    </div>
                  </div>
                  <CheckCircle2 className="w-4 h-4 text-[#0071e3]" />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedFeature("platforms");
              }}
              aria-label="Learn more about platform sync"
              className="apple-plus-btn bg-white/95 text-[#1d1d1f] shadow-md absolute bottom-5 right-5"
            >
              <Plus className="w-5 h-5" />
            </button>
          </motion.div>

          {/* Column 3: Stacked Deep Plum + Soft Lavender cards */}
          <div className="lg:col-span-4 grid grid-rows-2 gap-5 min-h-[470px]">
            {/* Top card: Deep Plum (#4a0057) */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              onClick={() => enterAsGuest("coach")}
              className="rounded-[28px] bg-[#4a0057] text-white p-7 flex flex-col justify-between cursor-pointer relative shadow-[0_10px_30px_rgba(74,0,87,0.2)]"
            >
              <Sparkles className="w-9 h-9 text-white/90" />
              <div>
                <h3 className="text-[24px] font-bold tracking-tight leading-[1.18] max-w-[260px]">
                  AI Coach. Plus Instant Topic Diagnostics.
                </h3>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedFeature("coach");
                }}
                aria-label="Learn more about AI Coach"
                className="apple-plus-btn bg-white text-[#4a0057] shadow-md absolute bottom-5 right-5"
              >
                <Plus className="w-5 h-5" />
              </button>
            </motion.div>

            {/* Bottom card: Soft Lavender (#d6c2f0) */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25 }}
              onClick={() => setAuthModalOpen(true)}
              className="rounded-[28px] bg-[#d6c2f0] text-[#2c1445] p-7 flex flex-col justify-between cursor-pointer relative shadow-[0_10px_30px_rgba(0,0,0,0.06)]"
            >
              <Database className="w-9 h-9 text-[#2c1445]" />
              <div>
                <h3 className="text-[22px] font-bold tracking-tight leading-[1.2] max-w-[260px]">
                  Sign in with Supabase Auth. Own 100% of your user database.
                </h3>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedFeature("supabase");
                }}
                aria-label="Learn more about Supabase Auth"
                className="apple-plus-btn bg-white/90 text-[#2c1445] shadow-md absolute bottom-5 right-5"
              >
                <Plus className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Platforms & Supabase Feature Highlights */}
      <section id="platforms" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="mb-7">
          <h2 className="text-2xl sm:text-[32px] font-bold tracking-[-0.025em]">
            <span className="text-[#1d1d1f]">Connected ecosystems.</span>{" "}
            <span className="text-[#6e6e73]">Built for real engineers.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { key: "leetcode", name: "LeetCode", desc: "Difficulty splits, tags, contest rating & recent AC." },
            { key: "codeforces", name: "Codeforces", desc: "Live rank, peak rating, submission tags & log." },
            { key: "codechef", name: "CodeChef", desc: "Star tiers, divisions & global contest standing." },
            { key: "gfg", name: "GeeksforGeeks", desc: "Total solved, coding score & POD streak." },
            { key: "github", name: "GitHub", desc: "Repos, stars, forks & 365-day commit map." }
          ].map((p) => (
            <button
              key={p.key}
              type="button"
              onClick={() => enterAsGuest("platforms")}
              className="apple-card apple-card-hover p-6 text-left flex flex-col justify-between min-h-[190px]"
            >
              <div>
                <div className="w-11 h-11 rounded-2xl bg-[#f5f5f7] flex items-center justify-center mb-4">
                  <PlatformIcon platform={p.key} size={22} />
                </div>
                <h3 className="text-base font-bold text-[#1d1d1f]">{p.name}</h3>
                <p className="text-xs text-[#6e6e73] mt-1.5 leading-relaxed">{p.desc}</p>
              </div>
              <span className="text-xs font-semibold text-[#0071e3] mt-4">
                Connect ›
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Supabase Auth & DB Highlight Banner */}
      <section id="database" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="apple-card p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071e3] bg-[#0071e3]/10 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" /> Dedicated Supabase Auth &amp; Database
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
              Your users stay here. Your data stays yours.
            </h2>
            <p className="text-sm sm:text-base text-[#6e6e73] leading-relaxed">
              We removed the old shared Supabase redirect so sign-in never opens another project. Run <code className="font-mono-num text-xs bg-[#f5f5f7] px-1.5 py-0.5 rounded">supabase/schema.sql</code> in your own project to store profiles, handles, daily goals, and historical snapshots with strict Row Level Security.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="apple-btn-primary px-6 py-3 text-sm"
            >
              Sign In / Create Account
            </button>
            <button
              type="button"
              onClick={() => enterAsGuest("settings")}
              className="apple-btn-secondary px-6 py-3 text-sm"
            >
              Configure Supabase
            </button>
          </div>
        </div>
      </section>

      {/* Apple-style Quick Links & Footer */}
      <footer className="border-t border-black/[0.08] bg-[#f5f5f7] py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h3 className="text-lg font-bold text-[#1d1d1f] mb-4">Quick Links</h3>
            <div className="flex flex-wrap gap-2.5">
              {[
                { label: "Overview", icon: Activity, tab: "overview" },
                { label: "Connected Platforms", icon: Database, tab: "platforms" },
                { label: "Analytics", icon: BarChart3, tab: "analytics" },
                { label: "AI Coach", icon: Sparkles, tab: "coach" },
                { label: "Leaderboard", icon: Trophy, tab: "leaderboard" },
                { label: "Supabase Settings", icon: ShieldCheck, tab: "settings" }
              ].map(({ label, icon: Icon, tab }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => enterAsGuest(tab)}
                  className="apple-btn-secondary px-4 py-2 text-xs gap-2"
                >
                  <Icon className="w-3.5 h-3.5 text-[#0071e3]" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6e6e73]">
            <BrandLogo size={22} />
            <p>© 2026 Coding Coach. Inspired by clean Apple design &bull; Powered by Supabase Auth.</p>
          </div>
        </div>
      </footer>

      {/* Quick Info Modal when clicking '+' buttons on bento cards */}
      {selectedFeature && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/35 backdrop-blur-md"
          onClick={() => setSelectedFeature(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[28px] p-7 max-w-md w-full shadow-2xl space-y-4"
          >
            <h3 className="text-xl font-bold text-[#1d1d1f]">
              {selectedFeature === "goals"
                ? "Daily Goals & Streak Engine"
                : selectedFeature === "platforms"
                ? "5 Live Platform Integrations"
                : selectedFeature === "coach"
                ? "AI Coding Coach Diagnostics"
                : "Dedicated Supabase Auth & DB"}
            </h3>
            <p className="text-sm text-[#6e6e73] leading-relaxed">
              {selectedFeature === "goals"
                ? "Set your daily submission target (1–5 problems/day). Every synced platform merges into a unified 365-day heatmap and live consistency score."
                : selectedFeature === "platforms"
                ? "Paste your profile URL or username for LeetCode, Codeforces, CodeChef, GeeksforGeeks, and GitHub. Live APIs fetch ratings, solved counts, and contest history."
                : selectedFeature === "coach"
                ? "Coding Coach inspects your real solved topic tags to detect gaps, recommend daily drills, and build a 3-week improvement roadmap."
                : "Connect your own Supabase project URL and anon key inside Settings or .env, then run supabase/schema.sql. Users stay strictly inside Coding Coach and save directly to your Postgres tables."}
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedFeature(null)}
                className="apple-btn-secondary px-4 py-2 text-xs"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const target =
                    selectedFeature === "supabase"
                      ? "settings"
                      : selectedFeature === "goals"
                      ? "activity"
                      : selectedFeature;
                  setSelectedFeature(null);
                  enterAsGuest(target);
                }}
                className="apple-btn-primary px-5 py-2 text-xs"
              >
                Open Feature
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
