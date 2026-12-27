import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Info,
  Mail,
  Settings2,
  Sparkles
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo } from "./BrandLogo.jsx";

export function AuthModal() {
  const {
    authModalOpen,
    setAuthModalOpen,
    signInWithEmail,
    signUpWithEmail,
    signInWithMagicLink,
    signInWithGoogle,
    enterAsGuest,
    supabaseConfig,
    authNotice,
    setAuthNotice,
    authLoading,
    currentUser,
    navigateTo
  } = useApp();

  const [mode, setMode] = useState("signin"); // signin | signup | magic
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (mode === "signin") {
      await signInWithEmail(email.trim(), password);
    } else if (mode === "signup") {
      await signUpWithEmail(email.trim(), password, fullName.trim());
    } else {
      await signInWithMagicLink(email.trim());
    }
  };

  const openSupabaseSettings = () => {
    setAuthModalOpen(false);
    enterAsGuest("settings");
  };

  return (
    <AnimatePresence>
      {authModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/35 backdrop-blur-md"
          onClick={() => setAuthModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[28px] bg-white p-7 shadow-[0_30px_90px_rgba(0,0,0,0.2)] border border-black/[0.06]"
          >
            <div className="flex items-start justify-between mb-6">
              <BrandLogo size={34} showText={true} subtitle="Supabase Auth Workspace" />
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {currentUser && currentUser.provider !== "guest" ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#f5f5f7]">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-11 h-11 rounded-full object-cover border border-black/10"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1d1d1f] truncate">
                      {currentUser.name}
                    </p>
                    <p className="text-xs text-[#6e6e73] truncate">{currentUser.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalOpen(false);
                    navigateTo("dashboard", "overview");
                  }}
                  className="apple-btn-primary w-full py-3 text-sm"
                >
                  <span>Open Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-[#1d1d1f]">
                    {mode === "signup"
                      ? "Create your account."
                      : mode === "magic"
                      ? "Magic link sign in."
                      : "Sign in to Coding Coach."}
                  </h3>
                  <p className="text-[13px] text-[#6e6e73] mt-1">
                    Stay right inside Coding Coach and sync your coding data to your own Supabase database.
                  </p>
                </div>

                {!supabaseConfig.configured && (
                  <div className="rounded-2xl bg-[#f9e076]/45 border border-[#e6c84f]/50 p-3.5 text-xs text-[#1d1d1f] space-y-2">
                    <div className="flex items-start gap-2">
                      <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#7a5b00]" />
                      <div>
                        <p className="font-semibold">Connect your dedicated Supabase project</p>
                        <p className="text-[#4a4220] mt-0.5">
                          We removed the old redirect to your other project. Add your Coding Coach Supabase URL &amp; Anon Key in Settings (or `.env`) to enable sign-in and database storage.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={openSupabaseSettings}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#0071e3] hover:underline"
                    >
                      <Settings2 className="w-3.5 h-3.5" />
                      <span>Open Supabase Setup in Settings →</span>
                    </button>
                  </div>
                )}

                {authNotice && (
                  <div
                    className={`flex items-start gap-2.5 p-3.5 rounded-2xl text-xs border ${
                      authNotice.type === "error"
                        ? "bg-rose-50 border-rose-200 text-rose-800"
                        : authNotice.type === "success"
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                        : "bg-blue-50 border-blue-200 text-blue-800"
                    }`}
                  >
                    {authNotice.type === "error" ? (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-500" />
                    ) : authNotice.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
                    ) : (
                      <Info className="w-4 h-4 shrink-0 mt-0.5 text-blue-500" />
                    )}
                    <span>{authNotice.message}</span>
                  </div>
                )}

                {/* Mode switcher */}
                <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-[#f5f5f7] text-xs font-medium">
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
                      className={`py-1.5 rounded-full transition-all ${
                        mode === t.id
                          ? "bg-white text-[#1d1d1f] shadow-sm font-semibold"
                          : "text-[#6e6e73] hover:text-[#1d1d1f]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Email form */}
                <form onSubmit={handleSubmit} className="space-y-3">
                  {mode === "signup" && (
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f5f5f7] border border-transparent focus:border-[#0071e3] focus:bg-white text-sm text-[#1d1d1f] placeholder-[#86868b] focus:outline-none transition"
                    />
                  )}
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#f5f5f7] border border-transparent focus:border-[#0071e3] focus:bg-white text-sm text-[#1d1d1f] placeholder-[#86868b] focus:outline-none transition"
                  />
                  {mode !== "magic" && (
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password (min. 6 characters)"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#f5f5f7] border border-transparent focus:border-[#0071e3] focus:bg-white text-sm text-[#1d1d1f] placeholder-[#86868b] focus:outline-none transition"
                    />
                  )}
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="apple-btn-primary w-full py-2.5 text-sm"
                  >
                    {mode === "magic" ? <Mail className="w-4 h-4" /> : null}
                    <span>
                      {authLoading
                        ? "Please wait..."
                        : mode === "signup"
                        ? "Create Account"
                        : mode === "magic"
                        ? "Send Magic Link"
                        : "Sign In"}
                    </span>
                  </button>
                </form>

                <div className="relative flex items-center py-0.5">
                  <div className="flex-grow border-t border-black/[0.08]" />
                  <span className="px-3 text-[11px] uppercase tracking-wider text-[#86868b]">
                    or
                  </span>
                  <div className="flex-grow border-t border-black/[0.08]" />
                </div>

                <button
                  type="button"
                  disabled={authLoading}
                  onClick={signInWithGoogle}
                  className="apple-btn-secondary w-full py-2.5 text-sm"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24">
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
                  className="w-full py-2 text-xs font-medium text-[#6e6e73] hover:text-[#1d1d1f] inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#0071e3]" />
                  <span>Explore Workspace as Local Guest</span>
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
