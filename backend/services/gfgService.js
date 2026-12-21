// GeeksforGeeks Profile & Practice Analytics Service
import { fetchWithTimeout } from "../utils/http.js";

function extractEscapedJsonString(html, key) {
  const regex = new RegExp(`\\\\"${key}\\\\":\\\\"([^\\\\"]*)\\\\"`, "i");
  const m = html.match(regex);
  return m ? m[1] : null;
}

function extractEscapedJsonNumber(html, key) {
  const regex = new RegExp(`\\\\"${key}\\\\":(\\d+)`, "i");
  const m = html.match(regex);
  return m ? parseInt(m[1], 10) : null;
}

export async function getGfg(username) {
  const clean = username?.trim();
  if (!clean) throw new Error("Invalid GeeksforGeeks username");

  const profileUrl = `https://www.geeksforgeeks.org/user/${encodeURIComponent(clean)}/`;
  const response = await fetchWithTimeout(profileUrl, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
    }
  });

  if (!response.ok) {
    if (response.status === 404) throw new Error("GeeksforGeeks user not found");
    throw new Error(`GeeksforGeeks HTTP ${response.status}`);
  }

  const html = await response.text();

  if (
    !html.includes("total_problems_solved") ||
    html.includes("User not found") ||
    html.includes("Page Not Found")
  ) {
    throw new Error("GeeksforGeeks user not found");
  }

  const name = extractEscapedJsonString(html, "name") || clean;
  const avatar = extractEscapedJsonString(html, "profile_image_url");
  const instituteName = extractEscapedJsonString(html, "institute_name");
  const instituteRank = extractEscapedJsonString(html, "institute_rank");
  const score = extractEscapedJsonNumber(html, "score") ?? 0;
  const monthlyScore = extractEscapedJsonNumber(html, "monthly_score") ?? 0;
  const totalSolved = extractEscapedJsonNumber(html, "total_problems_solved") ?? 0;
  const currentStreak = extractEscapedJsonNumber(html, "pod_solved_current_streak") ?? 0;
  const longestStreak = extractEscapedJsonNumber(html, "pod_solved_longest_streak") ?? 0;

  let difficulty = { school: 0, basic: 0, easy: 0, medium: 0, hard: 0 };
  let recentSubmissions = [];

  try {
    const subRes = await fetchWithTimeout(
      "https://practiceapi.geeksforgeeks.org/api/v1/user/problems/submissions/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "CodeTrack-App"
        },
        body: JSON.stringify({ handle: clean, requestType: "", year: "", month: "" })
      },
      6000
    );

    if (subRes.ok) {
      const subJson = await subRes.json();
      const result = subJson?.result;
      if (result && typeof result === "object") {
        const diffKeys = ["School", "Basic", "Easy", "Medium", "Hard"];
        for (const key of diffKeys) {
          const group = result[key];
          if (group && typeof group === "object") {
            const entries = Object.values(group);
            difficulty[key.toLowerCase()] = entries.length;
            for (const item of entries) {
              if (item?.pname && recentSubmissions.length < 12) {
                recentSubmissions.push({
                  title: item.pname,
                  slug: item.slug || "",
                  difficulty: key,
                  url: item.slug
                    ? `https://www.geeksforgeeks.org/problems/${item.slug}/1`
                    : profileUrl
                });
              }
            }
          }
        }
      }
    }
  } catch {
    // Submissions breakdown is optional enrichment; keep core stats resilient.
  }

  return {
    platform: "GeeksforGeeks",
    username: clean,
    name,
    avatar,
    instituteName: instituteName && instituteName !== "null" ? instituteName : null,
    instituteRank: instituteRank || null,
    codingScore: score,
    monthlyScore,
    totalSolved,
    currentStreak,
    longestStreak,
    difficulty,
    recentSubmissions,
    activity: {},
    profileUrl,
    lastUpdated: new Date().toISOString()
  };
}
