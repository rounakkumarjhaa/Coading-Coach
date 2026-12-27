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
  const {
    activeTab,
    setActiveTab,
    navigateTo,
    currentUser,
    signOut,
    setCommandPaletteOpen,
    handles
  } = useApp();
  const connectedCount = Object.values(handles).filter(Boolean).length;

  const content = (
    <div className="flex flex-col h-full bg-[#fbfbfd] border-r border-black/[0.06] w-64 select-none">
      <div className="flex items-center justify-between px-5 h-14 border-b border-black/[0.05]">
        <button
          type="button"
          onClick={() => navigateTo("landing")}
          className="text-left focus:outline-none hover:opacity-80 transition-opacity"
          title="Back to Home"
        >
          <BrandLogo size={26} />
        </button>
        {mobileOpen && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-full text-[#6e6e73] hover:text-[#1d1d1f] hover:bg-black/[0.05]"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="px-3.5 pt-4 pb-2">
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          className="w-full flex items-center justify-between px-3.5 py-2 rounded-full bg-[#f5f5f7] hover:bg-[#ebebef] text-xs text-[#6e6e73] transition-colors"
        >
          <span className="flex items-center gap-2">
            <Command className="w-3.5 h-3.5 text-[#86868b]" />
            <span>Quick Search</span>
          </span>
          <span className="rc-kbd text-[10px]">⌘K</span>
        </button>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
        <div className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#86868b]">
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
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl text-[13px] font-medium transition-all ${
                active
                  ? "bg-[#1d1d1f] text-white shadow-sm"
                  : "text-[#6e6e73] hover:text-[#1d1d1f] hover:bg-[#f0f0f3]"
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Icon className={`w-4 h-4 shrink-0 ${active ? "text-white" : "text-[#86868b]"}`} />
                <span className="truncate">{item.label}</span>
              </span>
              <span className="flex items-center gap-1.5">
                {item.id === "platforms" && connectedCount > 0 && (
                  <span
                    className={`text-[10px] font-mono-num px-1.5 py-0.5 rounded-full ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-[#0071e3]/10 text-[#0071e3]"
                    }`}
                  >
                    {connectedCount}/5
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="p-3.5 border-t border-black/[0.06]">
        <div className="flex items-center justify-between gap-2 p-2.5 rounded-2xl bg-[#f5f5f7]">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={currentUser?.avatar || "https://api.dicebear.com/7.x/initials/svg?seed=CC&backgroundColor=0071e3"}
              alt={currentUser?.name || "User"}
              className="w-8 h-8 rounded-full object-cover border border-black/10 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[#1d1d1f] truncate">
                {currentUser?.name || "Developer"}
              </div>
              <div className="text-[10px] text-[#6e6e73] truncate">
                {currentUser?.provider && currentUser.provider !== "guest"
                  ? "Supabase Synced"
                  : "Local Guest"}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={signOut}
            title="Sign out"
            className="p-1.5 rounded-full text-[#6e6e73] hover:text-[#1d1d1f] hover:bg-black/[0.06] transition-colors shrink-0"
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
          <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={onCloseMobile} />
          <div className="relative z-10 h-full shadow-2xl">{content}</div>
        </div>
      )}
    </>
  );
}
