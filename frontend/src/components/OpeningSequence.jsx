import React, { useEffect, useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WarriorEmblemSvg } from "./BrandLogo.jsx";

export function OpeningSequence({ visible, onDone }) {
  const uid = useId();

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      onDone();
    }, 2400);

    const onKey = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        onDone();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [visible, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.08, filter: "blur(14px)" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          onClick={onDone}
          className="fixed inset-0 z-[100] bg-[#040508] flex flex-col items-center justify-center overflow-hidden cursor-pointer select-none"
        >
          {/* Explosive Plasma Core Flash */}
          <motion.div
            initial={{ scale: 0.15, opacity: 0 }}
            animate={{ scale: [0.15, 1.55, 1.1], opacity: [0, 0.95, 0.65] }}
            transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-[760px] h-[760px] rounded-full bg-gradient-to-tr from-violet-600/35 via-blue-500/25 to-emerald-400/25 blur-[130px] pointer-events-none"
          />

          {/* Twin Diagonal Warrior Blade Slashes */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1.4, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-[120vw] h-[2px] -rotate-35 bg-gradient-to-r from-transparent via-violet-300 to-transparent shadow-[0_0_28px_#a78bfa] pointer-events-none"
          />
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1.4, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-[120vw] h-[2px] rotate-35 bg-gradient-to-r from-transparent via-emerald-300 to-transparent shadow-[0_0_28px_#34d399] pointer-events-none"
          />

          {/* Subtle Grid Ignition */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ duration: 0.9 }}
            className="absolute inset-0 rc-grid-bg pointer-events-none"
          />

          {/* Triple Expanding Shockwave Rings */}
          <motion.div
            initial={{ scale: 0.15, opacity: 0.95 }}
            animate={{ scale: 3.4, opacity: 0 }}
            transition={{ duration: 1.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-48 h-48 rounded-full border-2 border-violet-400/75 pointer-events-none"
          />
          <motion.div
            initial={{ scale: 0.15, opacity: 0.85 }}
            animate={{ scale: 2.8, opacity: 0 }}
            transition={{ duration: 1.35, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-48 h-48 rounded-full border border-emerald-400/70 pointer-events-none"
          />
          <motion.div
            initial={{ scale: 0.15, opacity: 0.7 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 1.2, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="absolute w-48 h-48 rounded-full border border-blue-400/60 pointer-events-none"
          />

          {/* Centerpiece Warrior Crest Forge */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotate: -18 }}
            animate={{ scale: [0.5, 1.08, 1], opacity: 1, rotate: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="relative w-52 h-52 flex items-center justify-center">
              {/* Outer spinning tactical war-ring */}
              <motion.svg
                viewBox="0 0 220 220"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.85 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="absolute inset-0 w-full h-full animate-spin-reverse"
              >
                <circle
                  cx="110"
                  cy="110"
                  r="98"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.2"
                  strokeDasharray="16 8 4 8"
                />
                <circle cx="110" cy="12" r="3.5" fill="#34D399" />
                <circle cx="110" cy="208" r="3" fill="#A78BFA" />
              </motion.svg>

              {/* Inner orbital ring */}
              <motion.svg
                viewBox="0 0 220 220"
                initial={{ scale: 1.35, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.9 }}
                transition={{ duration: 0.7, delay: 0.38 }}
                className="absolute inset-4 w-[calc(100%-32px)] h-[calc(100%-32px)] animate-spin-slow"
              >
                <circle
                  cx="110"
                  cy="110"
                  r="94"
                  fill="none"
                  stroke="rgba(139,92,246,0.45)"
                  strokeWidth="1.5"
                  strokeDasharray="70 28 20 28"
                />
              </motion.svg>

              {/* Armored Prism Crest */}
              <div className="relative w-32 h-32 rounded-2xl p-[2px] overflow-hidden shadow-[0_0_90px_rgba(139,92,246,0.55)]">
                <div
                  className="absolute inset-[-100%] animate-spin-slow"
                  style={{
                    background:
                      "conic-gradient(from 0deg, #8b5cf6, #3b82f6, #34d399, rgba(255,255,255,0.3), #8b5cf6)"
                  }}
                />
                <div className="relative w-full h-full rounded-[14px] bg-gradient-to-b from-[#141827] to-[#080a10] flex items-center justify-center overflow-hidden">
                  <motion.div
                    initial={{ x: "-150%" }}
                    animate={{ x: "180%" }}
                    transition={{ duration: 0.8, delay: 0.85, ease: "easeInOut" }}
                    className="absolute inset-y-0 w-14 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                  />
                  <WarriorEmblemSvg
                    size={84}
                    gradId={`openWarG-${uid}`}
                    fillId={`openWarF-${uid}`}
                    animateDraw={true}
                  />
                </div>
              </div>
            </div>

            {/* Bold Title Slam */}
            <motion.div
              initial={{ opacity: 0, y: 16, letterSpacing: "0.42em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.14em" }}
              transition={{ duration: 0.65, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 text-2xl sm:text-3xl font-extrabold uppercase text-white"
            >
              Coding{" "}
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Coach
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 1.0 }}
              className="mt-2.5 flex items-center gap-2 text-[11px] font-mono-num tracking-wider text-zinc-400"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>FORGING COMMAND WORKSPACE</span>
            </motion.div>

            {/* Energy Surge Bar */}
            <div className="mt-4 w-56 h-[2.5px] rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 1.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full bg-gradient-to-r from-violet-500 via-blue-400 to-emerald-400 shadow-[0_0_12px_#34d399]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
