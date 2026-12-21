import React from "react";
import { ShieldCheck, LogOut, Share2, Trash2, Keyboard, Target } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

export function SettingsPage() {
  const {
    currentUser,
    signInWithGoogle,
    signOut,
    dailyGoal,
    setDailyGoal,
    setShareModalOpen,
    clearAllPlatforms,
    handles
  } = useApp();

  const shortcuts = [
    { keys: ["⌘", "K"], desc: "Open Command Palette" },
    { keys: ["1"], desc: "Jump to Overview" },
    { keys: ["2"], desc: "Jump to Connected Platforms" },
    { keys: ["3"], desc: "Jump to Analytics" },
    { keys: ["4"], desc: "Jump to Coding Activity" },
    { keys: ["5"], desc: "Jump to AI Coach" },
    { keys: ["6"], desc: "Jump to Leaderboard" },
    { keys: ["7"], desc: "Jump to Settings" }
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-lg font-semibold text-white tracking-tight">Workspace Settings</h2>
        <p className="text-xs text-zinc-400 mt-1">
          Manage your Supabase Google session, daily goal target, keyboard shortcuts, and cached handles.
        </p>
      </div>

      {/* Authentication & Account */}
      <div className="rc-surface rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <img
            src={currentUser?.avatar || "https://api.dicebear.com/7.x/bottts/svg?seed=codingcoach"}
            alt={currentUser?.name || "User"}
            className="w-11 h-11 rounded-full object-cover border border-white/10"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-white">{currentUser?.name || "Workspace Guest"}</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-mono-num px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                <ShieldCheck className="w-3 h-3" />
                {currentUser?.provider === "google" ? "Google OAuth" : "Local Session"}
              </span>
            </div>
            <div className="text-xs text-zinc-400 mt-0.5">{currentUser?.email || "Not signed in with Google"}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {currentUser?.provider !== "google" && (
            <button
              type="button"
              onClick={signInWithGoogle}
              className="px-3.5 py-2 rounded-lg bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-colors"
            >
              Connect Google Account
            </button>
          )}
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-xs font-medium text-zinc-200 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Daily Goal & Share Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rc-surface rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Target className="w-4 h-4 text-violet-400" />
            <span>Daily Submission Target</span>
          </div>
          <p className="text-xs text-zinc-400">
            Sets the daily target shown in your Overview consistency card and Activity tracker.
          </p>
          <div className="flex items-center gap-2 pt-1">
            {[1, 2, 3, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setDailyGoal(n)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono-num border transition-colors ${
                  dailyGoal === n
                    ? "bg-violet-500/20 border-violet-500/40 text-violet-200"
                    : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white"
                }`}
              >
                {n} / day
              </button>
            ))}
          </div>
        </div>

        <div className="rc-surface rounded-xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <Share2 className="w-4 h-4 text-blue-400" />
              <span>Export & Share Profile Card</span>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Generate a clean developer summary card for LinkedIn, X, or portfolio sharing.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShareModalOpen(true)}
            className="self-start px-3.5 py-2 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.08] text-xs font-medium text-white transition-colors"
          >
            Open Share Card Preview
          </button>
        </div>
      </div>

      {/* Keyboard Shortcuts */}
      <div className="rc-surface rounded-xl p-5">
        <div className="flex items-center gap-2 text-sm font-semibold text-white mb-4">
          <Keyboard className="w-4 h-4 text-zinc-400" />
          <span>Keyboard Shortcuts</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {shortcuts.map((s) => (
            <div key={s.desc} className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.02] border border-white/[0.06] text-xs">
              <span className="text-zinc-300">{s.desc}</span>
              <span className="flex items-center gap-1">
                {s.keys.map((k) => (
                  <span key={k} className="rc-kbd">{k}</span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Cached Data */}
      <div className="rc-surface rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-rose-500/20">
        <div>
          <h3 className="text-sm font-semibold text-white">Clear Saved Handles & Cache</h3>
          <p className="text-xs text-zinc-400 mt-1">
            Currently storing {Object.values(handles).filter(Boolean).length} handle(s) in browser localStorage.
          </p>
        </div>
        <button
          type="button"
          onClick={clearAllPlatforms}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-xs font-medium text-rose-200 transition-colors self-start sm:self-auto"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Reset Workspace Data</span>
        </button>
      </div>
    </div>
  );
}
