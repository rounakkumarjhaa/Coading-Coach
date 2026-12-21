import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Copy, Check } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo } from "./BrandLogo.jsx";

export function ShareModal() {
  const { shareModalOpen, setShareModalOpen, currentUser, handles, analytics } = useApp();
  const [copied, setCopied] = useState(false);

  const { statsSummary } = analytics;
  const handleParts = [
    handles.leetcode && `LC: @${handles.leetcode}`,
    handles.codeforces && `CF: @${handles.codeforces}`,
    handles.codechef && `CC: @${handles.codechef}`,
    handles.gfg && `GFG: @${handles.gfg}`,
    handles.github && `GH: @${handles.github}`
  ].filter(Boolean);

  const copySummary = async () => {
    const text =
      `Coding Coach — Developer Analytics Summary\n` +
      `Total Problems Solved: ${statsSummary.totalSolved.toLocaleString()}\n` +
      `Contests Participated: ${statsSummary.totalContests.toLocaleString()}\n` +
      `Current Coding Streak: ${statsSummary.streak} days\n` +
      `Consistency Score: ${statsSummary.consistencyScore ?? "—"}/100\n` +
      (handleParts.length ? `Profiles: ${handleParts.join(" · ")}\n` : "") +
      `Tracked via Coding Coach`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <AnimatePresence>
      {shareModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setShareModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl border border-white/12 bg-[#0e1015] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-white">Shareable Developer Card</h3>
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/12 bg-gradient-to-br from-[#141722] via-[#0d0f15] to-[#0a0b10] p-5 mb-5">
              <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-violet-500/15 blur-3xl pointer-events-none" />
              <div className="flex items-center justify-between mb-5 relative">
                <BrandLogo size={24} />
                <span className="text-[10px] font-mono-num uppercase tracking-wider px-2 py-0.5 rounded border border-white/10 bg-white/[0.04] text-zinc-400">
                  Verified Snapshot
                </span>
              </div>

              <div className="mb-5 relative">
                <h4 className="text-lg font-semibold text-white">{currentUser?.name || "Developer"}</h4>
                <p className="text-xs font-mono-num text-zinc-400 mt-1">
                  {handleParts.length ? handleParts.join(" · ") : "No platforms linked yet"}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative">
                {[
                  { label: "Total Solved", val: statsSummary.totalSolved.toLocaleString() },
                  { label: "Contests", val: statsSummary.totalContests.toLocaleString() },
                  { label: "Streak", val: `${statsSummary.streak}d` },
                  { label: "Score", val: statsSummary.consistencyScore !== null ? `${statsSummary.consistencyScore}/100` : "—" }
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg border border-white/[0.08] bg-white/[0.03] p-3">
                    <div className="text-[11px] text-zinc-500">{stat.label}</div>
                    <div className="text-base font-semibold font-mono-num text-white mt-0.5">{stat.val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                className="px-3.5 py-2 rounded-lg border border-white/10 text-xs font-medium text-zinc-300 hover:bg-white/[0.05]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={copySummary}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied Summary" : "Copy Summary"}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
