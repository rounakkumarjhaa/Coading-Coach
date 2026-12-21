import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, RefreshCw, Share2, Command, AlertCircle, CheckCircle2, Info, X } from "lucide-react";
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
    setCommandPaletteOpen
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
    <div className="min-h-screen bg-[#07080a] text-[#f4f5f7] flex">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-14 border-b border-white/[0.06] rc-glass px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-300 hover:text-white"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <currentNav.icon className="w-4 h-4 text-violet-400 shrink-0" />
              <h1 className="text-sm font-semibold text-white truncate">{currentNav.label}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.025] hover:bg-white/[0.06] text-xs text-zinc-400 transition-colors"
            >
              <Command className="w-3.5 h-3.5" />
              <span className="rc-kbd">⌘K</span>
            </button>

            <button
              type="button"
              onClick={() => setShareModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.07] text-xs font-medium text-zinc-200 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-zinc-400" />
              <span className="hidden sm:inline">Share</span>
            </button>

            <button
              type="button"
              disabled={isSyncing}
              onClick={() => syncAllPlatforms()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-zinc-200 disabled:opacity-60 transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "Syncing..." : "Sync All"}</span>
            </button>
          </div>
        </header>

        {/* Global Sync Status Banner */}
        <AnimatePresence>
          {syncBanner && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="px-4 sm:px-6 pt-4"
            >
              <div
                className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border text-xs ${
                  syncBanner.type === "error"
                    ? "bg-rose-500/10 border-rose-500/25 text-rose-200"
                    : syncBanner.type === "success"
                    ? "bg-emerald-500/10 border-emerald-500/25 text-emerald-200"
                    : "bg-blue-500/10 border-blue-500/25 text-blue-200"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {syncBanner.type === "error" ? (
                    <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  ) : syncBanner.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Info className="w-4 h-4 text-blue-400 shrink-0" />
                  )}
                  <span className="truncate">{syncBanner.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSyncBanner(null)}
                  className="p-1 rounded hover:bg-white/10 text-current shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main View Area */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1400px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
