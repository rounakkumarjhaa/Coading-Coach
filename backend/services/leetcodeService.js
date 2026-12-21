import { fetchWithTimeout } from "../utils/http.js";

const GRAPHQL = "https://leetcode.com/graphql";

async function gql(query, variables) {
  const response = await fetchWithTimeout(GRAPHQL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "CodeTrack/1.0"
    },
    body: JSON.stringify({ query, variables })
  });

  if (!response.ok) {
    throw new Error(`LeetCode HTTP ${response.status}`);
  }

  const body = await response.json();

  if (body.errors?.length) {
    throw new Error(body.errors[0].message || "LeetCode GraphQL error");
  }

  return body.data;
}

export async function getLeetcode(username) {
  const query = `
    query userData($username: String!) {
      matchedUser(username: $username) {
        username
        profile {
          realName
          userAvatar
          ranking
          reputation
        }
        submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
        tagProblemCounts {
          advanced {
            tagName
            tagSlug
            problemsSolved
          }
          intermediate {
            tagName
            tagSlug
            problemsSolved
          }
          fundamental {
            tagName
            tagSlug
            problemsSolved
          }
        }
        submissionCalendar
      }
      recentAcSubmissionList(username: $username, limit: 20) {
        id
        title
        titleSlug
        timestamp
      }
      userContestRanking(username: $username) {
        attendedContestsCount
        rating
        globalRanking
        topPercentage
        totalParticipants
      }
      userContestRankingHistory(username: $username) {
        attended
        rating
        ranking
        contest {
          title
          startTime
        }
      }
    }
  `;

  const data = await gql(query, { username });
  const user = data.matchedUser;

  if (!user) throw new Error("LeetCode user not found");

  const counts = {};
  for (const item of user.submitStatsGlobal?.acSubmissionNum || []) {
    counts[item.difficulty] = item.count;
  }

  const tagCountsMap = new Map();
  const addTags = (list, level) => {
    for (const t of list || []) {
      if (!t?.tagName || !t.problemsSolved) continue;
      const existing = tagCountsMap.get(t.tagSlug || t.tagName);
      if (!existing || t.problemsSolved > existing.problemsSolved) {
        tagCountsMap.set(t.tagSlug || t.tagName, {
          tagName: t.tagName,
          tagSlug: t.tagSlug,
          problemsSolved: t.problemsSolved,
          level
        });
      }
    }
  };
  addTags(user.tagProblemCounts?.fundamental, "fundamental");
  addTags(user.tagProblemCounts?.intermediate, "intermediate");
  addTags(user.tagProblemCounts?.advanced, "advanced");
  const tagCounts = [...tagCountsMap.values()].sort((a, b) => b.problemsSolved - a.problemsSolved);

  const attendedHistory = (data.userContestRankingHistory || []).filter((c) => c.attended);
  const contestHistory = attendedHistory
    .map((c, idx, arr) => {
      const prevRating = idx > 0 ? arr[idx - 1].rating : 1500;
      const ratingChange = Math.round((c.rating || 0) - (prevRating || 1500));
      return {
        contestName: c.contest?.title || "LeetCode Contest",
        rank: c.ranking,
        rating: Math.round(c.rating || 0),
        ratingChange,
        date: c.contest?.startTime ? new Date(c.contest.startTime * 1000).toISOString() : null
      };
    })
    .slice(-25)
    .reverse();

  let activity = {};
  try {
    const calendar = JSON.parse(user.submissionCalendar || "{}");
    for (const [timestamp, count] of Object.entries(calendar)) {
      const date = new Date(Number(timestamp) * 1000)
        .toISOString()
        .slice(0, 10);
      activity[date] = Number(count);
    }
  } catch {
    activity = {};
  }

  const contest = data.userContestRanking;

  return {
    platform: "LeetCode",
    username: user.username,
    name: user.profile?.realName || user.username,
    avatar: user.profile?.userAvatar || null,
    ranking: user.profile?.ranking ?? null,
    reputation: user.profile?.reputation ?? 0,
    totalSolved: counts.All ?? 0,
    easy: counts.Easy ?? 0,
    medium: counts.Medium ?? 0,
    hard: counts.Hard ?? 0,
    contestsParticipated: contest?.attendedContestsCount ?? 0,
    contestRating: contest?.rating ?? 0,
    globalRanking: contest?.globalRanking ?? null,
    topPercentage: contest?.topPercentage ?? null,
    totalParticipants: contest?.totalParticipants ?? null,
    tagCounts,
    contestHistory,
    activity,
    recentSubmissions: data.recentAcSubmissionList || [],
    lastUpdated: new Date().toISOString()
  };
}
