import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CheckCircle2, Flame, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { PlatformIcon } from "./PlatformIcon.jsx";

const DAYS = [
  { day: "Mon", val: 38, solved: 5 },
  { day: "Tue", val: 56, solved: 8 },
  { day: "Wed", val: 46, solved: 6 },
  { day: "Thu", val: 72, solved: 11 },
  { day: "Fri", val: 64, solved: 9 },
  { day: "Sat", val: 88, solved: 14 },
  { day: "Sun", val: 100, solved: 16 }
];

// Deterministic 14x3 mini LeetCode-style contribution grid (0..4 intensity)
const HEAT_MATRIX = [
  1, 2, 0, 3, 4, 2, 1, 3, 4, 3, 2, 4, 3, 4,
  2, 3, 4, 2, 3, 4, 2, 1, 3, 4, 4, 3, 4, 4,
  0, 2, 3, 4, 4, 2, 3, 4, 2, 3, 4, 4, 4, 4
];

const HEAT_CLASSES = [
  "bg-slate-200/80 dark:bg-white/[0.06]",
  "bg-[#9be9a8] dark:bg-[#0e4429]",
  "bg-[#40c463] dark:bg-[#006d32]",
  "bg-[#2cbb5d] dark:bg-[#26a641]",
  "bg-[#1a7f37] dark:bg-[#39d353] shadow-[0_0_8px_rgba(57,211,83,0.45)]"
];

function CountUp({ target, duration = 900 }) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    const start = performance.now();
    const from = Math.round(target * 0.65);
    let raf = 0;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(from + (target - from) * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return val.toLocaleString();
}

