import React, { useMemo, useState } from "react";
import { Trophy, UserPlus, RefreshCw, Trash2, AlertCircle } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { fetchPlatformProfile, cleanHandle } from "../services/api.js";
import { PlatformIcon } from "../components/PlatformIcon.jsx";

const BENCHMARK_PEERS = [
  { label: "Neal Wu", leetcode: "neal_wu", codeforces: "neal", github: "nealwu" },
  { label: "tourist", leetcode: "", codeforces: "tourist", github: "" },
  { label: "Benq", leetcode: "benq", codeforces: "benq", github: "bqi343" }
];

export function LeaderboardPage() {
  const { currentUser, platformsData, handles, analytics } = useApp();
  const [peers, setPeers] = useState([]);
  const [loadingPeer, setLoadingPeer] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  const [peerName, setPeerName] = useState("");
  const [peerLc, setPeerLc] = useState("");
  const [peerCf, setPeerCf] = useState("");
  const [peerGh, setPeerGh] = useState("");
  const [sortBy, setSortBy] = useState("cfRating");

  const fetchPeerStats = async ({ label, leetcode, codeforces, github }) => {
    const cleanLc = cleanHandle(leetcode);
    const cleanCf = cleanHandle(codeforces);
    const cleanGh = cleanHandle(github);

    if (!cleanLc && !cleanCf && !cleanGh) {
      setErrorMsg("Provide at least one LeetCode, Codeforces, or GitHub handle.");
      return;
    }

    setLoadingPeer(true);
    setErrorMsg(null);
    try {
      const [lcRes, cfRes, ghRes] = await Promise.allSettled([
        cleanLc ? fetchPlatformProfile("leetcode", cleanLc) : Promise.resolve(null),
        cleanCf ? fetchPlatformProfile("codeforces", cleanCf) : Promise.resolve(null),
        cleanGh ? fetchPlatformProfile("github", cleanGh) : Promise.resolve(null)
      ]);

      const lc = lcRes.status === "fulfilled" ? lcRes.value : null;
      const cf = cfRes.status === "fulfilled" ? cfRes.value : null;
      const gh = ghRes.status === "fulfilled" ? ghRes.value : null;

      if (!lc && !cf && !gh) throw new Error("Could not find matching profiles for those handles.");

      const entry = {
        id: `${label}-${cleanLc}-${cleanCf}-${cleanGh}-${Date.now()}`,
        label: label || cf?.username || lc?.username || gh?.username,
        isSelf: false,
        lcHandle: lc?.username || null,
        cfHandle: cf?.username || null,
        ghHandle: gh?.username || null,
        totalSolved: (lc?.totalSolved || 0) + (cf?.problemsSolvedFromFetchedSubmissions || 0),
        cfRating: cf?.rating || 0,
        lcRating: lc?.contestRating ? Math.round(lc.contestRating) : 0,
        ghStars: gh?.totalStars || 0
      };

      setPeers((prev) => [...prev.filter((p) => p.label !== entry.label), entry]);
      setPeerName("");
      setPeerLc("");
      setPeerCf("");
      setPeerGh("");
    } catch (err) {
      setErrorMsg(err.message || "Failed to fetch benchmark profile");
    } finally {
      setLoadingPeer(false);
    }
  };

  const loadAllBenchmarks = async () => {
    for (const preset of BENCHMARK_PEERS) {
      await fetchPeerStats(preset);
    }
  };

  const rows = useMemo(() => {
    const selfRow = analytics.statsSummary.hasAnyData
      ? {
          id: "self",
          label: currentUser?.name || "You",
          isSelf: true,
          lcHandle: handles.leetcode || null,
          cfHandle: handles.codeforces || null,
          ghHandle: handles.github || null,
          totalSolved: analytics.statsSummary.totalSolved,
          cfRating: platformsData.codeforces?.rating || 0,
          lcRating: platformsData.leetcode?.contestRating ? Math.round(platformsData.leetcode.contestRating) : 0,
          ghStars: platformsData.github?.totalStars || 0
        }
      : null;

    const all = selfRow ? [selfRow, ...peers] : [...peers];
    return all.sort((a, b) => (b[sortBy] || 0) - (a[sortBy] || 0));
  }, [analytics.statsSummary, currentUser, handles, platformsData, peers, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Live Peer Leaderboard</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Benchmark your synced stats against any real LeetCode, Codeforces, or GitHub handle.
          </p>
        </div>
        <button type="button" disabled={loadingPeer} onClick={loadAllBenchmarks} className="pro-btn-secondary px-4 py-2 text-xs self-start">
          <RefreshCw className={`w-3.5 h-3.5 ${loadingPeer ? "animate-spin" : ""}`} />
          <span>Compare Benchmarks</span>
        </button>
      </div>

      <div className="pro-card p-6">
        <div className="text-xs font-bold mb-3 flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-indigo-400" />
          <span>Add Peer Handle</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          <input type="text" value={peerName} onChange={(e) => setPeerName(e.target.value)} placeholder="Label (optional)" className="pro-input px-3.5 py-2.5 text-xs" />
          <input type="text" value={peerLc} onChange={(e) => setPeerLc(e.target.value)} placeholder="LeetCode handle" className="pro-input px-3.5 py-2.5 text-xs" />
          <input type="text" value={peerCf} onChange={(e) => setPeerCf(e.target.value)} placeholder="Codeforces handle" className="pro-input px-3.5 py-2.5 text-xs" />
          <input type="text" value={peerGh} onChange={(e) => setPeerGh(e.target.value)} placeholder="GitHub username" className="pro-input px-3.5 py-2.5 text-xs" />
          <button
            type="button"
            disabled={loadingPeer}
            onClick={() => fetchPeerStats({ label: peerName, leetcode: peerLc, codeforces: peerCf, github: peerGh })}
            className="pro-btn-primary px-4 py-2.5 text-xs"
          >
            {loadingPeer ? "Fetching..." : "Add & Fetch"}
          </button>
        </div>

        {errorMsg && (
          <div className="mt-3 flex items-center gap-2 text-xs text-rose-500 bg-rose-500/10 border border-rose-500/25 rounded-xl px-3.5 py-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      <div className="pro-card overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span className="text-base font-bold">Live Standings</span>
          </div>
          <div className="flex items-center gap-1 rounded-full p-1 bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">
            {[
              { id: "cfRating", label: "CF Rating" },
              { id: "totalSolved", label: "Solved" },
              { id: "lcRating", label: "LC Rating" },
              { id: "ghStars", label: "GH Stars" }
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSortBy(s.id)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                  sortBy === s.id ? "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm" : "text-[var(--text-muted)]"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {!rows.length ? (
          <div className="py-12 px-4 text-center text-xs text-[var(--text-muted)]">
            Sync your platforms or click &ldquo;Compare Benchmarks&rdquo; to populate standings.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[var(--border-hairline)] text-[11px] text-[var(--text-muted)] uppercase tracking-wider bg-[var(--bg-subtle)]/50">
                <tr>
                  <th className="py-3 px-6">#</th>
                  <th className="py-3 px-4">Developer</th>
                  <th className="py-3 px-4 text-right">Solved</th>
                  <th className="py-3 px-4 text-right">CF Rating</th>
                  <th className="py-3 px-4 text-right">LC Rating</th>
                  <th className="py-3 px-4 text-right">GH Stars</th>
                  <th className="py-3 px-6 text-right" />
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {rows.map((r, idx) => (
                  <tr key={r.id} className={r.isSelf ? "bg-indigo-500/10" : "hover:bg-[var(--bg-subtle)]/60"}>
                    <td className="py-3.5 px-6 font-mono-num text-[var(--text-muted)] font-semibold">{idx + 1}</td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{r.label}</span>
                        {r.isSelf && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500 text-white">You</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-[var(--text-muted)] font-mono-num">
                        {r.lcHandle && (
                          <span className="inline-flex items-center gap-1">
                            <PlatformIcon platform="leetcode" size={11} /> {r.lcHandle}
                          </span>
                        )}
                        {r.cfHandle && (
                          <span className="inline-flex items-center gap-1">
                            <PlatformIcon platform="codeforces" size={11} /> {r.cfHandle}
                          </span>
                        )}
                        {r.ghHandle && (
                          <span className="inline-flex items-center gap-1">
                            <PlatformIcon platform="github" size={11} /> {r.ghHandle}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-num font-semibold">{r.totalSolved.toLocaleString()}</td>
                    <td className="py-3.5 px-4 text-right font-mono-num font-semibold text-sky-400">{r.cfRating ? r.cfRating.toLocaleString() : "—"}</td>
                    <td className="py-3.5 px-4 text-right font-mono-num font-semibold text-amber-400">{r.lcRating ? r.lcRating.toLocaleString() : "—"}</td>
                    <td className="py-3.5 px-4 text-right font-mono-num">{r.ghStars ? r.ghStars.toLocaleString() : "—"}</td>
                    <td className="py-3.5 px-6 text-right">
                      {!r.isSelf && (
                        <button
                          type="button"
                          onClick={() => setPeers((prev) => prev.filter((p) => p.id !== r.id))}
                          className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-rose-500 hover:bg-rose-500/10"
                          title="Remove peer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
