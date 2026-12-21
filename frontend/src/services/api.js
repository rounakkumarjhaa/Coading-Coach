// Clean URLs or @handles into raw platform handles
export function cleanHandle(input) {
  if (!input) return "";
  let str = String(input).trim().replace(/\/+$/, "");

  if (str.includes("leetcode.com")) {
    const m = str.match(/leetcode\.com\/(?:u\/|profile\/)?([^\/\?#]+)/i);
    if (m) return m[1];
  }
  if (str.includes("codeforces.com")) {
    const m = str.match(/codeforces\.com\/profile\/([^\/\?#]+)/i);
    if (m) return m[1];
  }
  if (str.includes("codechef.com")) {
    const m = str.match(/codechef\.com\/users\/([^\/\?#]+)/i);
    if (m) return m[1];
  }
  if (str.includes("geeksforgeeks.org")) {
    const m = str.match(/geeksforgeeks\.org\/user\/([^\/\?#]+)/i);
    if (m) return m[1];
  }
  if (str.includes("github.com")) {
    const m = str.match(/github\.com\/([^\/\?#]+)/i);
    if (m) return m[1];
  }

  return str.replace(/^@/, "");
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const msg = body.error || (res.status === 404 ? "User not found" : `Request failed (${res.status})`);
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export const PLATFORM_META = {
  leetcode: {
    key: "leetcode",
    name: "LeetCode",
    short: "LC",
    endpoint: "/api/leetcode",
    profileUrl: (h) => `https://leetcode.com/u/${encodeURIComponent(h)}/`,
    placeholder: "Handle or leetcode.com/u/...",
    color: "#f59e0b"
  },
  codechef: {
    key: "codechef",
    name: "CodeChef",
    short: "CC",
    endpoint: "/api/codechef",
    profileUrl: (h) => `https://www.codechef.com/users/${encodeURIComponent(h)}`,
    placeholder: "Handle or codechef.com/users/...",
    color: "#c084fc"
  },
  codeforces: {
    key: "codeforces",
    name: "Codeforces",
    short: "CF",
    endpoint: "/api/codeforces",
    profileUrl: (h) => `https://codeforces.com/profile/${encodeURIComponent(h)}`,
    placeholder: "Handle or codeforces.com/profile/...",
    color: "#60a5fa"
  },
  gfg: {
    key: "gfg",
    name: "GeeksforGeeks",
    short: "GFG",
    endpoint: "/api/gfg",
    profileUrl: (h) => `https://www.geeksforgeeks.org/user/${encodeURIComponent(h)}/`,
    placeholder: "Handle or geeksforgeeks.org/user/...",
    color: "#34d399"
  },
  github: {
    key: "github",
    name: "GitHub",
    short: "GH",
    endpoint: "/api/github",
    profileUrl: (h) => `https://github.com/${encodeURIComponent(h)}`,
    placeholder: "Username or github.com/...",
    color: "#e5e7eb"
  }
};

export async function fetchPlatformProfile(platformKey, handle) {
  const meta = PLATFORM_META[platformKey];
  if (!meta) throw new Error(`Unsupported platform: ${platformKey}`);
  const cleaned = cleanHandle(handle);
  if (!cleaned) throw new Error("Handle is required");
  return fetchJson(`${meta.endpoint}/${encodeURIComponent(cleaned)}`);
}

export async function fetchUpcomingContests() {
  return fetchJson("/api/contests/upcoming");
}
