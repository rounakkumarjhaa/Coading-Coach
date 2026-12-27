import React from "react";
import {
  RefreshCw,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  Zap,
  Clock
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { PLATFORM_META } from "../services/api.js";
import { PlatformIcon } from "../components/PlatformIcon.jsx";

function formatRelativeTime(iso) {
  if (!iso) return "Never synced";
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
  if (diffSec < 60) return "Synced just now";
  if (diffSec < 3600) return `Synced ${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `Synced ${Math.floor(diffSec / 3600)}h ago`;
  return `Synced ${new Date(iso).toLocaleDateString()}`;
}

export function PlatformsPage() {
  const {
    handles,
    updateHandle,
    platformsData,
    platformStatus,
    syncSinglePlatform,
    syncAllPlatforms,
    loadSampleProfile,
    clearAllPlatforms,
    isSyncing
  } = useApp();

  const orderedKeys = ["leetcode", "codechef", "codeforces", "gfg", "github"];

  const renderPlatformStats = (key, data) => {
    if (!data) {
      return (
        <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4 text-center text-xs text-[var(--text-muted)]">
          Enter your {PLATFORM_META[key].name} username and sync to load live stats.
        </div>
      );
    }

    if (key === "leetcode") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-3">
              <div className="text-[11px] text-[var(--text-muted)]">Solved</div>
              <div className="text-xl font-bold font-mono-num mt-0.5">{data.totalSolved.toLocaleString()}</div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-3">
              <div className="text-[11px] text-[var(--text-muted)]">Rating</div>
              <div className="text-xl font-bold font-mono-num mt-0.5">
                {data.contestRating ? Math.round(data.contestRating).toLocaleString() : "Unrated"}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-emerald-500/15 py-1.5 px-2">
              <div className="text-[10px] font-semibold text-emerald-500">Easy</div>
              <div className="text-xs font-mono-num font-bold">{data.easy}</div>
            </div>
            <div className="rounded-xl bg-amber-500/15 py-1.5 px-2">
              <div className="text-[10px] font-semibold text-amber-500">Medium</div>
              <div className="text-xs font-mono-num font-bold">{data.medium}</div>
            </div>
            <div className="rounded-xl bg-rose-500/15 py-1.5 px-2">
              <div className="text-[10px] font-semibold text-rose-500">Hard</div>
              <div className="text-xs font-mono-num font-bold">{data.hard}</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>Contests: <strong className="font-mono-num text-[var(--text-primary)]">{data.contestsParticipated || 0}</strong></span>
            <span>Global: <strong className="font-mono-num text-[var(--text-primary)]">{data.globalRanking ? `#${data.globalRanking.toLocaleString()}` : "—"}</strong></span>
          </div>
        </div>
      );
    }

    if (key === "codeforces") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-3">
              <div className="text-[11px] text-[var(--text-muted)]">Rating</div>
              <div className="text-xl font-bold font-mono-num mt-0.5">{(data.rating || 0).toLocaleString()}</div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-3">
              <div className="text-[11px] text-[var(--text-muted)]">Solved</div>
              <div className="text-xl font-bold font-mono-num mt-0.5">{(data.problemsSolvedFromFetchedSubmissions || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-xl bg-sky-500/15 p-2">
              <div className="text-sky-500">Rank</div>
              <div className="font-semibold capitalize truncate">{data.rank || "unrated"}</div>
            </div>
            <div className="rounded-xl bg-[var(--bg-subtle)] p-2">
              <div className="text-[var(--text-muted)]">Peak</div>
              <div className="font-mono-num font-semibold">{data.maxRating || 0}</div>
            </div>
            <div className="rounded-xl bg-[var(--bg-subtle)] p-2">
              <div className="text-[var(--text-muted)]">Best</div>
              <div className="font-mono-num font-semibold">{data.bestRank ? `#${data.bestRank}` : "—"}</div>
            </div>
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            Contests Participated: <strong className="font-mono-num text-[var(--text-primary)]">{data.contestsParticipated || 0}</strong>
          </div>
        </div>
      );
    }

    if (key === "codechef") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-3">
              <div className="text-[11px] text-[var(--text-muted)]">Rating</div>
              <div className="text-xl font-bold font-mono-num mt-0.5">
                {data.rating || 0} <span className="text-xs text-indigo-400">{data.stars ? `${data.stars}★` : ""}</span>
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-3">
              <div className="text-[11px] text-[var(--text-muted)]">Solved</div>
              <div className="text-xl font-bold font-mono-num mt-0.5">{(data.totalSolved || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-xl bg-violet-500/15 p-2">
              <div className="text-violet-400">Division</div>
              <div className="font-mono-num font-semibold">{data.division || "—"}</div>
            </div>
            <div className="rounded-xl bg-[var(--bg-subtle)] p-2">
              <div className="text-[var(--text-muted)]">Global</div>
              <div className="font-mono-num font-semibold">{data.globalRank || "—"}</div>
            </div>
            <div className="rounded-xl bg-[var(--bg-subtle)] p-2">
              <div className="text-[var(--text-muted)]">Peak</div>
              <div className="font-mono-num font-semibold">{data.highestRating || data.rating || 0}</div>
            </div>
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            Contests: <strong className="font-mono-num text-[var(--text-primary)]">{data.contestsParticipated || 0}</strong> · Best:{" "}
            <strong className="font-mono-num text-[var(--text-primary)]">{data.bestRank ? `#${data.bestRank}` : "—"}</strong>
          </div>
        </div>
      );
    }

    if (key === "gfg") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-3">
              <div className="text-[11px] text-[var(--text-muted)]">Solved</div>
              <div className="text-xl font-bold font-mono-num mt-0.5">{(data.totalSolved || 0).toLocaleString()}</div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-3">
              <div className="text-[11px] text-[var(--text-muted)]">Score</div>
              <div className="text-xl font-bold font-mono-num mt-0.5">{(data.codingScore || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-xl bg-emerald-500/15 p-2">
              <div className="text-emerald-500">Streak</div>
              <div className="font-mono-num font-semibold">{data.currentStreak || 0}d</div>
            </div>
            <div className="rounded-xl bg-[var(--bg-subtle)] p-2">
              <div className="text-[var(--text-muted)]">Longest</div>
              <div className="font-mono-num font-semibold">{data.longestStreak || 0}d</div>
            </div>
            <div className="rounded-xl bg-[var(--bg-subtle)] p-2">
              <div className="text-[var(--text-muted)]">Monthly</div>
              <div className="font-mono-num font-semibold">{data.monthlyScore || 0}</div>
            </div>
          </div>
        </div>
      );
    }

    if (key === "github") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-3">
              <div className="text-[11px] text-[var(--text-muted)]">Stars</div>
              <div className="text-xl font-bold font-mono-num mt-0.5">{(data.totalStars || 0).toLocaleString()}</div>
            </div>
            <div className="rounded-2xl bg-[var(--bg-subtle)] p-3">
              <div className="text-[11px] text-[var(--text-muted)]">Repos</div>
              <div className="text-xl font-bold font-mono-num mt-0.5">{(data.publicRepos || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.topLanguages?.length ? (
              data.topLanguages.slice(0, 4).map((l) => (
                <span key={l.name} className="text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--bg-subtle)] font-medium">
                  {l.name}
                </span>
              ))
            ) : (
              <span className="text-[11px] text-[var(--text-muted)]">No language tags</span>
            )}
          </div>
          <div className="text-[11px] text-[var(--text-muted)]">
            Followers: <strong className="font-mono-num text-[var(--text-primary)]">{(data.followers || 0).toLocaleString()}</strong> · Forks:{" "}
            <strong className="font-mono-num text-[var(--text-primary)]">{(data.totalForks || 0).toLocaleString()}</strong>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Connected Platforms</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Paste any username or profile URL — handles sync to your Supabase database when signed in.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button type="button" disabled={isSyncing} onClick={loadSampleProfile} className="pro-btn-secondary px-4 py-2 text-xs">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>Load Sample</span>
          </button>
          <button type="button" onClick={clearAllPlatforms} className="pro-btn-secondary px-4 py-2 text-xs text-rose-500">
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
          <button type="button" disabled={isSyncing} onClick={() => syncAllPlatforms()} className="pro-btn-primary px-5 py-2 text-xs">
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
            <span>{isSyncing ? "Syncing..." : "Sync All"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {orderedKeys.map((key) => {
          const meta = PLATFORM_META[key];
          const data = platformsData[key];
          const statusObj = platformStatus[key] || { status: "idle", error: null, syncedAt: null };
          const handleVal = handles[key] || "";

          const badge =
            statusObj.status === "syncing" ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500">
                <Loader2 className="w-3 h-3 animate-spin" /> Syncing
              </span>
            ) : statusObj.status === "error" ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-500">
                <AlertCircle className="w-3 h-3" /> Error
              </span>
            ) : data ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500">
                <CheckCircle2 className="w-3 h-3" /> Connected
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                Disconnected
              </span>
            );

          return (
            <article key={key} className="pro-card pro-card-hover p-6 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] flex items-center justify-center shrink-0">
                      <PlatformIcon platform={key} size={22} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold">{meta.name}</h3>
                      <p className="text-xs font-mono-num text-[var(--text-muted)] truncate">
                        {data?.username ? `@${data.username}` : handleVal ? `@${handleVal}` : "No handle set"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {badge}
                    {handleVal && (
                      <a
                        href={meta.profileUrl(handleVal)}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-full bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={handleVal}
                    onChange={(e) => updateHandle(key, e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && syncSinglePlatform(key)}
                    placeholder={meta.placeholder}
                    spellCheck={false}
                    className="pro-input flex-1 min-w-0 px-3.5 py-2 text-xs"
                  />
                  <button
                    type="button"
                    disabled={!handleVal || statusObj.status === "syncing"}
                    onClick={() => syncSinglePlatform(key)}
                    className="pro-btn-secondary px-4 py-2 text-xs shrink-0 disabled:opacity-40"
                  >
                    Sync
                  </button>
                </div>

                {statusObj.status === "error" && statusObj.error && (
                  <div className="text-[11px] text-rose-500 bg-rose-500/10 border border-rose-500/20 rounded-xl px-3 py-2">
                    {statusObj.error}
                  </div>
                )}

                {renderPlatformStats(key, data)}
              </div>

              <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between text-[11px] text-[var(--text-muted)] font-mono-num">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  {formatRelativeTime(statusObj.syncedAt)}
                </span>
                <span>{meta.short} API</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
