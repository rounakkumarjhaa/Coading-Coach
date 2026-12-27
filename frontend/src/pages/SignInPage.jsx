import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Database,
  Info,
  Mail,
  Sparkles,
  Sun,
  Moon,
  TrendingUp
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo } from "../components/BrandLogo.jsx";
import { PlatformIcon } from "../components/PlatformIcon.jsx";

export function SignInPage() {
  const {
    navigateTo,
    signInWithEmail,
    signUpWithEmail,
    signInWithMagicLink,
    signInWithGoogle,
    enterAsGuest,
    supabaseConfig,
    authNotice,
    setAuthNotice,
    authLoading,
    reconfigureSupabase,
    theme,
    toggleTheme
  } = useApp();

  const [mode, setMode] = useState("signin");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showSbSetup, setShowSbSetup] = useState(false);
  const [sbUrl, setSbUrl] = useState(supabaseConfig.url || "");
  const [sbKey, setSbKey] = useState(supabaseConfig.anonKey || "");
  const [sbMsg, setSbMsg] = useState(null);

  const handleSaveSupabase = (e) => {
    e.preventDefault();
    if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(sbUrl.trim())) {
      setSbMsg({ type: "error", text: "Enter a valid URL like https://your-project.supabase.co" });
      return;
    }
    if (sbKey.trim().length < 20) {
      setSbMsg({ type: "error", text: "Enter your Supabase anon public key." });
      return;
    }
    reconfigureSupabase(sbUrl.trim(), sbKey.trim());
    setSbMsg({ type: "success", text: "Supabase connected! You can now sign up or sign in." });
    setShowSbSetup(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (mode === "signin") await signInWithEmail(email.trim(), password);
    else if (mode === "signup") await signUpWithEmail(email.trim(), password, fullName.trim());
    else await signInWithMagicLink(email.trim());
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] grid grid-cols-1 lg:grid-cols-12">
      {/* Left Creative Visual Panel */}
      <aside className="hidden lg:flex lg:col-span-6 relative overflow-hidden bg-[#060911] text-white p-10 xl:p-14 flex-col justify-between">
        {/* Atmospheric glows */}
        <div className="absolute -top-32 -left-20 w-[520px] h-[520px] rounded-full bg-[#2cbb5d]/22 blur-[130px] pointer-events-none" />
        <div className="absolute bottom-[-120px] right-[-80px] w-[520px] h-[520px] rounded-full bg-indigo-500/25 blur-[130px] pointer-events-none" />
        <div className="absolute inset-0 pro-grid-pattern opacity-60 pointer-events-none" />

        {/* Orbital sculptural rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-white/[0.08] pointer-events-none"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full border border-dashed border-[#39d353]/25 pointer-events-none"
        />

        <div className="relative z-10 flex items-center justify-between">
          <button type="button" onClick={() => navigateTo("landing")} className="cursor-pointer">
            <BrandLogo size={32} />
          </button>
          <span className="text-[11px] font-mono-num text-[#39d353] bg-[#2cbb5d]/15 border border-[#2cbb5d]/30 px-3 py-1 rounded-full">
            ● Secure Workspace
          </span>
        </div>

        <div className="relative z-10 max-w-md space-y-6 my-auto py-8">
          <h1 className="text-4xl xl:text-5xl font-extrabold tracking-tight leading-[1.08]">
            One login.{" "}
            <span className="bg-gradient-to-r from-[#39d353] via-[#7ee787] to-[#2cbb5d] bg-clip-text text-transparent">
              Every platform.
            </span>
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Sign in once to unlock your unified streak calendar, real-time growth trajectories, and personalized AI study roadmap.
          </p>

          <div className="space-y-3 pt-2">
            {[
              { icon: TrendingUp, text: "Auto-sync LeetCode, Codeforces, CodeChef, GFG & GitHub" },
              { icon: Sparkles, text: "Real weak-topic detection & 3-week roadmap" },
              { icon: Database, text: "Saved securely in your own Supabase Postgres database" }
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-xs sm:text-sm text-slate-200">
                <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#39d353]" />
                </div>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2.5">
          {["leetcode", "codeforces", "codechef", "gfg", "github"].map((plat) => (
            <div
              key={plat}
              className="w-9 h-9 rounded-xl bg-white/[0.08] border border-white/10 flex items-center justify-center"
            >
              <PlatformIcon platform={plat} size={18} />
            </div>
          ))}
        </div>
      </aside>

      {/* Right Sign-In Form Panel */}
      <main className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-10 xl:p-14">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigateTo("landing")}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="w-9 h-9 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] flex items-center justify-center"
          >
            {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md mx-auto py-8 space-y-5"
        >
          <div className="lg:hidden mb-2">
            <BrandLogo size={30} />
          </div>

          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">
              {mode === "signup"
                ? "Create your account"
                : mode === "magic"
                ? "Magic link sign in"
                : "Sign in"}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] mt-1">
              {mode === "signup"
                ? "Start tracking all 5 platforms in one place."
                : "Continue to your Coding Coach workspace."}
            </p>
          </div>

          {!supabaseConfig.configured && (
            <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-3.5 text-xs space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                  <div>
                    <p className="font-semibold text-[var(--text-primary)]">
                      Connect your Supabase project to activate login
                    </p>
                    <p className="text-[var(--text-secondary)] mt-0.5">
                      Run <code className="font-mono-num">supabase/schema.sql</code> in your Supabase SQL Editor, then paste your URL &amp; Anon Key below.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSbSetup((s) => !s)}
                  className="text-[11px] font-bold text-[#1a7f37] dark:text-[#39d353] hover:underline shrink-0 cursor-pointer"
                >
                  {showSbSetup ? "Hide" : "Connect"}
                </button>
              </div>

              {showSbSetup && (
                <form onSubmit={handleSaveSupabase} className="space-y-2 pt-1 border-t border-amber-500/20">
                  <input
                    type="url"
                    required
                    value={sbUrl}
                    onChange={(e) => setSbUrl(e.target.value)}
                    placeholder="https://your-project-ref.supabase.co"
                    className="pro-input px-3 py-2 text-xs"
                  />
                  <input
                    type="password"
                    required
                    value={sbKey}
                    onChange={(e) => setSbKey(e.target.value)}
                    placeholder="Supabase anon public key (eyJhbGciOi...)"
                    className="pro-input px-3 py-2 text-xs"
                  />
                  <button
                    type="submit"
                    className="sd-tactile w-full py-2 rounded-full bg-[#2cbb5d] hover:bg-[#39d353] text-[#050a07] font-bold text-xs cursor-pointer"
                  >
                    Save &amp; Enable Supabase Auth
                  </button>
                </form>
              )}

              {sbMsg && (
                <p className={sbMsg.type === "error" ? "text-rose-500 font-medium" : "text-[#1a7f37] dark:text-[#39d353] font-medium"}>
                  {sbMsg.text}
                </p>
              )}
            </div>
          )}

          {authNotice && (
            <div
              className={`flex items-start gap-2.5 p-3.5 rounded-2xl text-xs border ${
                authNotice.type === "error"
                  ? "bg-rose-500/10 border-rose-500/30 text-rose-500"
                  : authNotice.type === "success"
                  ? "bg-[#2cbb5d]/10 border-[#2cbb5d]/30 text-[#1a7f37] dark:text-[#39d353]"
                  : "bg-sky-500/10 border-sky-500/30 text-sky-500"
              }`}
            >
              {authNotice.type === "error" ? (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              ) : authNotice.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <Info className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{authNotice.message}</span>
            </div>
          )}

          {/* Mode Tabs */}
          <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] text-xs font-medium">
            {[
              { id: "signin", label: "Sign In" },
              { id: "signup", label: "Sign Up" },
              { id: "magic", label: "Magic Link" }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setMode(t.id);
                  setAuthNotice(null);
                }}
                className={`py-2 rounded-full transition-all cursor-pointer ${
                  mode === t.id
                    ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm font-semibold"
                    : "text-[var(--text-muted)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === "signup" && (
              <div>
                <label className="text-xs font-semibold block mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Rounak Kumar"
                  className="pro-input px-4 py-3 text-sm"
                />
              </div>
            )}
            <div>
              <label className="text-xs font-semibold block mb-1.5">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="pro-input px-4 py-3 text-sm"
              />
            </div>
            {mode !== "magic" && (
              <div>
                <label className="text-xs font-semibold block mb-1.5">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pro-input px-4 py-3 text-sm"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="lc-btn-shimmer sd-tactile w-full py-3 rounded-full bg-gradient-to-r from-[#2cbb5d] to-[#26a641] hover:from-[#39d353] hover:to-[#2cbb5d] text-[#050a07] font-bold text-sm shadow-[0_8px_24px_-6px_rgba(44,187,93,0.55)] inline-flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
            >
              {mode === "magic" && <Mail className="w-4 h-4" />}
              <span>
                {authLoading
                  ? "Please wait..."
                  : mode === "signup"
                  ? "Create Account"
                  : mode === "magic"
                  ? "Send Magic Link"
                  : "Sign In"}
              </span>
              {mode !== "magic" && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <div className="relative flex items-center py-0.5">
            <div className="flex-grow border-t border-[var(--border-hairline)]" />
            <span className="px-3 text-[11px] uppercase tracking-wider text-[var(--text-muted)]">or</span>
            <div className="flex-grow border-t border-[var(--border-hairline)]" />
          </div>

          <button
            type="button"
            disabled={authLoading}
            onClick={signInWithGoogle}
            className="pro-btn-secondary w-full py-3 text-sm"
          >
            <svg width="17" height="17" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z" />
              <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
            </svg>
            <span>Continue with Google</span>
          </button>

          <button
            type="button"
            onClick={() => enterAsGuest("overview")}
            className="w-full py-2 text-xs font-semibold text-[#1a7f37] dark:text-[#39d353] hover:underline inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Preview workspace without signing in →</span>
          </button>
        </motion.div>

        <p className="text-center text-[11px] text-[var(--text-muted)]">
          By continuing, your profile stays inside your dedicated Coding Coach workspace.
        </p>
      </main>
    </div>
  );
}
