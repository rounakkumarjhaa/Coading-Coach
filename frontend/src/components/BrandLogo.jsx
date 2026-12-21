import React, { useId, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function WarriorEmblemSvg({ size = 56, gradId, fillId, animateDraw = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className="relative z-10 drop-shadow-[0_0_18px_rgba(139,92,246,0.65)]"
      aria-hidden="true"
    >
      {/* Outer Angular Warrior Shield */}
      <motion.path
        d="M32 4L54 13.5V31.5C54 45.2 44.6 55.8 32 60C19.4 55.8 10 45.2 10 31.5V13.5L32 4Z"
        fill={`url(#${fillId})`}
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
        strokeLinejoin="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0.4 } : false}
        animate={animateDraw ? { pathLength: 1, opacity: 1 } : false}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Inner Armor Facet */}
      <motion.path
        d="M32 10L48 17.2V31.2C48 41.8 41.2 49.9 32 53.6C22.8 49.9 16 41.8 16 31.2V17.2L32 10Z"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.1"
        strokeLinejoin="round"
        initial={animateDraw ? { opacity: 0 } : false}
        animate={animateDraw ? { opacity: 1 } : false}
        transition={{ duration: 0.5, delay: 0.35 }}
      />

      {/* Spartan Helm / Crown Cheek Blades */}
      <motion.path
        d="M20 22L28.5 31.5L20 41M44 22L35.5 31.5L44 41"
        stroke="#F8FAFC"
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={animateDraw ? { pathLength: 1, opacity: 1 } : false}
        transition={{ duration: 0.55, delay: 0.35, ease: "easeOut" }}
      />

      {/* Central Trident / Code Spear */}
      <motion.path
        d="M32 14V49M26.5 19.5L32 13L37.5 19.5"
        stroke={`url(#${gradId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animateDraw ? { pathLength: 0, opacity: 0 } : false}
        animate={animateDraw ? { pathLength: 1, opacity: 1 } : false}
        transition={{ duration: 0.55, delay: 0.5, ease: "easeOut" }}
      />

      {/* Crossbar Fang */}
      <motion.path
        d="M27.5 42.5H36.5"
        stroke="#34D399"
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={animateDraw ? { scaleX: 0, opacity: 0 } : false}
        animate={animateDraw ? { scaleX: 1, opacity: 1 } : false}
        transition={{ duration: 0.3, delay: 0.7 }}
      />

      <defs>
        <linearGradient id={gradId} x1="10" y1="4" x2="54" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C4B5FD" />
          <stop offset="0.48" stopColor="#60A5FA" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
        <radialGradient
          id={fillId}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(32 30) rotate(90) scale(28)"
        >
          <stop stopColor="#8B5CF6" stopOpacity="0.42" />
          <stop offset="0.6" stopColor="#1E1B4B" stopOpacity="0.35" />
          <stop offset="1" stopColor="#07080D" stopOpacity="0.85" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function BrandLogo({ size = 28, showText = true, subtitle = null }) {
  const uid = useId();
  const gradId = `ccWarGrad-${uid}`;
  const fillId = `ccWarFill-${uid}`;

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      className="group inline-flex items-center gap-2.5 select-none"
    >
      <div
        className="relative flex items-center justify-center rounded-lg p-[1.5px] overflow-hidden shadow-[0_0_24px_rgba(139,92,246,0.34)]"
        style={{ width: size, height: size }}
      >
        <div
          className="absolute inset-[-120%] animate-spin-slow opacity-80 group-hover:opacity-100 transition-opacity"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, #8b5cf6 70deg, #3b82f6 145deg, #34d399 220deg, transparent 295deg)"
          }}
        />
        <div className="relative w-full h-full rounded-[7px] bg-[#0b0d14] flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
          <WarriorEmblemSvg size={Math.round(size * 0.72)} gradId={gradId} fillId={fillId} />
        </div>
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-white">
            Coding{" "}
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Coach
            </span>
          </span>
          {subtitle && <span className="text-[10px] font-medium text-zinc-500 mt-0.5">{subtitle}</span>}
        </div>
      )}
    </motion.div>
  );
}

export function HeroLogoCore() {
  const uid = useId();
  const [pulseKey, setPulseKey] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-95, 95], [22, -22]), { stiffness: 210, damping: 18 });
  const rotateY = useSpring(useTransform(mouseX, [-95, 95], [-22, 22]), { stiffness: 210, damping: 18 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="relative flex flex-col items-center justify-center mb-6 select-none">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setPulseKey((k) => k + 1)}
        className="relative w-52 h-52 sm:w-56 sm:h-56 flex items-center justify-center cursor-pointer"
        style={{ perspective: 1000 }}
      >
        {/* Intense multi-layer reactor aura */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600/30 via-blue-500/20 to-emerald-400/25 blur-3xl pointer-events-none" />
        <motion.div
          animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.45, 0.8, 0.45] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-8 rounded-full bg-violet-500/20 blur-2xl pointer-events-none"
        />

        {/* Click shockwave rings */}
        <motion.div
          key={`p1-${pulseKey}`}
          initial={{ scale: 0.7, opacity: 0.85 }}
          animate={{ scale: 1.75, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute w-32 h-32 rounded-full border-2 border-emerald-400/70 pointer-events-none"
        />
        <motion.div
          key={`p2-${pulseKey}`}
          initial={{ scale: 0.65, opacity: 0.7 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: "easeOut" }}
          className="absolute w-32 h-32 rounded-full border border-violet-400/80 pointer-events-none"
        />

        {/* Outer Segmented Tactical Ring */}
        <svg viewBox="0 0 220 220" className="absolute inset-0 w-full h-full animate-spin-reverse pointer-events-none opacity-80">
          <circle
            cx="110"
            cy="110"
            r="102"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
            strokeDasharray="14 8 4 8"
          />
          <circle cx="110" cy="8" r="3" fill="#34D399" />
          <circle cx="110" cy="212" r="2.5" fill="#60A5FA" />
          <circle cx="8" cy="110" r="2.5" fill="#A78BFA" />
        </svg>

        {/* Middle Orbital Energy Ring */}
        <svg viewBox="0 0 220 220" className="absolute inset-3 w-[calc(100%-24px)] h-[calc(100%-24px)] animate-spin-slow pointer-events-none">
          <circle
            cx="110"
            cy="110"
            r="96"
            fill="none"
            stroke="url(#ringOrbGrad)"
            strokeWidth="1.4"
            strokeDasharray="65 30 18 30"
          />
          <circle cx="206" cy="110" r="3.5" fill="#A78BFA" />
          <defs>
            <linearGradient id="ringOrbGrad" x1="0" y1="0" x2="220" y2="220" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" stopOpacity="0.8" />
              <stop offset="0.5" stopColor="#3B82F6" stopOpacity="0.5" />
              <stop offset="1" stopColor="#34D399" stopOpacity="0.85" />
            </linearGradient>
          </defs>
        </svg>

        {/* 3D Tilting Central Warrior Crest Badge */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          whileHover={{ scale: 1.09 }}
          whileTap={{ scale: 0.94 }}
          className="relative w-28 h-28 rounded-2xl p-[2px] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.9),0_0_50px_rgba(139,92,246,0.4)]"
        >
          <div
            className="absolute inset-[-100%] animate-spin-slow"
            style={{
              background:
                "conic-gradient(from 45deg, #8b5cf6, #3b82f6, #34d399, rgba(255,255,255,0.22), #8b5cf6)"
            }}
          />

          <div className="relative w-full h-full rounded-[14px] bg-gradient-to-b from-[#131624] to-[#08090e] flex items-center justify-center overflow-hidden shadow-[inset_0_1px_1px_rgba(255,255,255,0.25)]">
            {/* Diagonal metallic slash sheen */}
            <motion.div
              animate={{ x: ["-150%", "180%"] }}
              transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
              className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 pointer-events-none"
            />
            <WarriorEmblemSvg size={72} gradId={`heroWarG-${uid}`} fillId={`heroWarF-${uid}`} animateDraw={true} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
