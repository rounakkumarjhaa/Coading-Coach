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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/35 backdrop-blur-md"
          onClick={() => setShareModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[28px] border border-black/[0.06] bg-white p-6 shadow-[0_30px_90px_rgba(0,0,0,0.2)]"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#1d1d1f]">Shareable Developer Card</h3>
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-[24px] bg-gradient-to-br from-[#f9e076] via-[#fef6d8] to-[#7ad4ff]/55 p-6 mb-5 text-[#1d1d1f]">
              <div className="flex items-center justify-between mb-5">
                <BrandLogo size={26} />
                <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/80 text-[#1d1d1f]">
                  Verified Snapshot
                </span>
              </div>

              <div className="mb-5">
                <h4 className="text-xl font-bold tracking-tight">{currentUser?.name || "Developer"}</h4>
                <p className="text-xs font-mono-num text-[#424245] mt-1">
                  {handleParts.length ? handleParts.join(" · ") : "No platforms linked yet"}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { label: "Solved", val: statsSummary.totalSolved.toLocaleString() },
                  { label: "Contests", val: statsSummary.totalContests.toLocaleString() },
                  { label: "Streak", val: `${statsSummary.streak}d` },
                  { label: "Score", val: statsSummary.consistencyScore !== null ? `${statsSummary.consistencyScore}/100` : "—" }
                ].map((stat) => (
                  <div key={stat.label} className="rounded-2xl bg-white/85 p-3">
                    <div className="text-[10px] font-medium text-[#6e6e73]">{stat.label}</div>
                    <div className="text-base font-bold font-mono-num text-[#1d1d1f] mt-0.5">{stat.val}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                className="apple-btn-secondary px-4 py-2 text-xs"
              >
                Close
              </button>
              <button
                type="button"
                onClick={copySummary}
                className="apple-btn-primary px-5 py-2 text-xs"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? "Copied Summary" : "Copy Summary"}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
