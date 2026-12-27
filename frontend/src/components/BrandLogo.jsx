import React from "react";
import { Terminal } from "lucide-react";

export function BrandLogo({ size = 28, showText = true, subtitle = null }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className="rounded-xl bg-[#1d1d1f] text-white flex items-center justify-center shadow-sm"
        style={{ width: size, height: size }}
      >
        <Terminal style={{ width: Math.round(size * 0.56), height: Math.round(size * 0.56) }} />
      </div>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-[#1d1d1f]">
            Coding <span className="text-[#6e6e73] font-medium">Coach</span>
          </span>
          {subtitle && (
            <span className="text-[10px] font-medium text-[#86868b] mt-0.5">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
