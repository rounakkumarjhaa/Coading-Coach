import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  Link2,
  BarChart3,
  Activity,
  Sparkles,
  Trophy,
  Settings,
  RefreshCw,
  Share2,
  Search,
  Home,
  ArrowRight,
  Zap
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";

export function CommandPalette() {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    navigateTo,
    setActiveTab,
    syncAllPlatforms,
    loadSampleProfile,
    setShareModalOpen,
    route
  } = useApp();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const items = useMemo(
    () => [
      { id: "nav-overview", group: "Workspace", label: "Go to Overview", shortcut: "1", icon: LayoutDashboard, action: () => navigateTo("dashboard", "overview") },
      { id: "nav-platforms", group: "Workspace", label: "Go to Connected Platforms", shortcut: "2", icon: Link2, action: () => navigateTo("dashboard", "platforms") },
      { id: "nav-analytics", group: "Workspace", label: "Go to Analytics", shortcut: "3", icon: BarChart3, action: () => navigateTo("dashboard", "analytics") },
      { id: "nav-activity", group: "Workspace", label: "Go to Coding Activity", shortcut: "4", icon: Activity, action: () => navigateTo("dashboard", "activity") },
      { id: "nav-coach", group: "Workspace", label: "Open AI Coach", shortcut: "5", icon: Sparkles, action: () => navigateTo("dashboard", "coach") },
      { id: "nav-leaderboard", group: "Workspace", label: "Open Leaderboard", shortcut: "6", icon: Trophy, action: () => navigateTo("dashboard", "leaderboard") },
      { id: "nav-settings", group: "Workspace", label: "Open Settings", shortcut: "7", icon: Settings, action: () => navigateTo("dashboard", "settings") },
      { id: "act-sync", group: "Actions", label: "Sync All Connected Platforms", shortcut: "S", icon: RefreshCw, action: () => { if (route !== "dashboard") navigateTo("dashboard", "overview"); syncAllPlatforms(); } },
      { id: "act-sample", group: "Actions", label: "Load Sample Developer Handles", shortcut: "", icon: Zap, action: () => { navigateTo("dashboard", "overview"); loadSampleProfile(); } },
      { id: "act-share", group: "Actions", label: "Share Developer Card", shortcut: "", icon: Share2, action: () => { navigateTo("dashboard", "overview"); setShareModalOpen(true); } },
      { id: "act-home", group: "Navigation", label: "Back to Landing Page", shortcut: "", icon: Home, action: () => navigateTo("landing") }
    ],
    [navigateTo, route, syncAllPlatforms, loadSampleProfile, setShareModalOpen, setActiveTab]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, commandPaletteOpen]);

  useEffect(() => {
    if (!commandPaletteOpen) {
      setQuery("");
      return;
    }
    const onKey = (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
        setCommandPaletteOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commandPaletteOpen, filtered, selectedIndex, setCommandPaletteOpen]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setCommandPaletteOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-xl border border-white/12 bg-[#0e1015]/95 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_0_1px_rgba(139,92,246,0.12)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or jump to workspace view..."
                className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
              />
              <span className="rc-kbd">ESC</span>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-zinc-500">No matching commands found.</div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.action();
                        setCommandPaletteOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-sm transition-colors ${
                        active ? "bg-white/[0.08] text-white" : "text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${active ? "text-violet-400" : "text-zinc-500"}`} />
                        <span>{item.label}</span>
                        <span className="text-[11px] text-zinc-600">{item.group}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.shortcut && <span className="rc-kbd">{item.shortcut}</span>}
                        {active && <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2 border-t border-white/[0.06] bg-white/[0.015] text-[11px] text-zinc-500">
              <span>Navigate with ↑ ↓ and Enter</span>
              <span className="flex items-center gap-1.5">
                <span className="rc-kbd">⌘</span>
                <span className="rc-kbd">K</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
