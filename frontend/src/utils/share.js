// Utilities for building and parsing shareable Coding Coach public profile links.
// Supports both Supabase slug links (#/u/<slug>) and instant portable links (#/share?...).

const PLATFORM_PARAM_MAP = {
  leetcode: "lc",
  codeforces: "cf",
  codechef: "cc",
  gfg: "gfg",
  github: "gh"
};

export function sanitizeSlug(raw) {
  return String(raw || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 32);
}

function encodeBase64Url(str) {
  try {
    const bytes = new TextEncoder().encode(str);
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  } catch {
    return "";
  }
}

function decodeBase64Url(encoded) {
  try {
    const padded = encoded.replace(/-/g, "+").replace(/_/g, "/");
    const padLen = (4 - (padded.length % 4)) % 4;
    const binary = atob(padded + "=".repeat(padLen));
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return "";
  }
}

function compactPlatformSnapshot(platformsData) {
  if (!platformsData) return null;
  const out = {};

  const { leetcode, codeforces, codechef, gfg, github } = platformsData;
  if (leetcode) {
    out.lc = {
      t: leetcode.totalSolved || 0,
      e: leetcode.easySolved || 0,
      m: leetcode.mediumSolved || 0,
      h: leetcode.hardSolved || 0,
      r: leetcode.contestRating || leetcode.rating || 0,
      c: leetcode.contestsParticipated || 0
    };
  }
  if (codeforces) {
    out.cf = {
      t: codeforces.problemsSolvedFromFetchedSubmissions || 0,
      r: codeforces.rating || 0,
      mr: codeforces.maxRating || 0,
      rk: codeforces.rank || "",
      c: codeforces.contestsParticipated || 0
    };
  }
  if (codechef) {
    out.cc = {
      t: codechef.totalSolved || 0,
      r: codechef.rating || 0,
      st: codechef.stars || "",
      c: codechef.contestsParticipated || 0
    };
  }
  if (gfg) {
    out.gfg = {
      t: gfg.totalSolved || 0,
      sc: gfg.codingScore || 0,
      st: gfg.currentStreak || 0
    };
  }
  if (github) {
    out.gh = {
      repos: github.publicRepos || 0,
      f: github.followers || 0,
      tc: github.totalContributions || 0
    };
  }

  return Object.keys(out).length ? out : null;
}

export function expandSnapshotToPlatformsData(snapshot, handles) {
  if (!snapshot) return {};
  const res = {};
  if (snapshot.lc) {
    res.leetcode = {
      username: handles.leetcode || "",
      totalSolved: snapshot.lc.t || 0,
      easySolved: snapshot.lc.e || 0,
      mediumSolved: snapshot.lc.m || 0,
      hardSolved: snapshot.lc.h || 0,
      contestRating: snapshot.lc.r || 0,
      contestsParticipated: snapshot.lc.c || 0,
      activity: {}
    };
  }
  if (snapshot.cf) {
    res.codeforces = {
      handle: handles.codeforces || "",
      problemsSolvedFromFetchedSubmissions: snapshot.cf.t || 0,
      rating: snapshot.cf.r || 0,
      maxRating: snapshot.cf.mr || 0,
      rank: snapshot.cf.rk || "",
      contestsParticipated: snapshot.cf.c || 0,
      activity: {}
    };
  }
  if (snapshot.cc) {
    res.codechef = {
      username: handles.codechef || "",
      totalSolved: snapshot.cc.t || 0,
      rating: snapshot.cc.r || 0,
      stars: snapshot.cc.st || "",
      contestsParticipated: snapshot.cc.c || 0,
      activity: {}
    };
  }
  if (snapshot.gfg) {
    res.gfg = {
      username: handles.gfg || "",
      totalSolved: snapshot.gfg.t || 0,
      codingScore: snapshot.gfg.sc || 0,
      currentStreak: snapshot.gfg.st || 0,
      activity: {}
    };
  }
  if (snapshot.gh) {
    res.github = {
      username: handles.github || "",
      publicRepos: snapshot.gh.repos || 0,
      followers: snapshot.gh.f || 0,
      totalContributions: snapshot.gh.tc || 0,
      activity: {}
    };
  }
  return res;
}

export function buildPortableShareUrl({ name, bio, handles, platformsData, statsSummary }) {
  const base = `${window.location.origin}${window.location.pathname}`;
  const params = new URLSearchParams();

  if (name && name.trim()) params.set("n", name.trim().slice(0, 60));
  if (bio && bio.trim()) params.set("b", bio.trim().slice(0, 120));

  for (const [key, short] of Object.entries(PLATFORM_PARAM_MAP)) {
    const val = (handles?.[key] || "").trim();
    if (val) params.set(short, val);
  }

  const compact = compactPlatformSnapshot(platformsData);
  const summary =
    statsSummary && statsSummary.hasAnyData
      ? {
          ts: statsSummary.totalSolved || 0,
          tc: statsSummary.totalContests || 0,
          sk: statsSummary.streak || 0,
          ad: statsSummary.activeDays || 0,
          cs: statsSummary.consistencyScore ?? null
        }
      : null;

  if (compact || summary) {
    const payload = { p: compact, sm: summary };
    const encoded = encodeBase64Url(JSON.stringify(payload));
    if (encoded && encoded.length < 1600) {
      params.set("s", encoded);
    }
  }

  return `${base}#/share?${params.toString()}`;
}

export function buildSupabaseShareUrl(slug) {
  const clean = sanitizeSlug(slug);
  if (!clean) return "";
  return `${window.location.origin}${window.location.pathname}#/u/${encodeURIComponent(clean)}`;
}

export function parseShareRoute(hash) {
  const h = String(hash || "");
  if (h.startsWith("#/u/")) {
    const rawSlug = h.slice(4).split("?")[0].split("/")[0];
    return { mode: "slug", slug: sanitizeSlug(decodeURIComponent(rawSlug || "")) };
  }

  if (h.startsWith("#/share")) {
    const qIndex = h.indexOf("?");
    const params = new URLSearchParams(qIndex >= 0 ? h.slice(qIndex + 1) : "");
    const handles = {
      leetcode: params.get("lc") || "",
      codeforces: params.get("cf") || "",
      codechef: params.get("cc") || "",
      gfg: params.get("gfg") || "",
      github: params.get("gh") || ""
    };

    let snapshot = null;
    let summary = null;
    const rawS = params.get("s");
    if (rawS) {
      const json = decodeBase64Url(rawS);
      if (json) {
        try {
          const parsed = JSON.parse(json);
          snapshot = parsed.p || null;
          summary = parsed.sm || null;
        } catch {
          // ignore malformed snapshot
        }
      }
    }

    return {
      mode: "query",
      name: params.get("n") || "Developer",
      bio: params.get("b") || "",
      handles,
      snapshot,
      summary
    };
  }

  return null;
}
