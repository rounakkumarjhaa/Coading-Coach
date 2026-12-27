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
    <div className="min-h-screen bg-[#f5f5f7] text-[#1d1d1f] flex">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Frosted Apple Topbar */}
        <header className="sticky top-0 z-30 h-14 border-b border-black/[0.06] apple-glass px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden p-2 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <currentNav.icon className="w-4 h-4 text-[#0071e3] shrink-0" />
              <h1 className="text-sm font-semibold text-[#1d1d1f] truncate">
                {currentNav.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] text-xs text-[#6e6e73] transition-colors"
            >
              <Command className="w-3.5 h-3.5" />
              <span>⌘K</span>
            </button>

            <button
              type="button"
              onClick={() => setShareModalOpen(true)}
              className="apple-btn-secondary px-3.5 py-1.5 text-xs"
            >
              <Share2 className="w-3.5 h-3.5 text-[#6e6e73]" />
              <span className="hidden sm:inline">Share</span>
            </button>

            <button
              type="button"
              disabled={isSyncing}
              onClick={() => syncAllPlatforms()}
              className="apple-btn-primary px-4 py-1.5 text-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
              <span>{isSyncing ? "Syncing..." : "Sync All"}</span>
            </button>
          </div>
        </header>

        {/* Sync Banner */}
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
                    ? "bg-rose-50 border-rose-200 text-rose-800"
                    : syncBanner.type === "success"
                    ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                    : "bg-blue-50 border-blue-200 text-blue-800"
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {syncBanner.type === "error" ? (
                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                  ) : syncBanner.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  ) : (
                    <Info className="w-4 h-4 text-blue-500 shrink-0" />
                  )}
                  <span className="truncate font-medium">{syncBanner.message}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSyncBanner(null)}
                  className="p-1 rounded-full hover:bg-black/5 shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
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
    </div>
  );
}
