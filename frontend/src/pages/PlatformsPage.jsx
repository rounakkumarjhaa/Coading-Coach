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
        <div className="rounded-2xl border border-dashed border-black/10 bg-[#f5f5f7] p-4 text-center text-xs text-[#6e6e73]">
          Enter your {PLATFORM_META[key].name} username and sync to load live stats.
        </div>
      );
    }

    if (key === "leetcode") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[#f5f5f7] p-3">
              <div className="text-[11px] text-[#6e6e73]">Solved</div>
              <div className="text-xl font-bold font-mono-num text-[#1d1d1f] mt-0.5">{data.totalSolved.toLocaleString()}</div>
            </div>
            <div className="rounded-2xl bg-[#f5f5f7] p-3">
              <div className="text-[11px] text-[#6e6e73]">Rating</div>
              <div className="text-xl font-bold font-mono-num text-[#1d1d1f] mt-0.5">
                {data.contestRating ? Math.round(data.contestRating).toLocaleString() : "Unrated"}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-[#e8f8ee] py-1.5 px-2">
              <div className="text-[10px] font-medium text-[#0d6832]">Easy</div>
              <div className="text-xs font-mono-num font-bold text-[#1d1d1f]">{data.easy}</div>
            </div>
            <div className="rounded-xl bg-[#fef3c7] py-1.5 px-2">
              <div className="text-[10px] font-medium text-[#b45309]">Medium</div>
              <div className="text-xs font-mono-num font-bold text-[#1d1d1f]">{data.medium}</div>
            </div>
            <div className="rounded-xl bg-[#fee2e2] py-1.5 px-2">
              <div className="text-[10px] font-medium text-[#b91c1c]">Hard</div>
              <div className="text-xs font-mono-num font-bold text-[#1d1d1f]">{data.hard}</div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#6e6e73]">
            <span>Contests: <strong className="font-mono-num text-[#1d1d1f]">{data.contestsParticipated || 0}</strong></span>
            <span>Global: <strong className="font-mono-num text-[#1d1d1f]">{data.globalRanking ? `#${data.globalRanking.toLocaleString()}` : "—"}</strong></span>
          </div>
        </div>
      );
    }

    if (key === "codeforces") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[#f5f5f7] p-3">
              <div className="text-[11px] text-[#6e6e73]">Rating</div>
              <div className="text-xl font-bold font-mono-num text-[#1d1d1f] mt-0.5">{(data.rating || 0).toLocaleString()}</div>
            </div>
            <div className="rounded-2xl bg-[#f5f5f7] p-3">
              <div className="text-[11px] text-[#6e6e73]">Solved</div>
              <div className="text-xl font-bold font-mono-num text-[#1d1d1f] mt-0.5">{(data.problemsSolvedFromFetchedSubmissions || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-xl bg-[#e0f2fe] p-2">
              <div className="text-[#0369a1]">Rank</div>
              <div className="font-semibold text-[#1d1d1f] capitalize truncate">{data.rank || "unrated"}</div>
            </div>
            <div className="rounded-xl bg-[#f5f5f7] p-2">
              <div className="text-[#6e6e73]">Peak</div>
              <div className="font-mono-num font-semibold text-[#1d1d1f]">{data.maxRating || 0}</div>
            </div>
            <div className="rounded-xl bg-[#f5f5f7] p-2">
              <div className="text-[#6e6e73]">Best</div>
              <div className="font-mono-num font-semibold text-[#1d1d1f]">{data.bestRank ? `#${data.bestRank}` : "—"}</div>
            </div>
          </div>
          <div className="text-[11px] text-[#6e6e73]">
            Contests Participated: <strong className="font-mono-num text-[#1d1d1f]">{data.contestsParticipated || 0}</strong>
          </div>
        </div>
      );
    }

    if (key === "codechef") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[#f5f5f7] p-3">
              <div className="text-[11px] text-[#6e6e73]">Rating</div>
              <div className="text-xl font-bold font-mono-num text-[#1d1d1f] mt-0.5">
                {data.rating || 0} <span className="text-xs text-[#4a0057]">{data.stars ? `${data.stars}★` : ""}</span>
              </div>
            </div>
            <div className="rounded-2xl bg-[#f5f5f7] p-3">
              <div className="text-[11px] text-[#6e6e73]">Solved</div>
              <div className="text-xl font-bold font-mono-num text-[#1d1d1f] mt-0.5">{(data.totalSolved || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-xl bg-[#f3e8ff] p-2">
              <div className="text-[#6d28d9]">Division</div>
              <div className="font-mono-num font-semibold text-[#1d1d1f]">{data.division || "—"}</div>
            </div>
            <div className="rounded-xl bg-[#f5f5f7] p-2">
              <div className="text-[#6e6e73]">Global</div>
              <div className="font-mono-num font-semibold text-[#1d1d1f]">{data.globalRank || "—"}</div>
            </div>
            <div className="rounded-xl bg-[#f5f5f7] p-2">
              <div className="text-[#6e6e73]">Peak</div>
              <div className="font-mono-num font-semibold text-[#1d1d1f]">{data.highestRating || data.rating || 0}</div>
            </div>
          </div>
          <div className="text-[11px] text-[#6e6e73]">
            Contests: <strong className="font-mono-num text-[#1d1d1f]">{data.contestsParticipated || 0}</strong> · Best:{" "}
            <strong className="font-mono-num text-[#1d1d1f]">{data.bestRank ? `#${data.bestRank}` : "—"}</strong>
          </div>
        </div>
      );
    }

    if (key === "gfg") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[#f5f5f7] p-3">
              <div className="text-[11px] text-[#6e6e73]">Solved</div>
              <div className="text-xl font-bold font-mono-num text-[#1d1d1f] mt-0.5">{(data.totalSolved || 0).toLocaleString()}</div>
            </div>
            <div className="rounded-2xl bg-[#f5f5f7] p-3">
              <div className="text-[11px] text-[#6e6e73]">Score</div>
              <div className="text-xl font-bold font-mono-num text-[#1d1d1f] mt-0.5">{(data.codingScore || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[11px]">
            <div className="rounded-xl bg-[#e8f8ee] p-2">
              <div className="text-[#0d6832]">Streak</div>
              <div className="font-mono-num font-semibold text-[#1d1d1f]">{data.currentStreak || 0}d</div>
            </div>
            <div className="rounded-xl bg-[#f5f5f7] p-2">
              <div className="text-[#6e6e73]">Longest</div>
              <div className="font-mono-num font-semibold text-[#1d1d1f]">{data.longestStreak || 0}d</div>
            </div>
            <div className="rounded-xl bg-[#f5f5f7] p-2">
              <div className="text-[#6e6e73]">Monthly</div>
              <div className="font-mono-num font-semibold text-[#1d1d1f]">{data.monthlyScore || 0}</div>
            </div>
          </div>
          {data.instituteName && (
            <div className="text-[11px] text-[#6e6e73] truncate">
              Institute: <span className="text-[#1d1d1f] font-medium">{data.instituteName}</span> {data.instituteRank ? `(#${data.instituteRank})` : ""}
            </div>
          )}
        </div>
      );
    }

    if (key === "github") {
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-[#f5f5f7] p-3">
              <div className="text-[11px] text-[#6e6e73]">Stars</div>
              <div className="text-xl font-bold font-mono-num text-[#1d1d1f] mt-0.5">{(data.totalStars || 0).toLocaleString()}</div>
            </div>
            <div className="rounded-2xl bg-[#f5f5f7] p-3">
              <div className="text-[11px] text-[#6e6e73]">Repos</div>
              <div className="text-xl font-bold font-mono-num text-[#1d1d1f] mt-0.5">{(data.publicRepos || 0).toLocaleString()}</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {data.topLanguages?.length ? (
              data.topLanguages.slice(0, 4).map((l) => (
                <span key={l.name} className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#f5f5f7] text-[#1d1d1f] font-medium">
                  {l.name}
                </span>
              ))
            ) : (
              <span className="text-[11px] text-[#86868b]">No language tags available</span>
            )}
          </div>
          <div className="text-[11px] text-[#6e6e73]">
            Followers: <strong className="font-mono-num text-[#1d1d1f]">{(data.followers || 0).toLocaleString()}</strong> · Forks:{" "}
            <strong className="font-mono-num text-[#1d1d1f]">{(data.totalForks || 0).toLocaleString()}</strong>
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
          <h2 className="text-2xl font-bold tracking-tight text-[#1d1d1f]">Connected Platforms</h2>
          <p className="text-sm text-[#6e6e73] mt-1">
            Paste any username or profile URL—handles auto-sync to your Supabase database when signed in.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isSyncing}
            onClick={loadSampleProfile}
            className="apple-btn-secondary px-4 py-2 text-xs"
          >
            <Zap className="w-3.5 h-3.5 text-[#0071e3]" />
            <span>Load Sample</span>
          </button>
          <button
            type="button"
            onClick={clearAllPlatforms}
            className="apple-btn-secondary px-4 py-2 text-xs text-rose-600"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
          <button
            type="button"
            disabled={isSyncing}
            onClick={() => syncAllPlatforms()}
            className="apple-btn-primary px-5 py-2 text-xs"
          >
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
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#fef3c7] text-[#b45309]">
                <Loader2 className="w-3 h-3 animate-spin" /> Syncing
              </span>
            ) : statusObj.status === "error" ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#fee2e2] text-[#b91c1c]">
                <AlertCircle className="w-3 h-3" /> Error
              </span>
            ) : data ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#e8f8ee] text-[#0d6832]">
                <CheckCircle2 className="w-3 h-3" /> Connected
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#f5f5f7] text-[#86868b]">
                Disconnected
              </span>
            );

          return (
            <article key={key} className="apple-card apple-card-hover p-6 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-[#f5f5f7] flex items-center justify-center shrink-0">
                      <PlatformIcon platform={key} size={22} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#1d1d1f]">{meta.name}</h3>
                      <p className="text-xs font-mono-num text-[#6e6e73] truncate">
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
                        className="p-1.5 rounded-full bg-[#f5f5f7] text-[#6e6e73] hover:text-[#1d1d1f]"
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
                    className="flex-1 min-w-0 px-3.5 py-2 rounded-xl bg-[#f5f5f7] border border-transparent focus:border-[#0071e3] focus:bg-white text-xs text-[#1d1d1f] placeholder-[#86868b] focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={!handleVal || statusObj.status === "syncing"}
                    onClick={() => syncSinglePlatform(key)}
                    className="apple-btn-dark px-4 py-2 text-xs shrink-0 disabled:opacity-40"
                  >
                    Sync
                  </button>
                </div>

                {statusObj.status === "error" && statusObj.error && (
                  <div className="text-[11px] text-[#b91c1c] bg-[#fee2e2] rounded-xl px-3 py-2">
                    {statusObj.error}
                  </div>
                )}

                {renderPlatformStats(key, data)}
              </div>

              <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-[11px] text-[#86868b] font-mono-num">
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
