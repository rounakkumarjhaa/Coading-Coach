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
  const { platformsData, analytics, setActiveTab } = useApp();
  const { weeklySeries, monthlySeries, contestsHistory, skillDistribution, statsSummary } = analytics;
  const [contestFilter, setContestFilter] = useState("all");
  const [ratingPlatform, setRatingPlatform] = useState("codeforces");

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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white tracking-tight">Developer Analytics</h2>
          <p className="text-xs text-zinc-400 mt-1">
            Weekly & monthly submission velocity, contest rating curves, and verified topic distribution.
          </p>
        </div>
      </div>

      {!statsSummary.hasAnyData && (
        <div className="rc-surface rounded-xl p-6 text-center space-y-3">
          <BarChart3 className="w-6 h-6 text-violet-400 mx-auto" />
          <div className="text-sm font-medium text-white">No analytics data loaded yet</div>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            Sync your coding profiles in Connected Platforms to render weekly progress, contest rating history, and topic skills.
          </p>
          <button
            type="button"
            onClick={() => setActiveTab("platforms")}
            className="px-4 py-2 rounded-lg bg-white text-black text-xs font-semibold hover:bg-zinc-200"
          >
            Connect Platforms
          </button>
        </div>
      )}

      {/* Weekly & Monthly Velocity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rc-surface rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Weekly Progress (7 Days)</h3>
              <p className="text-xs text-zinc-500">Daily accepted submissions & contributions</p>
            </div>
            <span className="text-[11px] font-mono-num text-zinc-400">Daily</span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklySeries} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="label" stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  cursor={{ fill: "rgba(255,255,255,0.03)" }}
                  contentStyle={{
                    backgroundColor: "#0e1015",
                    borderColor: "rgba(255,255,255,0.12)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "#f4f5f7"
                  }}
                />
                <Bar dataKey="submissions" fill="#34d399" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rc-surface rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Monthly Progress (6 Months)</h3>
              <p className="text-xs text-zinc-500">Aggregated monthly coding volume</p>
            </div>
            <span className="text-[11px] font-mono-num text-zinc-400">6M Trend</span>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySeries} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="monthGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="label" stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0e1015",
                    borderColor: "rgba(255,255,255,0.12)",
                    borderRadius: "8px",
                    fontSize: "12px",
                    color: "#f4f5f7"
                  }}
                />
                <Area type="monotone" dataKey="submissions" stroke="#34d399" strokeWidth={2} fill="url(#monthGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Contest Rating Trajectory + Skill Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7 rc-surface rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <h3 className="text-sm font-semibold text-white">Contest Rating Trajectory</h3>
            </div>
            <div className="flex items-center gap-1 rounded-lg p-0.5 bg-white/[0.04] border border-white/[0.08]">
              {[
                { id: "codeforces", label: "Codeforces" },
                { id: "leetcode", label: "LeetCode" },
                { id: "codechef", label: "CodeChef" }
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setRatingPlatform(p.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    ratingPlatform === p.id ? "bg-white/[0.1] text-white" : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {!ratingTrajectory.length ? (
            <div className="h-56 flex items-center justify-center text-xs text-zinc-500 border border-dashed border-white/[0.08] rounded-lg">
              No rated contest trajectory available for {ratingPlatform}.
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={ratingTrajectory} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="name" stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6b7280" fontSize={11} tickLine={false} axisLine={false} domain={["auto", "auto"]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0e1015",
                      borderColor: "rgba(255,255,255,0.12)",
                      borderRadius: "8px",
                      fontSize: "12px",
                      color: "#f4f5f7"
                    }}
                  />
                  <Line type="monotone" dataKey="rating" stroke="#a78bfa" strokeWidth={2} dot={{ r: 3, fill: "#a78bfa" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rc-surface rounded-xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-violet-400" />
              <h3 className="text-sm font-semibold text-white">Skill & Topic Distribution</h3>
            </div>
            {!skillDistribution.length ? (
              <div className="h-40 flex items-center justify-center text-xs text-zinc-500 border border-dashed border-white/[0.08] rounded-lg text-center px-4">
                Sync LeetCode or Codeforces to inspect solved counts by algorithmic topic.
              </div>
            ) : (
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={skillDistribution.slice(0, 6)} layout="vertical" margin={{ top: 0, right: 12, left: 20, bottom: 0 }}>
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="topic" width={125} stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip
                      cursor={{ fill: "rgba(255,255,255,0.03)" }}
                      contentStyle={{
                        backgroundColor: "#0e1015",
                        borderColor: "rgba(255,255,255,0.12)",
                        borderRadius: "8px",
                        fontSize: "12px",
                        color: "#f4f5f7"
                      }}
                    />
                    <Bar dataKey="solved" fill="#60a5fa" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {difficultyData.length > 0 && (
            <div className="pt-3 border-t border-white/[0.06] grid grid-cols-3 gap-2">
              {difficultyData.map((d) => (
                <div key={d.name} className="rounded-lg bg-white/[0.025] border border-white/[0.06] p-2.5 text-center">
                  <div className="text-[11px] text-zinc-400">{d.name}</div>
                  <div className="text-sm font-mono-num font-semibold text-white mt-0.5">{d.count}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Historical Contest Log */}
      <div className="rc-surface rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold text-white">Historical Contest Performance</h3>
          </div>
          <div className="flex flex-wrap items-center gap-1 rounded-lg p-0.5 bg-white/[0.04] border border-white/[0.08]">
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
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                  contestFilter === t.id ? "bg-white/[0.1] text-white" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {!filteredContests.length ? (
          <div className="py-10 text-center text-xs text-zinc-500">
            No contest history found for the selected filter.
          </div>
        ) : (
          <div className="divide-y divide-white/[0.06]">
            {filteredContests.slice(0, 15).map((c) => {
              const pos = c.ratingChange > 0;
              const neg = c.ratingChange < 0;
              return (
                <div key={c.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                      <PlatformIcon
                        platform={c.platformCode === "CF" ? "codeforces" : c.platformCode === "CC" ? "codechef" : "leetcode"}
                        size={16}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-white truncate">{c.contestName}</div>
                      <div className="text-[11px] text-zinc-500">
                        {c.platform} · {c.date ? new Date(c.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 shrink-0 font-mono-num">
                    <div className="text-right">
                      <div className="text-xs text-zinc-200">#{c.rank || "—"}</div>
                      <div className="text-[10px] text-zinc-500">Rank</div>
                    </div>
                    <div className="text-right min-w-[58px]">
                      <div className="text-xs text-white">{c.rating || "—"}</div>
                      <div
                        className={`text-[10px] ${
                          pos ? "text-emerald-400" : neg ? "text-rose-400" : "text-zinc-500"
                        }`}
                      >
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
