import React from "react";
import {
  Target,
  Flame,
  Trophy,
  Zap,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Calendar,
  Clock,
  Link2
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";
import { useApp } from "../context/AppContext.jsx";
import { PlatformIcon } from "../components/PlatformIcon.jsx";
import { Heatmap } from "../components/Heatmap.jsx";

export function OverviewPage() {
  const {
    handles,
    platformsData,
    setActiveTab,
    loadSampleProfile,
    isSyncing,
    upcomingContests,
    dailyGoal,
    analytics
  } = useApp();

  const { statsSummary, mergedActivity, weeklySeries, recentSubmissions, skillDistribution, coachAnalysis } = analytics;
  const { leetcode, codeforces, codechef, gfg, github } = platformsData;
  const hasHandles = Object.values(handles).some(Boolean);

  const platformSummaryList = [
    {
      key: "leetcode",
      name: "LeetCode",
      connected: Boolean(leetcode),
      handle: leetcode?.username || handles.leetcode,
      primary: leetcode ? `${leetcode.totalSolved.toLocaleString()} solved` : "Not synced",
      secondary: leetcode?.contestRating ? `Rating ${Math.round(leetcode.contestRating)}` : "DSA & Contests"
    },
    {
      key: "codeforces",
      name: "Codeforces",
      connected: Boolean(codeforces),
      handle: codeforces?.username || handles.codeforces,
      primary: codeforces ? `${codeforces.rating || 0} rating` : "Not synced",
      secondary: codeforces ? `${codeforces.problemsSolvedFromFetchedSubmissions} solved` : "Competitive Rating"
    },
    {
      key: "codechef",
      name: "CodeChef",
      connected: Boolean(codechef),
      handle: codechef?.username || handles.codechef,
      primary: codechef ? `${codechef.rating || 0} (${codechef.stars}★)` : "Not synced",
      secondary: codechef ? `${codechef.division} · ${codechef.totalSolved} solved` : "Stars & Division"
    },
    {
      key: "gfg",
      name: "GeeksforGeeks",
      connected: Boolean(gfg),
      handle: gfg?.username || handles.gfg,
      primary: gfg ? `${gfg.totalSolved.toLocaleString()} solved` : "Not synced",
      secondary: gfg ? `Score ${gfg.codingScore}` : "Practice & POD"
    },
    {
      key: "github",
      name: "GitHub",
      connected: Boolean(github),
      handle: github?.username || handles.github,
      primary: github ? `${github.publicRepos} repos` : "Not synced",
      secondary: github ? `${github.totalStars} stars · ${github.followers} followers` : "Open Source"
    }
  ];

  const goalPct = Math.min(100, Math.round((statsSummary.todaySubmissions / dailyGoal) * 100));

  return (
    <div className="space-y-6">
      {/* Onboarding Empty State Banner when no data is synced yet */}
      {!statsSummary.hasAnyData && (
        <div className="rc-surface rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-violet-500/20">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-num uppercase tracking-wider text-violet-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Workspace Ready</span>
            </div>
            <h2 className="text-base font-semibold text-white">Connect your coding profiles to populate live analytics</h2>
            <p className="text-xs text-zinc-400 max-w-xl">
              {hasHandles
                ? "You have saved handles ready—click Sync All in the top bar to fetch live statistics."
                : "Link your LeetCode, Codeforces, CodeChef, GeeksforGeeks, or GitHub handles, or load a sample developer profile to explore live APIs."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab("platforms")}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-black text-xs font-semibold hover:bg-zinc-200 transition-colors"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Connect Platforms</span>
            </button>
            <button
              type="button"
              disabled={isSyncing}
              onClick={loadSampleProfile}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.08] text-xs font-medium text-zinc-200 transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-violet-400" />
              <span>Load Sample Handles</span>
            </button>
          </div>
        </div>
      )}

      {/* Top KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rc-surface rc-surface-hover rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Total Problems Solved</span>
            <Target className="w-4 h-4 text-violet-400" />
          </div>
          <div className="text-2xl font-bold font-mono-num text-white mt-2.5">
            {statsSummary.hasAnyData ? statsSummary.totalSolved.toLocaleString() : "—"}
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            LC {leetcode?.totalSolved || 0} · CF {codeforces?.problemsSolvedFromFetchedSubmissions || 0} · CC {codechef?.totalSolved || 0} · GFG {gfg?.totalSolved || 0}
          </div>
        </div>

        <div className="rc-surface rc-surface-hover rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Current Coding Streak</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold font-mono-num text-white mt-2.5">
            {statsSummary.hasAnyData ? `${statsSummary.streak} days` : "—"}
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            {statsSummary.hasAnyData
              ? `Best ${statsSummary.maxStreak}d · ${statsSummary.activeDays} active days`
              : "Merged across connected platforms"}
          </div>
        </div>

        <div className="rc-surface rc-surface-hover rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Contest Standing</span>
            <Trophy className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-bold font-mono-num text-white mt-2.5">
            {codeforces?.rating
              ? codeforces.rating.toLocaleString()
              : leetcode?.contestRating
              ? Math.round(leetcode.contestRating).toLocaleString()
              : codechef?.rating
              ? codechef.rating.toLocaleString()
              : "—"}
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            {statsSummary.totalContests} rated contest{statsSummary.totalContests === 1 ? "" : "s"} participated
          </div>
        </div>

        <div className="rc-surface rc-surface-hover rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Consistency & Daily Goal</span>
            <Zap className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline justify-between mt-2.5">
            <div className="text-2xl font-bold font-mono-num text-white">
              {statsSummary.consistencyScore !== null ? `${statsSummary.consistencyScore}/100` : "—"}
            </div>
            <span className="text-[11px] font-mono-num text-zinc-400">
              Today: {statsSummary.todaySubmissions}/{dailyGoal}
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/[0.06] mt-2 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-green-400 transition-all duration-500"
              style={{ width: `${goalPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Weekly Progress Chart + Platform Summary */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-7 rc-surface rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">Weekly Coding Velocity</h3>
              <p className="text-xs text-zinc-500">Submissions & commits over the past 7 days</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("analytics")}
              className="text-xs text-violet-400 hover:text-violet-300 inline-flex items-center gap-1"
            >
              <span>Full Analytics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklySeries} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <defs>
                  <linearGradient id="velGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" stopOpacity={0.38} />
                    <stop offset="100%" stopColor="#34d399" stopOpacity={0.0} />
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
                <Area
                  type="monotone"
                  dataKey="submissions"
                  stroke="#34d399"
                  strokeWidth={2}
                  fill="url(#velGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-5 rc-surface rounded-xl p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-sm font-semibold text-white">Platform Breakdown</h3>
              <button
                type="button"
                onClick={() => setActiveTab("platforms")}
                className="text-xs text-zinc-400 hover:text-white inline-flex items-center gap-1"
              >
                <span>Manage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-2">
              {platformSummaryList.map((p) => (
                <div
                  key={p.key}
                  onClick={() => setActiveTab("platforms")}
                  className="flex items-center justify-between p-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.05] cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-md bg-white/[0.04] border border-white/[0.08] flex items-center justify-center shrink-0">
                      <PlatformIcon platform={p.key} size={15} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-white flex items-center gap-2">
                        <span>{p.name}</span>
                        {p.handle && <span className="font-mono-num text-[11px] text-zinc-500 truncate">@{p.handle}</span>}
                      </div>
                      <div className="text-[11px] text-zinc-500 truncate">{p.secondary}</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className={`text-xs font-mono-num ${p.connected ? "text-zinc-200" : "text-zinc-600"}`}>
                      {p.primary}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="rc-surface rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">365-Day Coding Activity Heatmap</h3>
            <p className="text-xs text-zinc-500">
              {statsSummary.totalSubmissions.toLocaleString()} total submissions & contributions aggregated
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("activity")}
            className="text-xs text-violet-400 hover:text-violet-300 inline-flex items-center gap-1"
          >
            <span>Activity Log</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <Heatmap activity={mergedActivity} />
      </div>

      {/* Bottom Grid: AI Suggestions + Skill Distribution + Recent Submissions + Contests */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* AI Suggestions & Skill Distribution */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rc-surface rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-400" />
                <h3 className="text-sm font-semibold text-white">AI Coach Suggestions</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("coach")}
                className="text-xs text-violet-400 hover:text-violet-300"
              >
                Open Coach →
              </button>
            </div>
            {!coachAnalysis.hasData ? (
              <p className="text-xs text-zinc-500">
                Connect at least one platform to generate data-grounded topic diagnostics and daily practice targets.
              </p>
            ) : (
              <div className="space-y-2.5">
                {coachAnalysis.insights.slice(0, 3).map((ins) => (
                  <div key={ins.title} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                    <div className="flex items-center justify-between text-xs font-medium text-white">
                      <span>{ins.title}</span>
                      <span className="font-mono-num text-[11px] text-violet-300">{ins.metric}</span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">{ins.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rc-surface rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Skill Distribution</h3>
              <span className="text-[11px] font-mono-num text-zinc-500">Top Topics</span>
            </div>
            {!skillDistribution.length ? (
              <p className="text-xs text-zinc-500">Sync LeetCode or Codeforces to inspect topic distribution.</p>
            ) : (
              <div className="space-y-2.5">
                {skillDistribution.slice(0, 5).map((s) => {
                  const maxVal = skillDistribution[0]?.solved || 1;
                  const pct = Math.round((s.solved / maxVal) * 100);
                  return (
                    <div key={s.topic} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-300">{s.topic}</span>
                        <span className="font-mono-num text-zinc-400">{s.solved}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-400"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Recent Submissions & Upcoming Contests */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rc-surface rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-white">Recent Submissions</h3>
              <button
                type="button"
                onClick={() => setActiveTab("activity")}
                className="text-xs text-zinc-400 hover:text-white"
              >
                View All →
              </button>
            </div>
            {!recentSubmissions.length ? (
              <p className="text-xs text-zinc-500 py-4">
                No recent submissions loaded yet. Sync LeetCode, Codeforces, or GeeksforGeeks to view your feed.
              </p>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {recentSubmissions.slice(0, 5).map((sub) => (
                  <div key={sub.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <PlatformIcon
                        platform={sub.platformCode === "LC" ? "leetcode" : sub.platformCode === "CF" ? "codeforces" : "gfg"}
                        size={15}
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
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-mono-num px-2 py-0.5 rounded border shrink-0 ${
                        sub.verdict === "Accepted" || sub.verdict === "Solved"
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
                          : "bg-zinc-500/10 border-white/10 text-zinc-400"
                      }`}
                    >
                      {sub.verdict}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rc-surface rounded-xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-semibold text-white">Upcoming Contests</h3>
              </div>
              <span className="text-[11px] font-mono-num text-zinc-500">Live Schedule</span>
            </div>
            {!upcomingContests.length ? (
              <p className="text-xs text-zinc-500">No upcoming contests available right now.</p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-2.5">
                {upcomingContests.slice(0, 4).map((c) => {
                  const diffHrs = Math.max(0, Math.floor((new Date(c.startTime).getTime() - Date.now()) / 3600000));
                  const days = Math.floor(diffHrs / 24);
                  const hrs = diffHrs % 24;
                  return (
                    <a
                      key={c.id}
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05] p-3 transition-colors block"
                    >
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-mono-num text-zinc-300">{c.platform}</span>
                        <span className="font-mono-num text-violet-300 inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {days > 0 ? `${days}d ${hrs}h` : `${hrs}h`}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-white truncate">{c.name}</div>
                      <div className="text-[11px] text-zinc-500 mt-1 flex items-center justify-between">
                        <span>{new Date(c.startTime).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span>
                        <ExternalLink className="w-3 h-3" />
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
