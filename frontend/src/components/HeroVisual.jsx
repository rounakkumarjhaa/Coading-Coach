import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Flame, Sparkles, TrendingUp, ShieldCheck } from "lucide-react";
import { PlatformIcon } from "./PlatformIcon.jsx";

const BARS = [34, 52, 44, 68, 60, 84, 96];

export function HeroVisual() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-180, 180], [-8, 8]), { stiffness: 160, damping: 20 });
  const rotateX = useSpring(useTransform(my, [-180, 180], [8, -8]), { stiffness: 160, damping: 20 });

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - (r.left + r.width / 2));
    my.set(e.clientY - (r.top + r.height / 2));
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative w-full max-w-[520px] mx-auto aspect-[5/4] flex items-center justify-center select-none"
      style={{ perspective: 1200 }}
    >
      {/* Ambient glows */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-emerald-500/25 via-sky-500/20 to-indigo-500/25 blur-3xl pointer-events-none" />

      {/* Rotating orbital ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
        className="absolute w-[88%] h-[88%] rounded-full border border-dashed border-emerald-500/25 pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 58, repeat: Infinity, ease: "linear" }}
        className="absolute w-[68%] h-[68%] rounded-full border border-indigo-500/20 pointer-events-none"
      />

      {/* Main 3D tilted glass dashboard core */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-[82%] rounded-[24px] p-5 bg-[var(--bg-elevated)]/90 backdrop-blur-xl border border-[var(--border-strong)] shadow-[0_28px_70px_-16px_rgba(0,0,0,0.45)] space-y-4"
      >
        {/* Top row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-[var(--text-primary)]">
              Live Progress Snapshot
            </span>
          </div>
          <span className="text-[11px] font-mono-num font-bold text-emerald-500 bg-emerald-500/15 px-2.5 py-0.5 rounded-full">
            +28% this wk
          </span>
        </div>

        {/* Metrics trio */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] p-2.5">
            <span className="text-[10px] text-[var(--text-muted)] block">Solved</span>
            <span className="text-base font-bold font-mono-num">1,284</span>
          </div>
          <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] p-2.5">
            <span className="text-[10px] text-[var(--text-muted)] block">Rating</span>
            <span className="text-base font-bold font-mono-num text-emerald-500">1,894</span>
          </div>
          <div className="rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] p-2.5">
            <span className="text-[10px] text-[var(--text-muted)] block">Streak</span>
            <span className="text-base font-bold font-mono-num text-amber-400">27d</span>
          </div>
        </div>

        {/* Rising Emerald Growth Bars */}
        <div className="rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] p-3.5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-medium text-[var(--text-secondary)] inline-flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> Weekly Velocity
            </span>
            <span className="text-[10px] font-mono-num text-[var(--text-muted)]">Mon → Sun</span>
          </div>
          <div className="h-24 flex items-end justify-between gap-2">
            {BARS.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: "12%" }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 rounded-t-lg bg-gradient-to-t from-emerald-600 via-emerald-400 to-teal-300 shadow-[0_0_16px_rgba(52,211,153,0.35)]"
              />
            ))}
          </div>
        </div>

        {/* Connected platform pills */}
        <div className="flex items-center justify-between pt-1">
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
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 5 platforms unified
          </span>
        </div>
      </motion.div>

      {/* Floating top-right AI Coach chip */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
        className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[var(--bg-elevated)] border border-indigo-500/30 shadow-xl absolute top-4 right-1"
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
        className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-[var(--bg-elevated)] border border-amber-500/30 shadow-xl absolute bottom-5 left-0"
      >
        <div className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-400 flex items-center justify-center">
          <Flame className="w-3.5 h-3.5" />
        </div>
        <div className="leading-tight">
          <p className="text-[10px] text-[var(--text-muted)]">Consistency</p>
          <p className="text-xs font-bold font-mono-num text-emerald-500">94 / 100</p>
        </div>
      </motion.div>
    </div>
  );
}
