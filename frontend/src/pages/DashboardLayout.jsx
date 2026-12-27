import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  RefreshCw,
  Share2,
  Sun,
  Moon,
  AlertCircle,
  CheckCircle2,
  Info,
  X
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Sidebar, NAV_ITEMS } from "../components/Sidebar.jsx";
import { OverviewPage } from "./OverviewPage.jsx";
import { PlatformsPage } from "./PlatformsPage.jsx";
import { AnalyticsPage } from "./AnalyticsPage.jsx";
import { ActivityPage } from "./ActivityPage.jsx";
import { AICoachPage } from "./AICoachPage.jsx";
import { LeaderboardPage } from "./LeaderboardPage.jsx";
import { SettingsPage } from "./SettingsPage.jsx";

export function DashboardLayout() {
  const {
    activeTab,
    isSyncing,
    syncAllPlatforms,
    syncBanner,
    setSyncBanner,
    setShareModalOpen,
    setCommandPaletteOpen,
    theme,
    toggleTheme
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);
  const currentNav = NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];

  const renderPage = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewPage />;
      case "platforms":
        return <PlatformsPage />;
      case "analytics":
        return <AnalyticsPage />;
      case "activity":
        return <ActivityPage />;
      case "coach":
        return <AICoachPage />;
      case "leaderboard":
        return <LeaderboardPage />;
      case "settings":
        return <SettingsPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 border-b border-[var(--border-hairline)] pro-glass px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-2 rounded-full bg-[var(--bg-subtle)] text-[var(--text-primary)]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/15 text-indigo-500 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <currentNav.icon className="w-4 h-4" />
              </div>
              <h1 className="text-sm sm:text-base font-bold truncate">
                {currentNav.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-secondary)]"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] text-xs font-mono-num text-[var(--text-muted)]"
            >
              ⌘K
            </button>

            <button
              type="button"
              onClick={() => setShareModalOpen(true)}
              className="sd-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2cbb5d]/15 hover:bg-[#2cbb5d]/25 border border-[#2cbb5d]/30 text-xs font-semibold text-[#1a7f37] dark:text-[#39d353] cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Share Link</span>
            </button>

            <button
              type="button"
              disabled={isSyncing}
              onClick={() => syncAllPlatforms()}
              className="sd-tactile inline-flex items-center gap-1.5 rounded-full bg-[#2cbb5d] hover:bg-[#39d353] text-[#050a07] font-bold px-4 py-2 text-xs shadow-[0_6px_18px_-6px_rgba(44,187,93,0.55)] disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "Syncing..." : "Sync All"}</span>
            </button>
          </div>
        </header>

        <AnimatePresence>
          {syncBanner && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="px-4 sm:px-6 pt-4"
            >
              <div
                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border text-xs ${
                  syncBanner.type === "error"
                    ? "bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-200"
                    : syncBanner.type === "success"
                    ? "bg-[#2cbb5d]/10 border-[#2cbb5d]/30 text-[#1a7f37] dark:text-[#39d353]"
                    : "bg-sky-500/10 border-sky-500/30 text-sky-700 dark:text-sky-200"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {syncBanner.type === "error" ? (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  ) : syncBanner.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <Info className="w-4 h-4 shrink-0" />
                  )}
                  <span className="truncate font-medium">{syncBanner.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSyncBanner(null)}
                  className="p-1 rounded-full hover:bg-white/10 shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="flex-1 p-4 sm:p-8 max-w-[1380px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Corner Floating Quick-Share Link Button */}
      <button
        type="button"
        onClick={() => setShareModalOpen(true)}
        aria-label="Share your public progress link"
        className="sd-tactile fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0b1411]/92 backdrop-blur-xl border border-[#2cbb5d]/45 text-white text-xs font-bold shadow-[0_14px_36px_-10px_rgba(0,0,0,0.6),0_0_20px_-6px_rgba(44,187,93,0.45)] cursor-pointer"
      >
        <Share2 className="w-3.5 h-3.5 text-[#39d353]" />
        <span>Share Link</span>
      </button>
    </div>
  );
}
