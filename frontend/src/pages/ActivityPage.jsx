import React, { useMemo, useState } from "react";
import { Activity, Calendar, Clock, ExternalLink, Flame, Target } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { Heatmap } from "../components/Heatmap.jsx";
import { PlatformIcon } from "../components/PlatformIcon.jsx";

export function ActivityPage() {
  const { analytics, upcomingContests, contestsLoading, loadContests, dailyGoal, setDailyGoal } = useApp();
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
          <h2 className="text-2xl font-extrabold tracking-tight">Coding Activity</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Unified 365-day submission calendar, recent accepted feed, and contest schedule.
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs bg-[var(--bg-elevated)] rounded-full p-1 border border-[var(--border-hairline)]">
          <span className="pl-2.5 pr-1 text-[var(--text-muted)] font-medium">Goal:</span>
          {[1, 2, 3, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setDailyGoal(n)}
              className={`px-3 py-1 rounded-full font-mono-num font-semibold transition-colors ${
                dailyGoal === n ? "bg-indigo-500 text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {n}/d
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Current Streak", val: `${statsSummary.streak} days`, icon: Flame, bg: "bg-amber-500/15 text-amber-500" },
          { label: "Longest Streak", val: `${statsSummary.maxStreak} days`, icon: Target, bg: "bg-indigo-500/15 text-indigo-400" },
          { label: "Active Days", val: statsSummary.activeDays.toLocaleString(), icon: Calendar, bg: "bg-sky-500/15 text-sky-400" },
          { label: "Submissions", val: statsSummary.totalSubmissions.toLocaleString(), icon: Activity, bg: "bg-emerald-500/15 text-emerald-500" }
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="pro-card p-5">
              <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
                <span>{card.label}</span>
                <span className={`w-8 h-8 rounded-xl flex items-center justify-center ${card.bg}`}>
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <div className="text-2xl font-bold font-mono-num mt-2.5">{card.val}</div>
            </div>
          );
        })}
      </div>

      <div className="pro-card p-6">
        <h3 className="text-base font-bold mb-4">Unified 365-Day Activity</h3>
        <Heatmap activity={mergedActivity} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 pro-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h3 className="text-base font-bold">Recent Submissions</h3>
            <div className="flex items-center gap-1 rounded-full p-1 bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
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
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    subFilter === t.id ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm" : "text-[var(--text-muted)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {!filteredSubs.length ? (
            <div className="py-10 text-center text-xs text-[var(--text-muted)]">
              No submissions found. Sync LeetCode, Codeforces, or GeeksforGeeks.
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-hairline)] max-h-[420px] overflow-y-auto pr-1">
              {filteredSubs.map((sub) => (
                <div key={sub.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <PlatformIcon
                      platform={sub.platformCode === "LC" ? "leetcode" : sub.platformCode === "CF" ? "codeforces" : "gfg"}
                      size={16}
                    />
                    <div className="min-w-0">
                      <a href={sub.url} target="_blank" rel="noreferrer" className="text-xs font-semibold hover:text-indigo-400 truncate block">
                        {sub.title}
                      </a>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {sub.platform} · {sub.meta}
                        {sub.timestamp ? ` · ${new Date(sub.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" })}` : ""}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`text-[11px] font-mono-num px-2.5 py-0.5 rounded-full font-medium ${
                        sub.verdict === "Accepted" || sub.verdict === "Solved"
                          ? "bg-emerald-500/15 text-emerald-500"
                          : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {sub.verdict}
                    </span>
                    <a href={sub.url} target="_blank" rel="noreferrer" className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 pro-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold">Upcoming Contests</h3>
            <span className="text-[11px] font-mono-num text-[var(--text-muted)]">LC · CF · CC</span>
          </div>

          {contestsLoading ? (
            <div className="py-10 text-center text-xs text-[var(--text-muted)]">Fetching live contests...</div>
          ) : !upcomingContests.length ? (
            <div className="py-10 text-center space-y-3">
              <p className="text-xs text-[var(--text-muted)]">
                Start the Express backend (<code className="font-mono-num">npm run start</code>) to fetch upcoming contests.
              </p>
              <button
                type="button"
                onClick={loadContests}
                className="pro-btn-secondary px-4 py-1.5 text-xs"
              >
                Retry Fetch
              </button>
            </div>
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
                    className="block rounded-2xl bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] p-3.5 transition-colors"
                  >
                    <div className="flex items-center justify-between text-[11px] mb-1">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <PlatformIcon
                          platform={c.platformCode === "CF" ? "codeforces" : c.platformCode === "CC" ? "codechef" : "leetcode"}
                          size={13}
                        />
                        {c.platform}
                      </span>
                      <span className="font-mono-num text-indigo-400 font-medium inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {days > 0 ? `${days}d ${hrs}h` : `${hrs}h`}
                      </span>
                    </div>
                    <div className="text-xs font-semibold">{c.name}</div>
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] mt-1.5">
                      <span>{new Date(c.startTime).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                      <span className="text-indigo-400 font-semibold inline-flex items-center gap-1">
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
