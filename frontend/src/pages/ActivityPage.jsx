import React, { useMemo, useState } from "react";
import { Activity, Calendar, Clock, ExternalLink, Flame, Target } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Heatmap } from "../components/Heatmap.jsx";
import { PlatformIcon } from "../components/PlatformIcon.jsx";

export function ActivityPage() {
  const { analytics, upcomingContests, contestsLoading, dailyGoal, setDailyGoal } = useApp();
  const { mergedActivity, statsSummary, recentSubmissions } = analytics;
  const [subFilter, setSubFilter] = useState("all");

  const filteredSubs = useMemo(() => {
    if (subFilter === "all") return recentSubmissions;
    return recentSubmissions.filter((s) => s.platformCode.toLowerCase() === subFilter);
  }, [recentSubmissions, subFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white tracking-tight">Coding Activity & Contests</h2>
          <p className="text-xs text-zinc-400 mt-1">
            Unified 365-day submission calendar, recent accepted feed, and upcoming contest schedule.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-zinc-500">Daily Target:</span>
          {[1, 2, 3, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setDailyGoal(n)}
              className={`px-2.5 py-1 rounded-md font-mono-num border transition-colors ${
                dailyGoal === n
                  ? "bg-violet-500/20 border-violet-500/40 text-violet-200"
                  : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white"
              }`}
            >
              {n}/day
            </button>
          ))}
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Current Streak", val: `${statsSummary.streak} days`, icon: Flame, color: "text-amber-400" },
          { label: "Longest Streak", val: `${statsSummary.maxStreak} days`, icon: Target, color: "text-violet-400" },
          { label: "Active Days", val: statsSummary.activeDays.toLocaleString(), icon: Calendar, color: "text-blue-400" },
          { label: "Logged Submissions", val: statsSummary.totalSubmissions.toLocaleString(), icon: Activity, color: "text-emerald-400" }
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rc-surface rounded-xl p-4">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>{card.label}</span>
                <Icon className={`w-4 h-4 ${card.color}`} />
              </div>
              <div className="text-xl font-bold font-mono-num text-white mt-2">{card.val}</div>
            </div>
          );
        })}
      </div>

      {/* Full Heatmap */}
      <div className="rc-surface rounded-xl p-5">
        <h3 className="text-sm font-semibold text-white mb-4">Unified 365-Day Activity Heatmap</h3>
        <Heatmap activity={mergedActivity} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Recent Submissions */}
        <div className="lg:col-span-7 rc-surface rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="text-sm font-semibold text-white">Recent Submissions</h3>
            <div className="flex items-center gap-1 rounded-lg p-0.5 bg-white/[0.04] border border-white/[0.08]">
              {[
                { id: "all", label: "All" },
                { id: "lc", label: "LeetCode" },
                { id: "cf", label: "Codeforces" },
                { id: "gfg", label: "GFG" }
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSubFilter(t.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    subFilter === t.id ? "bg-white/[0.1] text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {!filteredSubs.length ? (
            <div className="py-10 text-center text-xs text-zinc-500">
              No submissions found. Sync LeetCode, Codeforces, or GeeksforGeeks in Connected Platforms.
            </div>
          ) : (
            <div className="divide-y divide-white/[0.06] max-h-[420px] overflow-y-auto pr-1">
              {filteredSubs.map((sub) => (
                <div key={sub.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <PlatformIcon
                      platform={sub.platformCode === "LC" ? "leetcode" : sub.platformCode === "CF" ? "codeforces" : "gfg"}
                      size={16}
                    />
                    <div className="min-w-0">
                      <a
                        href={sub.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-medium text-zinc-200 hover:text-white truncate block"
                      >
                        {sub.title}
                      </a>
                      <div className="text-[11px] text-zinc-500">
                        {sub.platform} · {sub.meta}
                        {sub.timestamp ? ` · ${new Date(sub.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" })}` : ""}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-[11px] font-mono-num px-2 py-0.5 rounded border ${
                        sub.verdict === "Accepted" || sub.verdict === "Solved"
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
                          : "bg-white/[0.04] border-white/10 text-zinc-400"
                      }`}
                    >
                      {sub.verdict}
                    </span>
                    <a
                      href={sub.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1 text-zinc-500 hover:text-white"
                      aria-label="Open problem"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Upcoming Contest Calendar */}
        <div className="lg:col-span-5 rc-surface rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Upcoming Contest Calendar</h3>
            <span className="text-[11px] font-mono-num text-zinc-500">LC · CF · CC</span>
          </div>

          {contestsLoading ? (
            <div className="py-10 text-center text-xs text-zinc-500">Fetching live upcoming contests...</div>
          ) : !upcomingContests.length ? (
            <div className="py-10 text-center text-xs text-zinc-500">No upcoming contests scheduled right now.</div>
          ) : (
            <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
              {upcomingContests.slice(0, 8).map((c) => {
                const diffMs = Math.max(0, new Date(c.startTime).getTime() - Date.now());
                const days = Math.floor(diffMs / 86400000);
                const hrs = Math.floor((diffMs / 3600000) % 24);
                return (
                  <a
                    key={c.id}
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-lg border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05] p-3 transition-colors"
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="inline-flex items-center gap-1.5 text-zinc-300 font-medium">
                        <PlatformIcon
                          platform={c.platformCode === "CF" ? "codeforces" : c.platformCode === "CC" ? "codechef" : "leetcode"}
                          size={13}
                        />
                        {c.platform}
                      </span>
                      <span className="font-mono-num text-violet-300 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {days > 0 ? `${days}d ${hrs}h` : `${hrs}h`}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-white">{c.name}</div>
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 mt-1.5">
                      <span>{new Date(c.startTime).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                      <span className="text-zinc-300 inline-flex items-center gap-1">
                        Register <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
