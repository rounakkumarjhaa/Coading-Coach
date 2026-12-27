import React from "react";

export function PlatformIcon({ platform, size = 20, className = "" }) {
  if (platform === "gfg") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-label="GeeksforGeeks"
      >
        <path
          d="M10.8 14.5C9.6 15.9 7.8 16.5 6 16.1C3.9 15.6 2.5 13.7 2.5 11.6C2.5 9.1 4.5 7.2 7 7.2C8.7 7.2 10.1 8 10.9 9.4H7.2V11.6H12V12C12 13 11.5 13.8 10.8 14.5Z"
          fill="#34D399"
        />
        <path
          d="M13.2 14.5C14.4 15.9 16.2 16.5 18 16.1C20.1 15.6 21.5 13.7 21.5 11.6C21.5 9.1 19.5 7.2 17 7.2C15.3 7.2 13.9 8 13.1 9.4H16.8V11.6H12V12C12 13 12.5 13.8 13.2 14.5Z"
          fill="#10B981"
        />
      </svg>
    );
  }

  const iconMap = {
    leetcode: "/assets/icons/leetcode.png",
    codeforces: "/assets/icons/codeforces.png",
    codechef: "/assets/icons/codechef.png",
    github: "/assets/icons/github.png"
  };

  const src = iconMap[platform];
  if (!src) return null;

  const needsLightInvert = platform === "github" || platform === "codechef";

  return (
    <img
      src={src}
      alt={platform}
      width={size}
      height={size}
      className={`object-contain ${needsLightInvert ? "invert dark:invert-0 opacity-90" : ""} ${className}`}
    />
  );
}
