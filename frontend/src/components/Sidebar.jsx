import React from "react";
import {
  LayoutDashboard,
  Link2,
  BarChart3,
  Activity,
  Sparkles,
  Trophy,
  Settings,
  Command,
  LogOut,
  X
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo } from "./BrandLogo.jsx";

export const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard, shortcut: "1" },
  { id: "platforms", label: "Connected Platforms", icon: Link2, shortcut: "2" },
  { id: "analytics", label: "Analytics", icon: BarChart3, shortcut: "3" },
  { id: "activity", label: "Coding Activity", icon: Activity, shortcut: "4" },
  { id: "coach", label: "AI Coach", icon: Sparkles, shortcut: "5" },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy, shortcut: "6" },
  { id: "settings", label: "Settings", icon: Settings, shortcut: "7" }
];

export function Sidebar({ mobileOpen, onCloseMobile }) {
  const { activeTab, setActiveTab, navigateTo, currentUser, signOut, setCommandPaletteOpen, handles } = useApp();
  const connectedCount = Object.values(handles).filter(Boolean).length;

  const content = (
    <div className="flex flex-col h-full bg-[#0b0c10] border-r border-white/[0.08] w-64 select-none">
      <div className="flex items-center justify-between px-4 h-14 border-b border-white/[0.06]">
        <button
          type="button"
          onClick={() => navigateTo("landing")}
          className="text-left focus:outline-none hover:opacity-90 transition-opacity"
          title="Back to Landing Page"
        >
          <BrandLogo size={26} />
        </button>
        {mobileOpen && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06]"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="px-3 pt-3 pb-2">
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-white/[0.08] bg-white/[0.025] hover:bg-white/[0.05] text-xs text-zinc-400 transition-colors"
        >
          <span className="flex items-center gap-2">
            <Command className="w-3.5 h-3.5 text-zinc-500" />
            <span>Quick Command</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="rc-kbd">⌘</span>
            <span className="rc-kbd">K</span>
          </span>
        </button>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
        <div className="px-2.5 pb-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-600">
          Workspace
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                if (onCloseMobile) onCloseMobile();
              }}
              className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-[13px] font-medium transition-all ${
                active
                  ? "bg-white/[0.08] text-white border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04] border border-transparent"
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Icon className={`w-4 h-4 shrink-0 ${active ? "text-violet-400" : "text-zinc-500"}`} />
                <span className="truncate">{item.label}</span>
              </span>
              <span className="flex items-center gap-1.5">
                {item.id === "platforms" && connectedCount > 0 && (
                  <span className="text-[10px] font-mono-num px-1.5 py-0.5 rounded bg-violet-500/15 text-violet-300 border border-violet-500/25">
                    {connectedCount}/5
                  </span>
                )}
                <span className="hidden sm:inline-flex rc-kbd text-[10px] opacity-60">{item.shortcut}</span>
              </span>
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/[0.06]">
        <div className="flex items-center justify-between gap-2 p-2 rounded-lg bg-white/[0.025] border border-white/[0.06]">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={currentUser?.avatar || "https://api.dicebear.com/7.x/bottts/svg?seed=codingcoach"}
              alt={currentUser?.name || "User"}
              className="w-7 h-7 rounded-full object-cover border border-white/10 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs font-medium text-white truncate">{currentUser?.name || "Developer"}</div>
              <div className="text-[10px] text-zinc-500 truncate">
                {currentUser?.provider === "google" ? "Google Synced" : "Local Session"}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={signOut}
            title="Sign out"
            className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/[0.06] transition-colors shrink-0"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0 h-screen sticky top-0">{content}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-xs" onClick={onCloseMobile} />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
}
