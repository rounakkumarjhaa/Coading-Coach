import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight, AlertCircle, Info, Sparkles } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo } from "./BrandLogo.jsx";

export function AuthModal() {
  const { authModalOpen, setAuthModalOpen, signInWithGoogle, enterAsGuest, authNotice, authLoading, currentUser, navigateTo } = useApp();

  return (
    <AnimatePresence>
      {authModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setAuthModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-xl border border-white/12 bg-[#0e1015] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
          >
            <div className="flex items-start justify-between mb-5">
              <BrandLogo size={32} showText={true} subtitle="Developer Analytics Workspace" />
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {currentUser ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                  <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full object-cover border border-white/10" />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{currentUser.name}</p>
                    <p className="text-xs text-zinc-400 truncate">{currentUser.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalOpen(false);
                    navigateTo("dashboard", "overview");
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white text-black text-sm font-semibold hover:bg-zinc-200 transition-colors"
                >
                  <span>Open Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white tracking-tight">Sign in to Coding Coach</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Sync your platform handles, track coding velocity, and unlock data-driven AI coaching.
                  </p>
                </div>

                {authNotice && (
                  <div
                    className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs ${
                      authNotice.type === "error"
                        ? "bg-rose-500/10 border-rose-500/30 text-rose-200"
                        : "bg-blue-500/10 border-blue-500/30 text-blue-200"
                    }`}
                  >
                    {authNotice.type === "error" ? (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    ) : (
                      <Info className="w-4 h-4 shrink-0 mt-0.5 text-blue-400" />
                    )}
                    <span>{authNotice.message}</span>
                  </div>
                )}

                <button
                  type="button"
                  disabled={authLoading}
                  onClick={signInWithGoogle}
                  className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-lg bg-white text-black text-sm font-semibold hover:bg-zinc-200 disabled:opacity-60 transition-colors"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z" />
                    <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.04 0 12s.45 3.82 1.25 5.42l4.03-3.15z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
                  </svg>
                  <span>{authLoading ? "Connecting to Google..." : "Continue with Google"}</span>
                </button>

                <div className="relative flex items-center py-1">
                  <div className="flex-grow border-t border-white/[0.08]" />
                  <span className="px-3 text-[11px] uppercase tracking-wider text-zinc-500">or</span>
                  <div className="flex-grow border-t border-white/[0.08]" />
                </div>

                <button
                  type="button"
                  onClick={() => enterAsGuest("overview")}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-white/12 bg-white/[0.03] hover:bg-white/[0.07] text-sm font-medium text-zinc-200 transition-colors"
                >
                  <Sparkles className="w-4 h-4 text-violet-400" />
                  <span>Explore Workspace without Sign-In</span>
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
