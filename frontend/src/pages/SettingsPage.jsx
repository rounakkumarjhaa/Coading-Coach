import React, { useState } from "react";
import {
  ShieldCheck,
  LogOut,
  Share2,
  Trash2,
  Keyboard,
  Target,
  Database,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

export function SettingsPage() {
  const {
    currentUser,
    setAuthModalOpen,
    signOut,
    dailyGoal,
    setDailyGoal,
    setShareModalOpen,
    clearAllPlatforms,
    handles,
    supabaseConfig,
    reconfigureSupabase,
    resetSupabaseConfig
  } = useApp();

  const [sbUrl, setSbUrl] = useState(supabaseConfig.url || "");
  const [sbKey, setSbKey] = useState(supabaseConfig.anonKey || "");
  const [sbMessage, setSbMessage] = useState(null);

  const handleSaveSupabase = (e) => {
    e.preventDefault();
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(sbUrl.trim())) {
      setSbMessage({
        type: "error",
        text: "Enter a valid Supabase Project URL (e.g. https://your-project-ref.supabase.co)."
      });
      return;
    }
    if (sbKey.trim().length < 20) {
      setSbMessage({ type: "error", text: "Enter a valid Supabase anon public key." });
      return;
    }
    reconfigureSupabase(sbUrl.trim(), sbKey.trim());
    setSbMessage({
      type: "success",
      text: "Saved! Sign in now to connect directly to your own Coding Coach Supabase database."
    });
  };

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
        <h2 className="text-2xl font-extrabold tracking-tight">Workspace Settings</h2>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Configure your dedicated Supabase Auth project, daily goal, and shortcuts.
        </p>
      </div>

      <div className="pro-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={currentUser?.avatar || "https://api.dicebear.com/7.x/initials/svg?seed=CC&backgroundColor=6366f1"}
            alt={currentUser?.name || "User"}
            className="w-12 h-12 rounded-full object-cover border border-[var(--border-hairline)]"
          />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-base font-bold">{currentUser?.name || "Workspace Guest"}</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#2cbb5d]/15 text-[#1a7f37] dark:text-[#39d353]">
                <ShieldCheck className="w-3 h-3" />
                {currentUser?.provider && currentUser.provider !== "guest" ? "Supabase Authenticated" : "Local Guest"}
              </span>
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-0.5">{currentUser?.email || "Not signed in"}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {(!currentUser || currentUser.provider === "guest") && (
            <button type="button" onClick={() => setAuthModalOpen(true)} className="pro-btn-primary px-4 py-2 text-xs">
              Sign In / Sign Up
            </button>
          )}
          <button type="button" onClick={signOut} className="pro-btn-secondary px-4 py-2 text-xs">
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="pro-card p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#2cbb5d]" />
              <h3 className="text-base font-bold">Supabase Auth &amp; User Database</h3>
            </div>
            <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-2xl">
              Connect your <strong>dedicated Coding Coach</strong> Supabase project so sign-in never opens another project and all user data saves directly to your Postgres database. Run{" "}
              <code className="font-mono-num bg-[var(--bg-subtle)] px-1.5 py-0.5 rounded">supabase/schema.sql</code> in its SQL Editor.
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full ${
              supabaseConfig.configured ? "bg-[#2cbb5d]/15 text-[#1a7f37] dark:text-[#39d353]" : "bg-amber-500/15 text-amber-500"
            }`}
          >
            {supabaseConfig.configured ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" /> Connected ({supabaseConfig.source})
              </>
            ) : (
              <>
                <AlertCircle className="w-3.5 h-3.5" /> Setup Needed
              </>
            )}
          </span>
        </div>

        <form onSubmit={handleSaveSupabase} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="sb-url" className="text-xs font-semibold block mb-1">Project URL</label>
              <input
                id="sb-url"
                type="url"
                value={sbUrl}
                onChange={(e) => setSbUrl(e.target.value)}
                placeholder="https://your-project-ref.supabase.co"
                className="pro-input px-3.5 py-2.5 text-xs"
              />
            </div>
            <div>
              <label htmlFor="sb-key" className="text-xs font-semibold block mb-1">Anon Public Key</label>
              <input
                id="sb-key"
                type="password"
                value={sbKey}
                onChange={(e) => setSbKey(e.target.value)}
                placeholder="eyJhbGciOi..."
                className="pro-input px-3.5 py-2.5 text-xs"
              />
            </div>
          </div>

          {sbMessage && (
            <div
              className={`text-xs rounded-xl px-3.5 py-2.5 border ${
                sbMessage.type === "error"
                  ? "bg-rose-500/10 border-rose-500/30 text-rose-500"
                  : "bg-[#2cbb5d]/10 border-[#2cbb5d]/30 text-[#1a7f37] dark:text-[#39d353]"
              }`}
            >
              {sbMessage.text}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5">
            <button type="submit" className="pro-btn-primary px-5 py-2 text-xs">
              Save Supabase Connection
            </button>
            {supabaseConfig.source === "local" && (
              <button
                type="button"
                onClick={() => {
                  resetSupabaseConfig();
                  setSbUrl("");
                  setSbKey("");
                  setSbMessage({ type: "success", text: "Cleared local Supabase credentials." });
                }}
                className="pro-btn-secondary px-4 py-2 text-xs"
              >
                Clear Local Override
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="pro-card p-6 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Target className="w-4 h-4 text-indigo-400" />
            <span>Daily Submission Target</span>
          </div>
          <p className="text-xs text-[var(--text-muted)]">Sets the daily target shown in Overview and Activity.</p>
          <div className="flex items-center gap-2 pt-1">
            {[1, 2, 3, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setDailyGoal(n)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono-num font-semibold transition-colors ${
                  dailyGoal === n
                    ? "bg-indigo-500 text-white"
                    : "bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {n}/day
              </button>
            ))}
          </div>
        </div>

        <div className="pro-card p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold">
              <Share2 className="w-4 h-4 text-sky-400" />
              <span>Share Developer Card</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-1">
              Generate a clean summary card for LinkedIn, X, or portfolio sharing.
            </p>
          </div>
          <button type="button" onClick={() => setShareModalOpen(true)} className="pro-btn-secondary self-start px-4 py-2 text-xs">
            Open Share Card
          </button>
        </div>
      </div>

      <div className="pro-card p-6">
        <div className="flex items-center gap-2 text-sm font-bold mb-4">
          <Keyboard className="w-4 h-4 text-[var(--text-muted)]" />
          <span>Keyboard Shortcuts</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {shortcuts.map((s) => (
            <div key={s.desc} className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[var(--bg-subtle)] text-xs">
              <span className="font-medium">{s.desc}</span>
              <span className="flex items-center gap-1">
                {s.keys.map((k) => (
                  <span key={k} className="rc-kbd">{k}</span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="pro-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-bold">Clear Saved Handles &amp; Cache</h3>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Currently storing {Object.values(handles).filter(Boolean).length} handle(s) in browser storage.
          </p>
        </div>
        <button
          type="button"
          onClick={clearAllPlatforms}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 text-xs font-semibold border border-rose-500/25 transition-colors self-start sm:self-auto"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Reset Workspace Data</span>
        </button>
      </div>
    </div>
  );
}
