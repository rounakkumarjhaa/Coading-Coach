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
        <div className="rounded-lg border border-dashed border-white/[0.08] bg-white/[0.01] p-4 text-center text-xs text-zinc-500">
          Enter your {PLATFORM_META[key].name} username above and sync to inspect live stats.
        </div>
      );
    }

    if (key === "leetcode") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <div className="text-[11px] text-zinc-500">Problems Solved</div>
              <div className="text-lg font-bold font-mono-num text-white mt-0.5">{data.totalSolved.toLocaleString()}</div>
            </div>
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <div className="text-[11px] text-zinc-500">Contest Rating</div>
              <div className="text-lg font-bold font-mono-num text-white mt-0.5">
                {data.contestRating ? Math.round(data.contestRating).toLocaleString() : "Unrated"}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-md bg-emerald-500/10 border border-emerald-500/20 py-1.5 px-2">
              <div className="text-[10px] text-emerald-300">Easy</div>
              <div className="text-xs font-mono-num font-semibold text-white">{data.easy}</div>
            </div>
            <div className="rounded-md bg-amber-500/10 border border-amber-500/20 py-1.5 px-2">
              <div className="text-[10px] text-amber-300">Medium</div>
              <div className="text-xs font-mono-num font-semibold text-white">{data.medium}</div>
            </div>
            <div className="rounded-md bg-rose-500/10 border border-rose-500/20 py-1.5 px-2">
              <div className="text-[10px] text-rose-300">Hard</div>
              <div className="text-xs font-mono-num font-semibold text-white">{data.hard}</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1">
            <span>Contests: <strong className="font-mono-num text-zinc-200">{data.contestsParticipated || 0}</strong></span>
            <span>Global Rank: <strong className="font-mono-num text-zinc-200">{data.globalRanking ? `#${data.globalRanking.toLocaleString()}` : "—"}</strong></span>
          </div>
        </div>
      );
    }

    if (key === "codeforces") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <div className="text-[11px] text-zinc-500">Current Rating</div>
              <div className="text-lg font-bold font-mono-num text-white mt-0.5">{(data.rating || 0).toLocaleString()}</div>
            </div>
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <div className="text-[11px] text-zinc-500">Unique Solved</div>
              <div className="text-lg font-bold font-mono-num text-white mt-0.5">{(data.problemsSolvedFromFetchedSubmissions || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-md bg-white/[0.025] border border-white/[0.06] p-2">
              <div className="text-zinc-500">Rank</div>
              <div className="font-medium text-blue-300 capitalize truncate">{data.rank || "unrated"}</div>
            </div>
            <div className="rounded-md bg-white/[0.025] border border-white/[0.06] p-2">
              <div className="text-zinc-500">Peak</div>
              <div className="font-mono-num text-zinc-200">{data.maxRating || 0}</div>
            </div>
            <div className="rounded-md bg-white/[0.025] border border-white/[0.06] p-2">
              <div className="text-zinc-500">Best Rank</div>
              <div className="font-mono-num text-zinc-200">{data.bestRank ? `#${data.bestRank}` : "—"}</div>
            </div>
          </div>
          <div className="text-[11px] text-zinc-400">
            Contests Participated: <strong className="font-mono-num text-zinc-200">{data.contestsParticipated || 0}</strong>
          </div>
        </div>
      );
    }

    if (key === "codechef") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <div className="text-[11px] text-zinc-500">Rating & Tier</div>
              <div className="text-lg font-bold font-mono-num text-white mt-0.5">
                {data.rating || 0} <span className="text-xs text-violet-300">{data.stars ? `${data.stars}★` : ""}</span>
              </div>
            </div>
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <div className="text-[11px] text-zinc-500">Problems Solved</div>
              <div className="text-lg font-bold font-mono-num text-white mt-0.5">{(data.totalSolved || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-md bg-white/[0.025] border border-white/[0.06] p-2">
              <div className="text-zinc-500">Division</div>
              <div className="font-mono-num text-zinc-200">{data.division || "—"}</div>
            </div>
            <div className="rounded-md bg-white/[0.025] border border-white/[0.06] p-2">
              <div className="text-zinc-500">Global</div>
              <div className="font-mono-num text-zinc-200">{data.globalRank || "—"}</div>
            </div>
            <div className="rounded-md bg-white/[0.025] border border-white/[0.06] p-2">
              <div className="text-zinc-500">Peak</div>
              <div className="font-mono-num text-zinc-200">{data.highestRating || data.rating || 0}</div>
            </div>
          </div>
          <div className="text-[11px] text-zinc-400">
            Contests: <strong className="font-mono-num text-zinc-200">{data.contestsParticipated || 0}</strong> · Best Rank:{" "}
            <strong className="font-mono-num text-zinc-200">{data.bestRank ? `#${data.bestRank}` : "—"}</strong>
          </div>
        </div>
      );
    }

    if (key === "gfg") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <div className="text-[11px] text-zinc-500">Problems Solved</div>
              <div className="text-lg font-bold font-mono-num text-white mt-0.5">{(data.totalSolved || 0).toLocaleString()}</div>
            </div>
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <div className="text-[11px] text-zinc-500">Coding Score</div>
              <div className="text-lg font-bold font-mono-num text-white mt-0.5">{(data.codingScore || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-md bg-white/[0.025] border border-white/[0.06] p-2">
              <div className="text-zinc-500">POD Streak</div>
              <div className="font-mono-num text-emerald-300">{data.currentStreak || 0}d</div>
            </div>
            <div className="rounded-md bg-white/[0.025] border border-white/[0.06] p-2">
              <div className="text-zinc-500">Longest</div>
              <div className="font-mono-num text-zinc-200">{data.longestStreak || 0}d</div>
            </div>
            <div className="rounded-md bg-white/[0.025] border border-white/[0.06] p-2">
              <div className="text-zinc-500">Monthly</div>
              <div className="font-mono-num text-zinc-200">{data.monthlyScore || 0}</div>
            </div>
          </div>
          {data.instituteName && (
            <div className="text-[11px] text-zinc-400 truncate">
              Institute: <span className="text-zinc-200">{data.instituteName}</span> {data.instituteRank ? `(#${data.instituteRank})` : ""}
            </div>
          )}
        </div>
      );
    }

    if (key === "github") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <div className="text-[11px] text-zinc-500">Total Stars</div>
              <div className="text-lg font-bold font-mono-num text-white mt-0.5">{(data.totalStars || 0).toLocaleString()}</div>
            </div>
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-3">
              <div className="text-[11px] text-zinc-500">Public Repos</div>
              <div className="text-lg font-bold font-mono-num text-white mt-0.5">{(data.publicRepos || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.topLanguages?.length ? (
              data.topLanguages.slice(0, 4).map((l) => (
                <span key={l.name} className="text-[11px] px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-zinc-300">
                  {l.name}
                </span>
              ))
            ) : (
              <span className="text-[11px] text-zinc-500">No language tags available</span>
            )}
          </div>
          <div className="text-[11px] text-zinc-400">
            Followers: <strong className="font-mono-num text-zinc-200">{(data.followers || 0).toLocaleString()}</strong> · Forks:{" "}
            <strong className="font-mono-num text-zinc-200">{(data.totalForks || 0).toLocaleString()}</strong>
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
          <h2 className="text-lg font-semibold text-white tracking-tight">Connected Coding Platforms</h2>
          <p className="text-xs text-zinc-400 mt-1">
            Paste any username or profile URL—handles auto-extract and persist locally across sessions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isSyncing}
            onClick={loadSampleProfile}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-xs font-medium text-zinc-200 transition-colors"
          >
            <Zap className="w-3.5 h-3.5 text-violet-400" />
            <span>Load Sample</span>
          </button>

          <button
            type="button"
            onClick={clearAllPlatforms}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-rose-500/15 hover:border-rose-500/30 text-xs font-medium text-zinc-300 hover:text-rose-200 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>

          <button
            type="button"
            disabled={isSyncing}
            onClick={() => syncAllPlatforms()}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-zinc-200 disabled:opacity-60 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? "animate-spin" : ""}`} />
            <span>{isSyncing ? "Syncing All..." : "Sync All Platforms"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {orderedKeys.map((key) => {
          const meta = PLATFORM_META[key];
          const data = platformsData[key];
          const statusObj = platformStatus[key] || { status: "idle", error: null, syncedAt: null };
          const handleVal = handles[key] || "";

          const badge =
            statusObj.status === "syncing" ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-mono-num px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/25 text-amber-300">
                <Loader2 className="w-3 h-3 animate-spin" />
                Syncing
              </span>
            ) : statusObj.status === "error" ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-mono-num px-2 py-0.5 rounded bg-rose-500/10 border border-rose-500/25 text-rose-300">
                <AlertCircle className="w-3 h-3" />
                Error
              </span>
            ) : data ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-mono-num px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
                <CheckCircle2 className="w-3 h-3" />
                Connected
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-mono-num px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-zinc-500">
                Disconnected
              </span>
            );

          return (
            <article key={key} className="rc-surface rc-surface-hover rounded-xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center shrink-0">
                      <PlatformIcon platform={key} size={20} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-white">{meta.name}</h3>
                      <p className="text-xs font-mono-num text-zinc-400 truncate">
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
                        title={`Open ${meta.name} profile`}
                        className="p-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Inline Handle Input + Single Sync */}
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={handleVal}
                    onChange={(e) => updateHandle(key, e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && syncSinglePlatform(key)}
                    placeholder={meta.placeholder}
                    spellCheck={false}
                    className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-white/[0.09] bg-[#090a0e] text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-violet-500/60"
                  />
                  <button
                    type="button"
                    disabled={!handleVal || statusObj.status === "syncing"}
                    onClick={() => syncSinglePlatform(key)}
                    className="px-3 py-2 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.09] disabled:opacity-40 text-xs font-medium text-zinc-200 transition-colors shrink-0"
                  >
                    Sync
                  </button>
                </div>

                {statusObj.status === "error" && statusObj.error && (
                  <div className="text-[11px] text-rose-300 bg-rose-500/10 border border-rose-500/20 rounded-lg px-3 py-2">
                    {statusObj.error}
                  </div>
                )}

                {renderPlatformStats(key, data)}
              </div>

              <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-zinc-500 font-mono-num">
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
