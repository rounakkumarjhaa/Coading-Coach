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
    loadContests,
    contestsLoading,
    dailyGoal,
    currentUser,
    theme,
    analytics
  } = useApp();

  const {
    statsSummary,
    mergedActivity,
    weeklySeries,
    recentSubmissions,
    skillDistribution,
    coachAnalysis
  } = analytics;
  const { leetcode, codeforces, codechef, gfg, github } = platformsData;
  const hasHandles = Object.values(handles).some(Boolean);
  const isDark = theme === "dark";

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
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Welcome back{currentUser?.name ? `, ${currentUser.name.split(" ")[0]}` : ""}.{" "}
          <span className="text-[var(--text-muted)] font-semibold">Here&apos;s your pulse.</span>
        </h2>
      </div>

      {!statsSummary.hasAnyData && (
        <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-r from-[#0f172a] via-[#1e1b4b] to-[#0c4a6e] text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border border-indigo-500/30 shadow-xl">
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-indigo-400/20 blur-3xl pointer-events-none" />
          <div className="space-y-1.5 relative">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Workspace Ready</span>
            </div>
            <h3 className="text-lg font-bold">
              Connect your coding profiles to unlock live analytics.
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              {hasHandles
                ? "You have saved handles ready — click Sync All in the top bar to fetch live statistics."
                : "Link LeetCode, Codeforces, CodeChef, GeeksforGeeks, or GitHub — or load a live sample profile right now."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0 relative">
            <button
              type="button"
              onClick={() => setActiveTab("platforms")}
              className="pro-btn-primary px-5 py-2.5 text-xs"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Connect Platforms</span>
            </button>
            <button
              type="button"
              disabled={isSyncing}
              onClick={loadSampleProfile}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-amber-300" />
              <span>Load Sample Profile</span>
            </button>
          </div>
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="pro-card pro-card-hover p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>Total Solved</span>
            <span className="w-8 h-8 rounded-xl bg-indigo-500/15 text-indigo-500 dark:text-indigo-400 flex items-center justify-center">
              <Target className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-bold font-mono-num mt-3">
            {statsSummary.hasAnyData ? statsSummary.totalSolved.toLocaleString() : "—"}
          </div>
          <div className="text-[11px] text-[var(--text-muted)] mt-1">
            LC {leetcode?.totalSolved || 0} · CF {codeforces?.problemsSolvedFromFetchedSubmissions || 0} · CC {codechef?.totalSolved || 0} · GFG {gfg?.totalSolved || 0}
          </div>
        </div>

        <div className="pro-card pro-card-hover p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>Current Streak</span>
            <span className="w-8 h-8 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-bold font-mono-num mt-3">
            {statsSummary.hasAnyData ? `${statsSummary.streak}d` : "—"}
          </div>
          <div className="text-[11px] text-[var(--text-muted)] mt-1">
            {statsSummary.hasAnyData
              ? `Best ${statsSummary.maxStreak}d · ${statsSummary.activeDays} active days`
              : "Merged across connected platforms"}
          </div>
        </div>

        <div className="pro-card pro-card-hover p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>Contest Rating</span>
            <span className="w-8 h-8 rounded-xl bg-sky-500/15 text-sky-500 dark:text-sky-400 flex items-center justify-center">
              <Trophy className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-bold font-mono-num mt-3">
            {codeforces?.rating
              ? codeforces.rating.toLocaleString()
              : leetcode?.contestRating
              ? Math.round(leetcode.contestRating).toLocaleString()
              : codechef?.rating
              ? codechef.rating.toLocaleString()
              : "—"}
          </div>
          <div className="text-[11px] text-[var(--text-muted)] mt-1">
            {statsSummary.totalContests} rated contest{statsSummary.totalContests === 1 ? "" : "s"}
          </div>
        </div>

        <div className="pro-card pro-card-hover p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[var(--text-secondary)]">
            <span>Consistency</span>
            <span className="w-8 h-8 rounded-xl bg-[#2cbb5d]/15 text-[#1a7f37] dark:text-[#39d353] flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline justify-between mt-3">
            <div className="text-3xl font-bold font-mono-num">
              {statsSummary.consistencyScore !== null ? `${statsSummary.consistencyScore}` : "—"}
              {statsSummary.consistencyScore !== null && (
                <span className="text-base font-medium text-[var(--text-muted)]">/100</span>
              )}
            </div>
            <span className="text-[11px] font-mono-num text-[var(--text-secondary)]">
              Today {statsSummary.todaySubmissions}/{dailyGoal}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-[var(--bg-subtle)] mt-2.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#006d32] via-[#26a641] to-[#39d353] transition-all duration-500"
              style={{ width: `${goalPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Velocity + Platforms */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-7 pro-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold">Weekly Coding Velocity</h3>
              <p className="text-xs text-[var(--text-muted)]">Submissions &amp; commits over the past 7 days</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("analytics")}
              className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Analytics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklySeries} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <defs>
                  <linearGradient id="proVelGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2cbb5d" stopOpacity={0.38} />
                    <stop offset="100%" stopColor="#2cbb5d" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.06)"}
                  vertical={false}
                />
                <XAxis dataKey="label" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? "#0d1018" : "#ffffff",
                    borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.08)",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: isDark ? "#f5f7fb" : "#0b0f19"
                  }}
                />
                <Area type="monotone" dataKey="submissions" stroke="#2cbb5d" strokeWidth={2.5} fill="url(#proVelGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-5 pro-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold">Platforms</h3>
            <button
              type="button"
              onClick={() => setActiveTab("platforms")}
              className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
            >
              <span>Manage</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-2.5">
            {platformSummaryList.map((p) => (
              <button
                type="button"
                key={p.key}
                onClick={() => setActiveTab("platforms")}
                className="w-full text-left flex items-center justify-between p-3 rounded-2xl bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0">
                    <PlatformIcon platform={p.key} size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold flex items-center gap-1.5">
                      <span>{p.name}</span>
                      {p.handle && (
                        <span className="font-mono-num text-[11px] text-[var(--text-muted)] truncate">
                          @{p.handle}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] truncate">{p.secondary}</div>
                  </div>
                </div>
                <span className={`text-xs font-mono-num font-semibold shrink-0 ${p.connected ? "text-[#1a7f37] dark:text-[#39d353]" : "text-[var(--text-muted)]"}`}>
                  {p.primary}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="pro-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold">365-Day Coding Activity</h3>
            <p className="text-xs text-[var(--text-muted)]">
              {statsSummary.totalSubmissions.toLocaleString()} total submissions &amp; contributions aggregated
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("activity")}
            className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
          >
            <span>Activity Log</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <Heatmap activity={mergedActivity} />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-5">
          <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#0f172a] text-white p-6 border border-indigo-500/30 shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-sky-300" />
                <h3 className="text-sm font-bold">AI Coach Suggestions</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("coach")}
                className="text-xs font-semibold text-sky-300 hover:text-white"
              >
                Open Coach →
              </button>
            </div>
            {!coachAnalysis.hasData ? (
              <p className="text-xs text-slate-300 leading-relaxed">
                Connect at least one platform to generate data-grounded topic diagnostics and daily practice targets.
              </p>
            ) : (
              <div className="space-y-2.5">
                {coachAnalysis.insights.slice(0, 3).map((ins) => (
                  <div key={ins.title} className="rounded-xl bg-white/10 p-3.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span>{ins.title}</span>
                      <span className="font-mono-num text-[11px] text-amber-300">{ins.metric}</span>
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">{ins.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pro-card p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold">Skill Distribution</h3>
              <span className="text-[11px] font-mono-num text-[var(--text-muted)]">Top Topics</span>
            </div>
            {!skillDistribution.length ? (
              <p className="text-xs text-[var(--text-muted)]">Sync LeetCode or Codeforces to inspect topic distribution.</p>
            ) : (
              <div className="space-y-3">
                {skillDistribution.slice(0, 5).map((s) => {
                  const maxVal = skillDistribution[0]?.solved || 1;
                  const pct = Math.round((s.solved / maxVal) * 100);
                  return (
                    <div key={s.topic} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium">{s.topic}</span>
                        <span className="font-mono-num text-[var(--text-muted)]">{s.solved}</span>
                      </div>
                      <div className="h-2 rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-400" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="pro-card p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold">Recent Submissions</h3>
              <button
                type="button"
                onClick={() => setActiveTab("activity")}
                className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 hover:underline"
              >
                View All →
              </button>
            </div>
            {!recentSubmissions.length ? (
              <p className="text-xs text-[var(--text-muted)] py-4">
                No recent submissions loaded yet. Sync LeetCode, Codeforces, or GeeksforGeeks to view your feed.
              </p>
            ) : (
              <div className="divide-y divide-[var(--border-hairline)]">
                {recentSubmissions.slice(0, 5).map((sub) => (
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
                          className="text-xs font-semibold hover:text-indigo-400 truncate block"
                        >
                          {sub.title}
                        </a>
                        <div className="text-[11px] text-[var(--text-muted)]">
                          {sub.platform} · {sub.meta}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-mono-num px-2.5 py-0.5 rounded-full font-medium shrink-0 ${
                        sub.verdict === "Accepted" || sub.verdict === "Solved"
                          ? "bg-[#2cbb5d]/15 text-[#1a7f37] dark:text-[#39d353]"
                          : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {sub.verdict}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pro-card p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-sky-400" />
                <h3 className="text-sm font-bold">Upcoming Contests</h3>
              </div>
              <span className="text-[11px] font-mono-num text-[var(--text-muted)]">Live Schedule</span>
            </div>
            {!upcomingContests.length ? (
              <div className="flex flex-col items-start gap-2.5">
                <p className="text-xs text-[var(--text-muted)]">
                  Live contests require the Express backend (<code className="font-mono-num">npm run start</code>).
                </p>
                <button
                  type="button"
                  disabled={contestsLoading}
                  onClick={loadContests}
                  className="pro-btn-secondary px-3.5 py-1.5 text-[11px]"
                >
                  {contestsLoading ? "Checking..." : "Retry Schedule"}
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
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
                      className="rounded-2xl bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] p-4 transition-colors block"
                    >
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-semibold">{c.platform}</span>
                        <span className="font-mono-num text-indigo-400 inline-flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3" />
                          {days > 0 ? `${days}d ${hrs}h` : `${hrs}h`}
                        </span>
                      </div>
                      <div className="text-xs font-semibold truncate">{c.name}</div>
                      <div className="text-[11px] text-[var(--text-muted)] mt-1 flex items-center justify-between">
                        <span>
                          {new Date(c.startTime).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                          })}
                        </span>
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