export function HeroVisual() {
  const [hoveredBar, setHoveredBar] = useState(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-180, 180], [-9, 9]), { stiffness: 160, damping: 20 });
  const rotateX = useSpring(useTransform(my, [-180, 180], [9, -9]), { stiffness: 160, damping: 20 });

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - (r.left + r.width / 2));
    my.set(e.clientY - (r.top + r.height / 2));
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    setHoveredBar(null);
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative w-full max-w-[540px] mx-auto py-10 px-4 flex items-center justify-center select-none"
      style={{ perspective: 1200 }}
    >
      {/* Ambient LeetCode-green + subtle indigo glow */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#2cbb5d]/28 via-[#39d353]/16 to-indigo-500/20 blur-3xl pointer-events-none" />

      {/* Slightdrop-style expanding radar pulse rings */}
      <div
        aria-hidden="true"
        className="sd-radar-ring absolute w-[76%] h-[76%] rounded-full border border-[#39d353]/25 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="sd-radar-ring absolute w-[76%] h-[76%] rounded-full border border-[#2cbb5d]/20 pointer-events-none"
        style={{ animationDelay: "-2s" }}
      />
      <div
        aria-hidden="true"
        className="sd-radar-ring absolute w-[76%] h-[76%] rounded-full border border-[#39d353]/18 pointer-events-none"
        style={{ animationDelay: "-4s" }}
      />

      {/* Rotating orbital rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="absolute w-[90%] h-[90%] rounded-full border border-dashed border-[#2cbb5d]/30 pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 58, repeat: Infinity, ease: "linear" }}
        className="absolute w-[70%] h-[70%] rounded-full border border-[#39d353]/18 pointer-events-none"
      />

      {/* Main 3D tilted glass dashboard core */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-[84%] rounded-[24px] p-5 bg-[var(--bg-elevated)]/92 backdrop-blur-xl border border-[#2cbb5d]/25 dark:border-[#39d353]/22 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.5),0_0_40px_-18px_rgba(44,187,93,0.4)] space-y-3.5 overflow-hidden"
      >
        {/* Subtle top rim highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#39d353]/70 to-transparent"
        />

        {/* Top row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39d353] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2cbb5d]" />
            </span>
            <span className="text-xs font-semibold text-[var(--text-primary)] truncate">
              Live Progress Snapshot
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-mono-num font-bold text-[#1a7f37] dark:text-[#39d353] bg-[#2cbb5d]/15 border border-[#2cbb5d]/25 px-2.5 py-0.5 rounded-full shrink-0">
            <CheckCircle2 className="w-3 h-3" /> +28% this wk
          </span>
        </div>

        {/* Metrics trio */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] p-2.5">
            <span className="text-[10px] text-[var(--text-muted)] block">Solved</span>
            <span className="text-base font-bold font-mono-num">
              <CountUp target={1284} />
            </span>
          </div>
          <div className="rounded-xl bg-[var(--bg-subtle)] border border-[#2cbb5d]/20 p-2.5">
            <span className="text-[10px] text-[var(--text-muted)] block">Rating</span>
            <span className="text-base font-bold font-mono-num text-[#1a7f37] dark:text-[#39d353]">
              <CountUp target={1894} />
            </span>
          </div>
          <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] p-2.5">
            <span className="text-[10px] text-[var(--text-muted)] block">Streak</span>
            <span className="text-base font-bold font-mono-num text-amber-500 dark:text-amber-400">
              27d
            </span>
          </div>
        </div>

        {/* LeetCode-style Weekly Velocity Bars (interactive hover) */}
        <div className="rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] p-3.5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-medium text-[var(--text-secondary)] inline-flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-[#2cbb5d] dark:text-[#39d353]" /> Weekly Velocity
            </span>
            <span className="text-[10px] font-mono-num font-semibold text-[#1a7f37] dark:text-[#39d353]">
              {hoveredBar !== null
                ? `${DAYS[hoveredBar].day} · ${DAYS[hoveredBar].solved} solved`
                : "Mon → Sun"}
            </span>
          </div>
          <div className="h-20 flex items-end justify-between gap-2">
            {DAYS.map((d, i) => {
              const active = hoveredBar === i;
              return (
                <motion.button
                  key={d.day}
                  type="button"
                  onMouseEnter={() => setHoveredBar(i)}
                  onMouseLeave={() => setHoveredBar(null)}
                  initial={{ height: "12%" }}
                  animate={{ height: `${d.val}%` }}
                  transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  aria-label={`${d.day}: ${d.solved} solved`}
                  className={`flex-1 rounded-t-lg transition-all duration-150 cursor-pointer focus:outline-none ${
                    active
                      ? "bg-gradient-to-t from-[#26a641] via-[#39d353] to-[#7ee787] shadow-[0_0_20px_rgba(57,211,83,0.65)] scale-x-105"
                      : "bg-gradient-to-t from-[#006d32] via-[#26a641] to-[#39d353] shadow-[0_0_12px_rgba(44,187,93,0.3)]"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Mini LeetCode Submission Heatmap Strip */}
        <div className="flex items-center justify-between gap-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] px-3 py-2.5">
          <div className="grid grid-cols-14 gap-[3px] flex-1">
            {HEAT_MATRIX.map((lvl, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: 0.01 * idx }}
                whileHover={{ scale: 1.45 }}
                className={`aspect-square rounded-[3px] ${HEAT_CLASSES[lvl]}`}
              />
            ))}
          </div>
          <div className="text-right shrink-0 pl-1">
            <p className="text-[10px] font-mono-num font-bold text-[#1a7f37] dark:text-[#39d353] leading-none">
              AC Streak
            </p>
            <p className="text-[9px] text-[var(--text-muted)] mt-1 leading-none">42 days</p>
          </div>
        </div>

        {/* Connected platform pills */}
        <div className="flex items-center justify-between pt-0.5">
          <div className="flex -space-x-1.5">
            {["leetcode", "codeforces", "codechef", "gfg", "github"].map((plat) => (
              <div
                key={plat}
                className="w-7 h-7 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-strong)] flex items-center justify-center shadow-sm"
              >
                <PlatformIcon platform={plat} size={14} />
              </div>
            ))}
          </div>
          <span className="text-[10px] font-medium text-[var(--text-muted)] inline-flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2cbb5d] dark:text-[#39d353]" /> 5 platforms unified
          </span>
        </div>
      </motion.div>

      {/* Floating top-right AI Coach chip */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[var(--bg-elevated)] border border-indigo-500/30 shadow-xl absolute -top-2 right-0"
      >
        <div className="w-7 h-7 rounded-lg bg-indigo-500/15 text-indigo-400 flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5" />
        </div>
        <div className="leading-tight">
          <p className="text-[10px] text-[var(--text-muted)]">AI Focus</p>
          <p className="text-xs font-bold">DP &amp; Graphs</p>
        </div>
      </motion.div>

      {/* Floating bottom-left Streak chip */}
      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[var(--bg-elevated)] border border-[#2cbb5d]/35 shadow-xl absolute -bottom-2 left-0"
      >
        <div className="w-7 h-7 rounded-lg bg-[#2cbb5d]/15 text-[#1a7f37] dark:text-[#39d353] flex items-center justify-center">
          <Flame className="w-3.5 h-3.5" />
        </div>
        <div className="leading-tight">
          <p className="text-[10px] text-[var(--text-muted)]">Consistency</p>
          <p className="text-xs font-bold font-mono-num text-[#1a7f37] dark:text-[#39d353]">
            94 / 100
          </p>
        </div>
      </motion.div>
    </div>
  );
}
