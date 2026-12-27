import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Flame,
  RefreshCw,
  Share2,
  ShieldCheck,
  Sparkles,
  Sun,
  Moon,
  Trophy,
  Zap,
  AlertCircle
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo } from "../components/BrandLogo.jsx";
import { PlatformIcon } from "../components/PlatformIcon.jsx";
import { Heatmap } from "../components/Heatmap.jsx";
import { PLATFORM_META, fetchPlatformProfile } from "../services/api.js";
import { loadPublicProfileBySlug } from "../services/database.js";
import {
  expandSnapshotToPlatformsData,
  parseShareRoute
} from "../utils/share.js";
import {
  buildWeeklySeries,
  computeActivityStats,
  mergeActivityMaps
} from "../utils/analytics.js";

const PLATFORM_KEYS = ["leetcode", "codeforces", "codechef", "gfg", "github"];

export function PublicProfilePage() {
  const { navigateTo, theme, toggleTheme, setShareModalOpen } = useApp();

  const [hash, setHash] = useState(() => window.location.hash);
  const parsed = useMemo(() => parseShareRoute(hash), [hash]);

  const [profileInfo, setProfileInfo] = useState({
    name: "Developer",
    bio: "",
    avatar: "",
    slug: ""
  });
  const [linkedHandles, setLinkedHandles] = useState({});
  const [dataMap, setDataMap] = useState({});
  const [snapshotSummary, setSnapshotSummary] = useState(null);
  const [sourceMode, setSourceMode] = useState("loading"); // loading | live | snapshot | supabase | error | empty
  const [errorMsg, setErrorMsg] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const fetchLiveForHandles = async (targetHandles, fallbackMap = {}) => {
    const keys = PLATFORM_KEYS.filter((k) => Boolean(targetHandles[k]));
    if (!keys.length) return { liveCount: 0, nextMap: fallbackMap };

    const results = await Promise.all(
      keys.map(async (k) => {
        try {
          const data = await fetchPlatformProfile(k, targetHandles[k]);
          return { key: k, ok: true, data };
        } catch {
          return { key: k, ok: false };
        }
      })
    );

    const nextMap = { ...fallbackMap };
    let liveCount = 0;
    for (const r of results) {
      if (r.ok && r.data) {
        nextMap[r.key] = r.data;
        liveCount++;
      }
    }
    return { liveCount, nextMap };
  };

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!parsed) {
        setSourceMode("empty");
        return;
      }

      setErrorMsg("");
      setSourceMode("loading");

      if (parsed.mode === "slug") {
        const res = await loadPublicProfileBySlug(parsed.slug);
        if (cancelled) return;
        if (!res.ok) {
          setErrorMsg(res.error || "Could not load this public profile.");
          setSourceMode("error");
          return;
        }
        const { profile, handles, snapshots } = res.data;
        setProfileInfo({
          name: profile.full_name || parsed.slug,
          bio: profile.bio || "",
          avatar: profile.avatar_url || "",
          slug: profile.share_slug || parsed.slug
        });
        setLinkedHandles(handles || {});
        setDataMap(snapshots || {});
        setSourceMode(Object.keys(snapshots || {}).length ? "supabase" : "live");

        // Try refreshing live numbers if backend API is reachable
        const { liveCount, nextMap } = await fetchLiveForHandles(handles || {}, snapshots || {});
        if (!cancelled && liveCount > 0) {
          setDataMap(nextMap);
          setSourceMode("live");
        }
        return;
      }

      // Query / portable self-contained share URL
      const h = parsed.handles || {};
      setProfileInfo({
        name: parsed.name || "Developer",
        bio: parsed.bio || "",
        avatar: "",
        slug: ""
      });
      setLinkedHandles(h);
      setSnapshotSummary(parsed.summary || null);

      const expanded = expandSnapshotToPlatformsData(parsed.snapshot, h);
      const hasHandles = PLATFORM_KEYS.some((k) => Boolean(h[k]));
      const hasSnapshot = Object.keys(expanded).length > 0 || Boolean(parsed.summary);

      if (!hasHandles && !hasSnapshot) {
        setSourceMode("empty");
        return;
      }

      if (hasSnapshot) {
        setDataMap(expanded);
        setSourceMode("snapshot");
      }

      if (hasHandles) {
        const { liveCount, nextMap } = await fetchLiveForHandles(h, expanded);
        if (!cancelled && liveCount > 0) {
          setDataMap(nextMap);
          setSourceMode("live");
        } else if (!cancelled && !hasSnapshot) {
          setSourceMode("handles-only");
        }
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [parsed]);

  const handleRefresh = async () => {
    setRefreshing(true);
    const { liveCount, nextMap } = await fetchLiveForHandles(linkedHandles, dataMap);
    if (liveCount > 0) {
      setDataMap(nextMap);
      setSourceMode("live");
    }
    setRefreshing(false);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setToast(true);
      setTimeout(() => setCopied(false), 2000);
      setTimeout(() => setToast(false), 2400);
    } catch {}
  };

  const stats = useMemo(() => {
    const { leetcode, codeforces, codechef, gfg, github } = dataMap;
    const computedSolved =
      (leetcode?.totalSolved || 0) +
      (codeforces?.problemsSolvedFromFetchedSubmissions || 0) +
      (codechef?.totalSolved || 0) +
      (gfg?.totalSolved || 0);

    const computedContests =
      (leetcode?.contestsParticipated || 0) +
      (codeforces?.contestsParticipated || 0) +
      (codechef?.contestsParticipated || 0);

    const mergedActivity = mergeActivityMaps(
      leetcode?.activity,
      codeforces?.activity,
      codechef?.activity,
      github?.activity
    );
    const activityStats = computeActivityStats(mergedActivity);
    const weeklySeries = buildWeeklySeries(mergedActivity);

    const totalSolved = computedSolved || snapshotSummary?.ts || 0;
    const totalContests = computedContests || snapshotSummary?.tc || 0;
    const streak = activityStats.streak || snapshotSummary?.sk || 0;
    const activeDays = activityStats.activeDays || snapshotSummary?.ad || 0;
    const hasActivity = Object.keys(mergedActivity).length > 0;
    const score =
      snapshotSummary?.cs ??
      (totalSolved > 0 || activeDays > 0
        ? Math.min(100, Math.round(activeDays * 0.25 + streak * 3.5 + Math.min(totalSolved * 0.05, 30) + totalContests * 0.5))
        : null);

    return { totalSolved, totalContests, streak, activeDays, score, mergedActivity, weeklySeries, hasActivity };
  }, [dataMap, snapshotSummary]);

  const activePlatforms = PLATFORM_KEYS.filter((k) => Boolean(linkedHandles[k]));
  const isDark = theme === "dark";

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] relative overflow-x-clip flex flex-col">
      {/* Subtle Slightdrop-inspired ambient radial glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[820px] h-[440px] rounded-full bg-[#2cbb5d]/14 blur-[150px]" />
      </div>

      {/* Top Glass Header */}
      <header className="sticky top-0 z-40 px-4 pt-3">
        <div className="max-w-5xl mx-auto h-14 px-4 sm:px-5 rounded-full pro-glass border border-[var(--border-hairline)] shadow-[0_8px_30px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] flex items-center justify-between gap-3">
          <button type="button" onClick={() => navigateTo("landing")} className="cursor-pointer shrink-0">
            <BrandLogo size={26} />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="w-9 h-9 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] flex items-center justify-center cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            <button
              type="button"
              onClick={handleCopyUrl}
              className="sd-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#2cbb5d]/15 hover:bg-[#2cbb5d]/25 border border-[#2cbb5d]/30 text-xs font-semibold text-[#1a7f37] dark:text-[#39d353] cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? "Copied!" : "Copy Link"}</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo("signin")}
              className="sd-tactile inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2cbb5d] hover:bg-[#39d353] text-[#050a07] font-bold text-xs cursor-pointer"
            >
              <span>Create Yours</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 space-y-6">
        {sourceMode === "loading" && (
          <div className="pro-card p-12 text-center space-y-3">
            <RefreshCw className="w-6 h-6 text-[#2cbb5d] animate-spin mx-auto" />
            <p className="text-sm font-medium text-[var(--text-secondary)]">Loading public developer profile…</p>
          </div>
        )}

        {sourceMode === "error" && (
          <div className="pro-card p-10 text-center space-y-4">
            <AlertCircle className="w-8 h-8 text-rose-500 mx-auto" />
            <div>
              <h2 className="text-xl font-bold">Profile Unavailable</h2>
              <p className="text-sm text-[var(--text-secondary)] mt-1">{errorMsg}</p>
            </div>
            <button
              type="button"
              onClick={() => setShareModalOpen(true)}
              className="pro-btn-secondary px-5 py-2.5 text-xs"
            >
              <Share2 className="w-3.5 h-3.5" /> Create Your Own Share Link
            </button>
          </div>
        )}

        {sourceMode === "empty" && (
          <div className="pro-card p-10 text-center space-y-4">
            <Sparkles className="w-8 h-8 text-[#2cbb5d] mx-auto" />
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">Share your coding progress in one link</h2>
              <p className="text-sm text-[var(--text-secondary)] mt-2 max-w-md mx-auto">
                Add your LeetCode, Codeforces, CodeChef, GFG, or GitHub handles and generate a public link anyone can view instantly.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShareModalOpen(true)}
                className="sd-tactile inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2cbb5d] hover:bg-[#39d353] text-[#050a07] font-bold text-sm cursor-pointer"
              >
                <Share2 className="w-4 h-4" /> Build Shareable Link
              </button>
              <button
                type="button"
                onClick={() => navigateTo("landing")}
                className="pro-btn-secondary px-6 py-3 text-sm"
              >
                Back to Home
              </button>
            </div>
          </div>
        )}

        {["live", "snapshot", "supabase", "handles-only"].includes(sourceMode) && (
          <>
            {/* Profile Hero Banner */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="pro-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden"
            >
              <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#2cbb5d]/14 blur-3xl" />

              <div className="relative flex items-start sm:items-center gap-4 min-w-0">
                {profileInfo.avatar ? (
                  <img
                    src={profileInfo.avatar}
                    alt={profileInfo.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-[#2cbb5d]/30 shrink-0 shadow-lg"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#2cbb5d] to-[#1a7f37] text-[#050a07] border border-[#39d353]/40 shrink-0 shadow-lg flex items-center justify-center text-2xl sm:text-3xl font-extrabold font-display"
                  >
                    {(profileInfo.name || "D")
                      .split(/\s+/)
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((w) => w[0]?.toUpperCase())
                      .join("") || "CC"}
                  </div>
                )}
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight truncate">
                      {profileInfo.name}
                    </h1>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono-num uppercase font-bold px-2.5 py-0.5 rounded-full bg-[#2cbb5d]/15 border border-[#2cbb5d]/30 text-[#1a7f37] dark:text-[#39d353]">
                      <ShieldCheck className="w-3 h-3" />
                      {sourceMode === "live"
                        ? "Live Synced"
                        : sourceMode === "supabase"
                        ? "Saved Snapshot"
                        : sourceMode === "snapshot"
                        ? "Shared Snapshot"
                        : "Public Card"}
                    </span>
                  </div>
                  {profileInfo.bio && (
                    <p className="text-sm text-[var(--text-secondary)] max-w-xl">{profileInfo.bio}</p>
                  )}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {activePlatforms.map((key) => {
                      const meta = PLATFORM_META[key];
                      const handle = linkedHandles[key];
                      return (
                        <a
                          key={key}
                          href={meta.profileUrl(handle)}
                          target="_blank"
                          rel="noreferrer"
                          className="sd-tactile inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] hover:border-[#2cbb5d]/45 text-xs font-medium"
                        >
                          <PlatformIcon platform={key} size={13} />
                          <span className="font-mono-num">@{handle}</span>
                          <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="relative flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleRefresh}
                  disabled={refreshing}
                  className="pro-btn-secondary px-4 py-2 text-xs"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
                  <span>{refreshing ? "Refreshing..." : "Refresh Live"}</span>
                </button>
              </div>
            </motion.section>

            {/* Giant Tabular-Nums KPI Strip (Slightdrop-inspired readability) */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Solved", val: stats.totalSolved.toLocaleString(), icon: Sparkles, color: "text-[#1a7f37] dark:text-[#39d353]" },
                { label: "Contests", val: stats.totalContests.toLocaleString(), icon: Trophy, color: "text-amber-500" },
                { label: "Current Streak", val: `${stats.streak}d`, icon: Flame, color: "text-orange-500" },
                { label: "Consistency", val: stats.score !== null ? `${stats.score}/100` : "—", icon: Zap, color: "text-[#1a7f37] dark:text-[#39d353]" }
              ].map(({ label, val, icon: Icon, color }, idx) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="pro-card p-5"
                >
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-medium">
                    <span>{label}</span>
                    <Icon className={`w-4 h-4 ${color}`} />
                  </div>
                  <div className={`text-3xl sm:text-4xl font-extrabold font-mono-num tracking-tight mt-2 ${color}`}>
                    {val}
                  </div>
                </motion.div>
              ))}
            </section>

            {/* Per-Platform Breakdown Cards */}
            {activePlatforms.length > 0 && (
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {activePlatforms.map((key) => {
                  const meta = PLATFORM_META[key];
                  const handle = linkedHandles[key];
                  const d = dataMap[key];

                  return (
                    <div key={key} className="pro-card pro-card-hover p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0">
                            <PlatformIcon platform={key} size={18} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-bold leading-none">{meta.name}</div>
                            <div className="text-[11px] font-mono-num text-[var(--text-muted)] truncate mt-1">
                              @{handle}
                            </div>
                          </div>
                        </div>
                        <a
                          href={meta.profileUrl(handle)}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-full hover:bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[#2cbb5d]"
                          aria-label={`Open ${meta.name} profile`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      {!d ? (
                        <p className="text-xs text-[var(--text-muted)] py-2">
                          Open live profile or click <strong>Refresh Live</strong> to load detailed stats.
                        </p>
                      ) : key === "leetcode" ? (
                        <div className="space-y-2">
                          <div className="flex items-baseline justify-between">
                            <span className="text-2xl font-bold font-mono-num">{d.totalSolved || 0}</span>
                            <span className="text-[11px] font-mono-num text-[#1a7f37] dark:text-[#39d353]">
                              Rating {d.contestRating || d.rating || "—"}
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-mono-num">
                            <div className="rounded-lg bg-[#2cbb5d]/15 text-[#1a7f37] dark:text-[#39d353] py-1">
                              E: <strong>{d.easySolved || 0}</strong>
                            </div>
                            <div className="rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-300 py-1">
                              M: <strong>{d.mediumSolved || 0}</strong>
                            </div>
                            <div className="rounded-lg bg-rose-500/15 text-rose-500 py-1">
                              H: <strong>{d.hardSolved || 0}</strong>
                            </div>
                          </div>
                        </div>
                      ) : key === "codeforces" ? (
                        <div className="flex items-baseline justify-between">
                          <div>
                            <div className="text-2xl font-bold font-mono-num text-sky-500">{d.rating || "Unrated"}</div>
                            <div className="text-[11px] text-[var(--text-muted)] capitalize">{d.rank || "Codeforces user"}</div>
                          </div>
                          <div className="text-right text-xs font-mono-num">
                            <div className="font-bold">{d.problemsSolvedFromFetchedSubmissions || 0} solved</div>
                            <div className="text-[11px] text-[var(--text-muted)]">{d.contestsParticipated || 0} contests</div>
                          </div>
                        </div>
                      ) : key === "codechef" ? (
                        <div className="flex items-baseline justify-between">
                          <div>
                            <div className="text-2xl font-bold font-mono-num text-amber-500">{d.rating || "—"}</div>
                            <div className="text-[11px] text-[var(--text-muted)]">{d.stars || "CodeChef user"}</div>
                          </div>
                          <div className="text-right text-xs font-mono-num">
                            <div className="font-bold">{d.totalSolved || 0} solved</div>
                            <div className="text-[11px] text-[var(--text-muted)]">{d.contestsParticipated || 0} contests</div>
                          </div>
                        </div>
                      ) : key === "gfg" ? (
                        <div className="flex items-baseline justify-between">
                          <div className="text-2xl font-bold font-mono-num text-[#1a7f37] dark:text-[#39d353]">
                            {d.totalSolved || 0} <span className="text-xs font-medium text-[var(--text-muted)]">solved</span>
                          </div>
                          <div className="text-xs font-mono-num text-[var(--text-secondary)]">
                            Score {d.codingScore || 0}
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-baseline justify-between">
                          <div>
                            <div className="text-2xl font-bold font-mono-num">{d.totalContributions || d.publicRepos || 0}</div>
                            <div className="text-[11px] text-[var(--text-muted)]">
                              {d.totalContributions ? "contributions" : "public repos"}
                            </div>
                          </div>
                          <div className="text-xs font-mono-num text-[var(--text-secondary)]">
                            {d.followers || 0} followers
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </section>
            )}

            {/* Heatmap + Weekly Velocity (shown when live activity exists) */}
            {stats.hasActivity && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <section className="lg:col-span-7 pro-card p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-base font-bold">Submission Heatmap</h2>
                    <span className="text-[11px] font-mono-num text-[#1a7f37] dark:text-[#39d353]">
                      {stats.activeDays} active days
                    </span>
                  </div>
                  <Heatmap activity={stats.mergedActivity} compact />
                </section>

                <section className="lg:col-span-5 pro-card p-6">
                  <h2 className="text-base font-bold mb-1">Weekly Velocity</h2>
                  <p className="text-xs text-[var(--text-muted)] mb-4">Last 7 days combined activity</p>
                  <div className="h-44 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={stats.weeklySeries} margin={{ top: 6, right: 6, left: -24, bottom: 0 }}>
                        <defs>
                          <linearGradient id="pubVelGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#2cbb5d" stopOpacity={0.38} />
                            <stop offset="100%" stopColor="#2cbb5d" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke={isDark ? "rgba(255,255,255,0.06)" : "rgba(15,23,42,0.06)"}
                          vertical={false}
                        />
                        <XAxis dataKey="label" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} interval={0} />
                        <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} allowDecimals={false} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: isDark ? "#0d1018" : "#ffffff",
                            borderColor: isDark ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.08)",
                            borderRadius: "12px",
                            fontSize: "12px"
                          }}
                        />
                        <Area type="monotone" dataKey="submissions" stroke="#2cbb5d" strokeWidth={2.5} fill="url(#pubVelGrad)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </section>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="relative z-10 border-t border-[var(--border-hairline)] py-6 px-4 text-center text-xs text-[var(--text-muted)]">
        Powered by <button type="button" onClick={() => navigateTo("landing")} className="font-semibold text-[#1a7f37] dark:text-[#39d353] hover:underline cursor-pointer">CodingCoach</button> — Share your live coding progress in one link.
      </footer>

      {/* Slightdrop-style floating copy toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#101e33] text-white text-xs font-semibold shadow-xl border border-white/10 inline-flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 text-[#39d353]" /> Shareable link copied!
        </div>
      )}
    </div>
  );
}
