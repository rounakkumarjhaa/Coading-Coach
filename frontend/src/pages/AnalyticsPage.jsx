import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";
import { Trophy, BarChart3, TrendingUp, Layers } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { PlatformIcon } from "../components/PlatformIcon.jsx";

export function AnalyticsPage() {
  const { platformsData, analytics, setActiveTab, theme } = useApp();
  const { weeklySeries, monthlySeries, contestsHistory, skillDistribution, statsSummary } = analytics;
  const [contestFilter, setContestFilter] = useState("all");
  const [ratingPlatform, setRatingPlatform] = useState("codeforces");
  const isDark = theme === "dark";

  const tooltipStyle = {
    backgroundColor: isDark ? "#0d1018" : "#ffffff",
    borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.08)",
    borderRadius: "12px",
    fontSize: "12px",
    color: isDark ? "#f5f7fb" : "#0b0f19"
  };

  const gridStroke = isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.06)";

  const filteredContests = useMemo(() => {
    if (contestFilter === "all") return contestsHistory;
    return contestsHistory.filter((c) => c.platformCode.toLowerCase() === contestFilter);
  }, [contestsHistory, contestFilter]);

  const ratingTrajectory = useMemo(() => {
    const code = ratingPlatform === "codeforces" ? "CF" : ratingPlatform === "codechef" ? "CC" : "LC";
    return contestsHistory
      .filter((c) => c.platformCode === code && c.rating > 0)
      .slice(0, 20)
      .reverse()
      .map((c) => ({
        name: c.date ? new Date(c.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : c.contestName.slice(0, 10),
        rating: c.rating,
        contest: c.contestName
      }));
  }, [contestsHistory, ratingPlatform]);

  const difficultyData = useMemo(() => {
    const lc = platformsData.leetcode;
    if (!lc) return [];
    return [
      { name: "Easy", count: lc.easy || 0 },
      { name: "Medium", count: lc.medium || 0 },
      { name: "Hard", count: lc.hard || 0 }
    ];
  }, [platformsData.leetcode]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight">Developer Analytics</h2>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Weekly &amp; monthly velocity, contest rating curves, and verified topic distribution.
        </p>
      </div>

      {!statsSummary.hasAnyData && (
        <div className="pro-card p-8 text-center space-y-3">
          <BarChart3 className="w-7 h-7 text-indigo-400 mx-auto" />
          <div className="text-base font-bold">No analytics data loaded yet</div>
          <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto">
            Sync your coding profiles in Connected Platforms to render velocity charts and rating history.
          </p>
          <button type="button" onClick={() => setActiveTab("platforms")} className="pro-btn-primary px-5 py-2 text-xs">
            Connect Platforms
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="pro-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold">Weekly Progress</h3>
              <p className="text-xs text-[var(--text-muted)]">Daily accepted submissions &amp; contributions</p>
            </div>
            <span className="text-[11px] font-mono-num text-[var(--text-muted)]">7 Days</span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklySeries} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis dataKey="label" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip cursor={{ fill: "rgba(99,102,241,0.08)" }} contentStyle={tooltipStyle} />
                <Bar dataKey="submissions" fill="#6366f1" radius={[8, 8, 2, 2]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="pro-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold">Monthly Progress</h3>
              <p className="text-xs text-[var(--text-muted)]">Aggregated monthly coding volume</p>
            </div>
            <span className="text-[11px] font-mono-num text-[var(--text-muted)]">6M Trend</span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySeries} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="proMonthMint" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                <XAxis dataKey="label" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="submissions" stroke="#34d399" strokeWidth={2.5} fill="url(#proMonthMint)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 pro-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-sky-400" />
              <h3 className="text-base font-bold">Contest Rating Trajectory</h3>
            </div>
            <div className="flex items-center gap-1 rounded-full p-1 bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
              {[
                { id: "codeforces", label: "Codeforces" },
                { id: "leetcode", label: "LeetCode" },
                { id: "codechef", label: "CodeChef" }
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setRatingPlatform(p.id)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    ratingPlatform === p.id
                      ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {!ratingTrajectory.length ? (
            <div className="h-56 flex items-center justify-center text-xs text-[var(--text-muted)] border border-dashed border-[var(--border-strong)] rounded-2xl">
              No rated contest trajectory available for {ratingPlatform}.
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={ratingTrajectory} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} domain={["auto", "auto"]} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey="rating" stroke="#38bdf8" strokeWidth={2.5} dot={{ r: 3.5, fill: "#38bdf8" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 pro-card p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-indigo-400" />
              <h3 className="text-base font-bold">Skill Distribution</h3>
            </div>
            {!skillDistribution.length ? (
              <div className="h-40 flex items-center justify-center text-xs text-[var(--text-muted)] border border-dashed border-[var(--border-strong)] rounded-2xl text-center px-4">
                Sync LeetCode or Codeforces to inspect solved counts by topic.
              </div>
            ) : (
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={skillDistribution.slice(0, 6)} layout="vertical" margin={{ top: 0, right: 12, left: 20, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="topic" width={125} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip cursor={{ fill: "rgba(99,102,241,0.08)" }} contentStyle={tooltipStyle} />
                    <Bar dataKey="solved" fill="#38bdf8" radius={[0, 6, 6, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {difficultyData.length > 0 && (
            <div className="pt-3 border-t border-[var(--border-hairline)] grid grid-cols-3 gap-2">
              {difficultyData.map((d) => (
                <div key={d.name} className="rounded-2xl bg-[var(--bg-subtle)] p-2.5 text-center">
                  <div className="text-[11px] text-[var(--text-muted)]">{d.name}</div>
                  <div className="text-sm font-mono-num font-bold mt-0.5">{d.count}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="pro-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <h3 className="text-base font-bold">Contest History</h3>
          </div>
          <div className="flex flex-wrap items-center gap-1 rounded-full p-1 bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
            {[
              { id: "all", label: "All" },
              { id: "cf", label: "Codeforces" },
              { id: "cc", label: "CodeChef" },
              { id: "lc", label: "LeetCode" }
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setContestFilter(t.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  contestFilter === t.id
                    ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm"
                    : "text-[var(--text-muted)]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {!filteredContests.length ? (
          <div className="py-10 text-center text-xs text-[var(--text-muted)]">
            No contest history found for the selected filter.
          </div>
        ) : (
          <div className="divide-y divide-[var(--border-hairline)]">
            {filteredContests.slice(0, 15).map((c) => {
              const pos = c.ratingChange > 0;
              const neg = c.ratingChange < 0;
              return (
                <div key={c.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[var(--bg-subtle)] flex items-center justify-center shrink-0">
                      <PlatformIcon
                        platform={c.platformCode === "CF" ? "codeforces" : c.platformCode === "CC" ? "codechef" : "leetcode"}
                        size={17}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate">{c.contestName}</div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {c.platform} ·{" "}
                        {c.date ? new Date(c.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 shrink-0 font-mono-num">
                    <div className="text-right">
                      <div className="text-xs font-semibold">#{c.rank || "—"}</div>
                      <div className="text-[10px] text-[var(--text-muted)]">Rank</div>
                    </div>
                    <div className="text-right min-w-[58px]">
                      <div className="text-xs font-semibold">{c.rating || "—"}</div>
                      <div className={`text-[10px] font-semibold ${pos ? "text-emerald-500" : neg ? "text-rose-500" : "text-[var(--text-muted)]"}`}>
                        {pos ? `+${c.ratingChange}` : c.ratingChange || 0}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
