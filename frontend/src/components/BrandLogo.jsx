import React from "react";

export function BrandLogo({ size = 30, showText = true, subtitle = null }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className="relative rounded-xl bg-gradient-to-br from-indigo-500 via-sky-500 to-emerald-400 p-[1.5px] shadow-[0_6px_20px_-4px_rgba(99,102,241,0.55)]"
        style={{ width: size, height: size }}
      >
        <div className="w-full h-full rounded-[10px] bg-[#0b0e17] flex items-center justify-center">
          <svg
            width={Math.round(size * 0.56)}
            height={Math.round(size * 0.56)}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 7L3 12L7 17M17 7L21 12L17 17"
              stroke="#FFFFFF"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M14 5L10 19"
              stroke="url(#ccMarkGrad)"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="ccMarkGrad" x1="10" y1="5" x2="14" y2="19" gradientUnits="userSpaceOnUse">
                <stop stopColor="#818CF8" />
                <stop offset="1" stopColor="#34D399" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-bold tracking-tight text-[var(--text-primary)]">
            Coding<span className="pro-gradient-text">Coach</span>
          </span>
          {subtitle && (
            <span className="text-[10px] font-medium text-[var(--text-muted)] mt-0.5">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
