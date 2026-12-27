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
    currentUser,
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
      {/* Apple-style two-tone greeting */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
          <span className="text-[#1d1d1f]">
            Welcome back{currentUser?.name ? `, ${currentUser.name.split(" ")[0]}` : ""}.
          </span>{" "}
          <span className="text-[#6e6e73]">Here&apos;s your coding pulse.</span>
        </h2>
      </div>

      {/* Onboarding Banner when no data is synced yet */}
      {!statsSummary.hasAnyData && (
        <div className="rounded-[26px] bg-gradient-to-r from-[#f9e076] via-[#fcecb0] to-[#7ad4ff]/65 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-[0_6px_24px_rgba(0,0,0,0.05)]">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1d1d1f]/70">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Workspace Ready</span>
            </div>
            <h3 className="text-lg font-bold text-[#1d1d1f]">
              Connect your coding profiles to unlock live analytics.
            </h3>
            <p className="text-xs sm:text-sm text-[#1d1d1f]/75 max-w-xl">
              {hasHandles
                ? "You have saved handles ready—click Sync All in the top bar to fetch live statistics."
                : "Link LeetCode, Codeforces, CodeChef, GeeksforGeeks, or GitHub—or load a sample developer profile right now."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab("platforms")}
              className="apple-btn-dark px-5 py-2.5 text-xs"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Connect Platforms</span>
            </button>
            <button
              type="button"
              disabled={isSyncing}
              onClick={loadSampleProfile}
              className="apple-btn-secondary px-5 py-2.5 text-xs"
            >
              <Zap className="w-3.5 h-3.5 text-[#0071e3]" />
              <span>Load Sample Profile</span>
            </button>
          </div>
        </div>
      )}

      {/* Top KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="apple-card apple-card-hover p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#6e6e73]">
            <span>Total Solved</span>
            <span className="w-8 h-8 rounded-full bg-[#f3e8ff] text-[#6d28d9] flex items-center justify-center">
              <Target className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-bold font-mono-num text-[#1d1d1f] mt-3">
            {statsSummary.hasAnyData ? statsSummary.totalSolved.toLocaleString() : "—"}
          </div>
          <div className="text-[11px] text-[#86868b] mt-1">
            LC {leetcode?.totalSolved || 0} · CF {codeforces?.problemsSolvedFromFetchedSubmissions || 0} · CC {codechef?.totalSolved || 0} · GFG {gfg?.totalSolved || 0}
          </div>
        </div>

        <div className="apple-card apple-card-hover p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#6e6e73]">
            <span>Current Streak</span>
            <span className="w-8 h-8 rounded-full bg-[#fef3c7] text-[#b45309] flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-bold font-mono-num text-[#1d1d1f] mt-3">
            {statsSummary.hasAnyData ? `${statsSummary.streak}d` : "—"}
          </div>
          <div className="text-[11px] text-[#86868b] mt-1">
            {statsSummary.hasAnyData
              ? `Best ${statsSummary.maxStreak}d · ${statsSummary.activeDays} active days`
              : "Merged across connected platforms"}
          </div>
        </div>

        <div className="apple-card apple-card-hover p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#6e6e73]">
            <span>Contest Rating</span>
            <span className="w-8 h-8 rounded-full bg-[#e0f2fe] text-[#0369a1] flex items-center justify-center">
              <Trophy className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-bold font-mono-num text-[#1d1d1f] mt-3">
            {codeforces?.rating
              ? codeforces.rating.toLocaleString()
              : leetcode?.contestRating
              ? Math.round(leetcode.contestRating).toLocaleString()
              : codechef?.rating
              ? codechef.rating.toLocaleString()
              : "—"}
          </div>
          <div className="text-[11px] text-[#86868b] mt-1">
            {statsSummary.totalContests} rated contest{statsSummary.totalContests === 1 ? "" : "s"}
          </div>
        </div>

        <div className="apple-card apple-card-hover p-5">
          <div className="flex items-center justify-between text-xs font-medium text-[#6e6e73]">
            <span>Consistency</span>
            <span className="w-8 h-8 rounded-full bg-[#e8f8ee] text-[#0d6832] flex items-center justify-center">
              <Zap className="w-4 h-4" />
            </span>
          </div>
          <div className="flex items-baseline justify-between mt-3">
            <div className="text-3xl font-bold font-mono-num text-[#1d1d1f]">
              {statsSummary.consistencyScore !== null ? `${statsSummary.consistencyScore}` : "—"}
              {statsSummary.consistencyScore !== null && (
                <span className="text-base font-medium text-[#86868b]">/100</span>
              )}
            </div>
            <span className="text-[11px] font-mono-num text-[#6e6e73]">
              Today {statsSummary.todaySubmissions}/{dailyGoal}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#f0f0f3] mt-2.5 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#34c759] transition-all duration-500"
              style={{ width: `${goalPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Weekly Chart + Platform Breakdown */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-7 apple-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-[#1d1d1f]">Weekly Coding Velocity</h3>
              <p className="text-xs text-[#6e6e73]">Submissions &amp; commits over the past 7 days</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("analytics")}
              className="text-xs font-semibold text-[#0071e3] hover:underline inline-flex items-center gap-1"
            >
              <span>Analytics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklySeries} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <defs>
                  <linearGradient id="appleBlueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0071e3" stopOpacity={0.28} />
                    <stop offset="100%" stopColor="#0071e3" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" vertical={false} />
                <XAxis dataKey="label" stroke="#86868b" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#86868b" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderColor: "rgba(0,0,0,0.08)",
                    borderRadius: "14px",
                    fontSize: "12px",
                    color: "#1d1d1f",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="submissions"
                  stroke="#0071e3"
                  strokeWidth={2.5}
                  fill="url(#appleBlueGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-5 apple-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-[#1d1d1f]">Platforms</h3>
            <button
              type="button"
              onClick={() => setActiveTab("platforms")}
              className="text-xs font-semibold text-[#0071e3] hover:underline inline-flex items-center gap-1"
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
                className="w-full text-left flex items-center justify-between p-3 rounded-2xl bg-[#f5f5f7] hover:bg-[#ebebef] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                    <PlatformIcon platform={p.key} size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#1d1d1f] flex items-center gap-1.5">
                      <span>{p.name}</span>
                      {p.handle && (
                        <span className="font-mono-num text-[11px] text-[#86868b] truncate">
                          @{p.handle}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#6e6e73] truncate">{p.secondary}</div>
                  </div>
                </div>
                <span
                  className={`text-xs font-mono-num font-semibold shrink-0 ${
                    p.connected ? "text-[#1d1d1f]" : "text-[#86868b]"
                  }`}
                >
                  {p.primary}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="apple-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-[#1d1d1f]">365-Day Coding Activity</h3>
            <p className="text-xs text-[#6e6e73]">
              {statsSummary.totalSubmissions.toLocaleString()} total submissions &amp; contributions aggregated
            </p>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("activity")}
            className="text-xs font-semibold text-[#0071e3] hover:underline inline-flex items-center gap-1"
          >
            <span>Activity Log</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <Heatmap activity={mergedActivity} />
      </div>

      {/* Bottom Row: AI Suggestions + Skill Distribution + Recent + Contests */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-[26px] bg-[#4a0057] text-white p-6 shadow-[0_10px_30px_rgba(74,0,87,0.18)]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#f9e076]" />
                <h3 className="text-sm font-bold">AI Coach Suggestions</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("coach")}
                className="text-xs font-semibold text-purple-200 hover:text-white"
              >
                Open Coach →
              </button>
            </div>
            {!coachAnalysis.hasData ? (
              <p className="text-xs text-purple-100/80 leading-relaxed">
                Connect at least one platform to generate data-grounded topic diagnostics and daily practice targets.
              </p>
            ) : (
              <div className="space-y-2.5">
                {coachAnalysis.insights.slice(0, 3).map((ins) => (
                  <div key={ins.title} className="rounded-2xl bg-white/10 p-3.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span>{ins.title}</span>
                      <span className="font-mono-num text-[11px] text-[#f9e076]">{ins.metric}</span>
                    </div>
                    <p className="text-[11px] text-purple-100/80 mt-1 leading-relaxed">{ins.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="apple-card p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[#1d1d1f]">Skill Distribution</h3>
              <span className="text-[11px] font-mono-num text-[#86868b]">Top Topics</span>
            </div>
            {!skillDistribution.length ? (
              <p className="text-xs text-[#86868b]">Sync LeetCode or Codeforces to inspect topic distribution.</p>
            ) : (
              <div className="space-y-3">
                {skillDistribution.slice(0, 5).map((s) => {
                  const maxVal = skillDistribution[0]?.solved || 1;
                  const pct = Math.round((s.solved / maxVal) * 100);
                  return (
                    <div key={s.topic} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[#1d1d1f]">{s.topic}</span>
                        <span className="font-mono-num text-[#6e6e73]">{s.solved}</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#f0f0f3] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#0071e3]"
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

        <div className="lg:col-span-7 space-y-5">
          <div className="apple-card p-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-[#1d1d1f]">Recent Submissions</h3>
              <button
                type="button"
                onClick={() => setActiveTab("activity")}
                className="text-xs font-semibold text-[#0071e3] hover:underline"
              >
                View All →
              </button>
            </div>
            {!recentSubmissions.length ? (
              <p className="text-xs text-[#86868b] py-4">
                No recent submissions loaded yet. Sync LeetCode, Codeforces, or GeeksforGeeks to view your feed.
              </p>
            ) : (
              <div className="divide-y divide-black/[0.06]">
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
                          className="text-xs font-semibold text-[#1d1d1f] hover:text-[#0071e3] truncate block"
                        >
                          {sub.title}
                        </a>
                        <div className="text-[11px] text-[#86868b]">
                          {sub.platform} · {sub.meta}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-mono-num px-2.5 py-0.5 rounded-full font-medium shrink-0 ${
                        sub.verdict === "Accepted" || sub.verdict === "Solved"
                          ? "bg-[#e8f8ee] text-[#0d6832]"
                          : "bg-[#f5f5f7] text-[#6e6e73]"
                      }`}
                    >
                      {sub.verdict}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="apple-card p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#0071e3]" />
                <h3 className="text-sm font-bold text-[#1d1d1f]">Upcoming Contests</h3>
              </div>
              <span className="text-[11px] font-mono-num text-[#86868b]">Live Schedule</span>
            </div>
            {!upcomingContests.length ? (
              <p className="text-xs text-[#86868b]">No upcoming contests available right now.</p>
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
                      className="rounded-2xl bg-[#f5f5f7] hover:bg-[#ebebef] p-4 transition-colors block"
                    >
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-semibold text-[#1d1d1f]">{c.platform}</span>
                        <span className="font-mono-num text-[#0071e3] inline-flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3" />
                          {days > 0 ? `${days}d ${hrs}h` : `${hrs}h`}
                        </span>
                      </div>
                      <div className="text-xs font-semibold text-[#1d1d1f] truncate">{c.name}</div>
                      <div className="text-[11px] text-[#6e6e73] mt-1 flex items-center justify-between">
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
