export function formatDateKey(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function mergeActivityMaps(...maps) {
  const result = {};
  for (const map of maps) {
    if (!map) continue;
    for (const [date, count] of Object.entries(map)) {
      result[date] = (result[date] || 0) + (Number(count) || 0);
    }
  }
  return result;
}

export function computeActivityStats(activity) {
  const days = Object.keys(activity || {})
    .filter((d) => activity[d] > 0)
    .sort();

  if (!days.length) {
    return { activeDays: 0, streak: 0, maxStreak: 0, totalSubmissions: 0 };
  }

  let maxStreak = 1;
  let cur = 1;
  for (let i = 1; i < days.length; i++) {
    const prev = new Date(days[i - 1]);
    const current = new Date(days[i]);
    const diff = Math.round((current - prev) / 86400000);
    if (diff === 1) {
      cur++;
      maxStreak = Math.max(maxStreak, cur);
    } else {
      cur = 1;
    }
  }

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const activeSet = new Set(days);
  const check = new Date(today);
  if (!activeSet.has(formatDateKey(check))) {
    check.setDate(check.getDate() - 1);
  }
  while (activeSet.has(formatDateKey(check))) {
    streak++;
    check.setDate(check.getDate() - 1);
  }

  const totalSubmissions = Object.values(activity).reduce((sum, n) => sum + (Number(n) || 0), 0);
  return { activeDays: days.length, streak, maxStreak, totalSubmissions };
}

export function buildWeeklySeries(activity) {
  const result = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const key = formatDateKey(d);
    result.push({
      date: key,
      label: d.toLocaleDateString("en-US", { weekday: "short" }),
      submissions: activity[key] || 0
    });
  }
  return result;
}

export function buildMonthlySeries(activity) {
  const now = new Date();
  const buckets = [];
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    buckets.push({
      ym,
      label: d.toLocaleDateString("en-US", { month: "short" }),
      submissions: 0,
      activeDays: 0
    });
  }
  const map = new Map(buckets.map((b) => [b.ym, b]));
  for (const [date, count] of Object.entries(activity || {})) {
    const ym = date.slice(0, 7);
    const bucket = map.get(ym);
    if (bucket && count > 0) {
      bucket.submissions += Number(count) || 0;
      bucket.activeDays += 1;
    }
  }
  return buckets;
}

export function buildCombinedContests(platformsData) {
  const { codeforces, codechef, leetcode } = platformsData || {};
  const list = [];

  if (codeforces?.contests?.length) {
    for (const c of codeforces.contests) {
      list.push({
        id: `cf-${c.contestId}-${c.date}`,
        platform: "Codeforces",
        platformCode: "CF",
        contestName: c.contestName,
        rank: c.rank,
        rating: c.newRating,
        ratingChange: c.ratingChange,
        date: c.date
      });
    }
  }

  if (codechef?.contests?.length) {
    for (const c of codechef.contests) {
      list.push({
        id: `cc-${c.contestCode}-${c.date}`,
        platform: "CodeChef",
        platformCode: "CC",
        contestName: c.contestName,
        rank: c.rank,
        rating: c.rating,
        ratingChange: c.ratingChange,
        date: c.date
      });
    }
  }

  if (leetcode?.contestHistory?.length) {
    for (const c of leetcode.contestHistory) {
      list.push({
        id: `lc-${c.contestName}-${c.date}`,
        platform: "LeetCode",
        platformCode: "LC",
        contestName: c.contestName,
        rank: c.rank,
        rating: c.rating,
        ratingChange: c.ratingChange,
        date: c.date
      });
    }
  }

  return list.sort((a, b) => new Date(b.date) - new Date(a.date));
}

export function buildRecentSubmissions(platformsData) {
  const { leetcode, codeforces, gfg } = platformsData || {};
  const items = [];

  if (leetcode?.recentSubmissions?.length) {
    for (const s of leetcode.recentSubmissions) {
      items.push({
        id: `lc-${s.id || s.titleSlug}-${s.timestamp}`,
        platform: "LeetCode",
        platformCode: "LC",
        title: s.title,
        verdict: "Accepted",
        meta: "AC",
        timestamp: Number(s.timestamp) ? Number(s.timestamp) * 1000 : Date.now(),
        url: s.titleSlug ? `https://leetcode.com/problems/${s.titleSlug}/` : "https://leetcode.com"
      });
    }
  }

  if (codeforces?.recentSubmissions?.length) {
    for (const s of codeforces.recentSubmissions) {
      items.push({
        id: `cf-${s.id}`,
        platform: "Codeforces",
        platformCode: "CF",
        title: s.title,
        verdict: s.verdict === "OK" ? "Accepted" : s.verdict,
        meta: s.rating ? `${s.rating} rated` : s.language || "CF",
        timestamp: Number(s.timestamp) ? Number(s.timestamp) * 1000 : Date.now(),
        url: s.url || "https://codeforces.com"
      });
    }
  }

  if (gfg?.recentSubmissions?.length) {
    for (const s of gfg.recentSubmissions) {
      items.push({
        id: `gfg-${s.slug || s.title}`,
        platform: "GeeksforGeeks",
        platformCode: "GFG",
        title: s.title,
        verdict: "Solved",
        meta: s.difficulty || "Practice",
        timestamp: null,
        url: s.url || gfg.profileUrl
      });
    }
  }

  return items.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
}

// Aggregate real skill/topic distribution from LeetCode tagProblemCounts + Codeforces tagCounts
export function buildSkillDistribution(platformsData) {
  const { leetcode, codeforces } = platformsData || {};
  const map = new Map();

  const normalizeTopic = (raw) => {
    const t = String(raw || "").toLowerCase();
    if (t.includes("dynamic programming") || t === "dp") return "Dynamic Programming";
    if (t.includes("graph") || t.includes("dfs") || t.includes("bfs") || t.includes("shortest path")) return "Graphs & Traversal";
    if (t.includes("tree") || t.includes("trie")) return "Trees & Tries";
    if (t.includes("binary search")) return "Binary Search";
    if (t.includes("greedy")) return "Greedy";
    if (t.includes("math") || t.includes("number theory") || t.includes("combinatorics")) return "Math & Number Theory";
    if (t.includes("array") || t.includes("two pointers") || t.includes("sliding window")) return "Arrays & Pointers";
    if (t.includes("string")) return "Strings";
    if (t.includes("hash") || t.includes("data structures") || t.includes("stack") || t.includes("queue") || t.includes("heap")) return "Data Structures";
    if (t.includes("bit") || t.includes("implementation")) return "Implementation & Bits";
    return raw;
  };

  for (const t of leetcode?.tagCounts || []) {
    const topic = normalizeTopic(t.tagName);
    map.set(topic, (map.get(topic) || 0) + t.problemsSolved);
  }

  for (const t of codeforces?.tagCounts || []) {
    const topic = normalizeTopic(t.tagName);
    map.set(topic, (map.get(topic) || 0) + t.problemsSolved);
  }

  return [...map.entries()]
    .map(([topic, solved]) => ({ topic, solved }))
    .sort((a, b) => b.solved - a.solved)
    .slice(0, 8);
}

// Deterministic, data-grounded AI Coach analyzer (never fabricates fake numbers)
export function generateCoachAnalysis(platformsData, statsSummary) {
  const { leetcode, codeforces, codechef, gfg, github } = platformsData || {};
  const hasAny = Boolean(leetcode || codeforces || codechef || gfg || github);

  if (!hasAny) {
    return {
      hasData: false,
      readinessLabel: "Awaiting Profile Sync",
      weakTopics: [],
      insights: [],
      roadmap: [],
      dailyRecommendations: []
    };
  }

  const totalSolved = statsSummary.totalSolved || 0;
  const skills = buildSkillDistribution(platformsData);
  const coreTopics = [
    "Arrays & Pointers",
    "Data Structures",
    "Binary Search",
    "Greedy",
    "Trees & Tries",
    "Graphs & Traversal",
    "Dynamic Programming",
    "Math & Number Theory"
  ];

  const skillMap = new Map(skills.map((s) => [s.topic, s.solved]));
  const avgSolved = skills.length
    ? skills.reduce((sum, s) => sum + s.solved, 0) / skills.length
    : 0;

  const weakTopics = [];
  if (leetcode || codeforces) {
    for (const topic of coreTopics) {
      const count = skillMap.get(topic) || 0;
      if (count === 0 || (avgSolved > 0 && count < avgSolved * 0.55)) {
        weakTopics.push({
          topic,
          solved: count,
          severity: count === 0 ? "Gap" : "Needs Depth",
          reason:
            count === 0
              ? `0 solved problems tagged under ${topic} across your synced LeetCode/Codeforces profiles.`
              : `${count} solved problems — below your topic average of ${Math.round(avgSolved)}.`
        });
      }
    }
  }

  const insights = [];
  if (leetcode) {
    const lcTotal = leetcode.totalSolved || 0;
    const hardRatio = lcTotal > 0 ? Math.round(((leetcode.hard || 0) / lcTotal) * 100) : 0;
    const medRatio = lcTotal > 0 ? Math.round(((leetcode.medium || 0) / lcTotal) * 100) : 0;
    insights.push({
      title: "LeetCode Difficulty Balance",
      metric: `${leetcode.easy}/${leetcode.medium}/${leetcode.hard}`,
      detail:
        hardRatio < 10 && lcTotal >= 40
          ? `Hard problems are ${hardRatio}% of your ${lcTotal} LeetCode solves. Aim for 12–18% Hard to sharpen interview edge cases.`
          : `Mediums account for ${medRatio}% and Hards ${hardRatio}% of your ${lcTotal} solved problems.`
    });
  }

  if (codeforces) {
    insights.push({
      title: "Codeforces Rating Momentum",
      metric: `${codeforces.rating || 0} (Max ${codeforces.maxRating || 0})`,
      detail:
        codeforces.contestsParticipated > 0
          ? `Ranked "${codeforces.rank}" across ${codeforces.contestsParticipated} rated contests with ${codeforces.problemsSolvedFromFetchedSubmissions} unique problems solved.`
          : `Connected @${codeforces.username} with ${codeforces.problemsSolvedFromFetchedSubmissions} solved problems; participate in a rated round to establish a rating trajectory.`
    });
  }

  if (statsSummary.streak !== undefined) {
    insights.push({
      title: "Consistency & Cadence",
      metric: `${statsSummary.streak}d streak · ${statsSummary.activeDays} active days`,
      detail:
        statsSummary.streak >= 7
          ? `Strong daily rhythm (${statsSummary.streak}-day active streak). Keep at least 1 medium/rated problem per day to protect momentum.`
          : `Current streak is ${statsSummary.streak} day(s). Locking in 1 daily submission builds compounding retention.`
    });
  }

  if (github) {
    insights.push({
      title: "Engineering Footprint",
      metric: `${github.publicRepos} repos · ${github.totalStars} stars`,
      detail: github.topLanguages?.length
        ? `Primary stack on GitHub: ${github.topLanguages.slice(0, 3).map((l) => l.name).join(", ")}.`
        : `GitHub @${github.username} connected with ${github.followers} followers.`
    });
  }

  // Personalized Roadmap based on real volume & rating
  const tier = totalSolved < 100 ? "Foundation" : totalSolved < 350 ? "Acceleration" : "Mastery";
  const topWeak = weakTopics.slice(0, 3).map((w) => w.topic);
  const roadmap = [
    {
      phase: "Phase 1 · Days 1–7",
      title: tier === "Foundation" ? "Core Patterns & Speed" : "Close Primary Topic Gaps",
      focus: topWeak[0] || "Arrays & Binary Search",
      tasks: [
        `Solve 5 targeted problems in ${topWeak[0] || "Binary Search & Two Pointers"}`,
        "Log at least 1 accepted submission daily to maintain streak"
      ]
    },
    {
      phase: "Phase 2 · Days 8–14",
      title: "Graph & DP Conditioning",
      focus: topWeak[1] || "Graphs & Dynamic Programming",
      tasks: [
        `Practice 4 medium problems in ${topWeak[1] || "Trees & Graphs"}`,
        "Upsolve the first unsolved problem from your latest contest"
      ]
    },
    {
      phase: "Phase 3 · Days 15–21",
      title: "Timed Contest Execution",
      focus: "Contest Simulation & Edge Cases",
      tasks: [
        "Compete in 2 live contests (LeetCode Weekly / Codeforces Div. 2–3)",
        "Review time complexity and missed corner cases immediately post-contest"
      ]
    }
  ];

  // Daily recommendations tied to weak topics
  const recommendationBank = {
    "Dynamic Programming": [
      { title: "House Robber / State Transition", platform: "LeetCode", difficulty: "Medium", url: "https://leetcode.com/tag/dynamic-programming/" },
      { title: "Longest Increasing Subsequence", platform: "LeetCode", difficulty: "Medium", url: "https://leetcode.com/problems/longest-increasing-subsequence/" }
    ],
    "Graphs & Traversal": [
      { title: "Course Schedule (Topological Sort)", platform: "LeetCode", difficulty: "Medium", url: "https://leetcode.com/problems/course-schedule/" },
      { title: "Codeforces Graph Practice (1200–1500)", platform: "Codeforces", difficulty: "1300", url: "https://codeforces.com/problemset?tags=graphs,1200-1500" }
    ],
    "Trees & Tries": [
      { title: "Binary Tree Level Order / LCA", platform: "LeetCode", difficulty: "Medium", url: "https://leetcode.com/tag/tree/" }
    ],
    "Binary Search": [
      { title: "Search in Rotated Sorted Array / BSTA", platform: "LeetCode", difficulty: "Medium", url: "https://leetcode.com/tag/binary-search/" }
    ],
    "Greedy": [
      { title: "Codeforces Greedy Set (1100–1400)", platform: "Codeforces", difficulty: "1200", url: "https://codeforces.com/problemset?tags=greedy,1100-1400" }
    ],
    "Data Structures": [
      { title: "Monotonic Stack & Priority Queue Drills", platform: "LeetCode", difficulty: "Medium", url: "https://leetcode.com/tag/stack/" }
    ]
  };

  const dailyRecommendations = [];
  for (const w of weakTopics.slice(0, 3)) {
    const picks = recommendationBank[w.topic];
    if (picks?.length) dailyRecommendations.push({ ...picks[0], reason: `Addresses ${w.topic} gap` });
  }
  if (dailyRecommendations.length < 3) {
    dailyRecommendations.push({
      title: "Daily Contest Upsolve & Review",
      platform: codeforces ? "Codeforces" : "LeetCode",
      difficulty: "Adaptive",
      url: codeforces ? "https://codeforces.com/problemset" : "https://leetcode.com/problemset/",
      reason: "Maintain daily submission consistency"
    });
  }

  return {
    hasData: true,
    readinessLabel: `${tier} Track`,
    weakTopics: weakTopics.slice(0, 5),
    insights,
    roadmap,
    dailyRecommendations
  };
}

export function answerCoachQuestion(question, platformsData, statsSummary) {
  const q = String(question || "").toLowerCase();
  const analysis = generateCoachAnalysis(platformsData, statsSummary);
  const { leetcode, codeforces, codechef, gfg, github } = platformsData || {};

  if (!analysis.hasData) {
    return "No platforms are synced yet. Connect at least one handle (LeetCode, Codeforces, CodeChef, GeeksforGeeks, or GitHub) in Connected Platforms so I can inspect your real stats and build tailored recommendations.";
  }

  const summaryHeader = `Based on your live synced data (${statsSummary.totalSolved} total solved, ${statsSummary.streak}-day streak, ${statsSummary.totalContests} contests):`;

  if (q.includes("weak") || q.includes("topic") || q.includes("gap")) {
    if (!leetcode && !codeforces) {
      return `${summaryHeader}\n\nTopic-level tag counts come from LeetCode and Codeforces. Connect either profile to unlock verified weak-topic detection.`;
    }
    if (!analysis.weakTopics.length) {
      return `${summaryHeader}\n\nYour topic distribution across LeetCode and Codeforces looks balanced. Push into higher-rated problems (Codeforces 1500+ or LeetCode Hard) to stretch your ceiling.`;
    }
    const list = analysis.weakTopics
      .slice(0, 4)
      .map((w) => `• ${w.topic} (${w.severity}): ${w.reason}`)
      .join("\n");
    return `${summaryHeader}\n\nWeakest areas detected from your real tag counts:\n${list}`;
  }

  if (q.includes("roadmap") || q.includes("plan") || q.includes("week")) {
    const phases = analysis.roadmap
      .map((r) => `• ${r.phase} — ${r.title} (${r.focus}): ${r.tasks.join("; ")}`)
      .join("\n");
    return `${summaryHeader}\n\nYour ${analysis.readinessLabel} 3-Week Roadmap:\n${phases}`;
  }

  if (q.includes("today") || q.includes("daily") || q.includes("practice") || q.includes("recommend")) {
    const recs = analysis.dailyRecommendations
      .map((d) => `• ${d.title} (${d.platform} · ${d.difficulty}) — ${d.reason}`)
      .join("\n");
    return `${summaryHeader}\n\nToday's focused practice queue:\n${recs}`;
  }

  if (q.includes("rating") || q.includes("contest")) {
    const parts = [];
    if (codeforces) parts.push(`Codeforces: ${codeforces.rating || "Unrated"} (peak ${codeforces.maxRating || 0}, ${codeforces.contestsParticipated} rounds)`);
    if (leetcode) parts.push(`LeetCode: ${leetcode.contestRating ? Math.round(leetcode.contestRating) : "Unrated"} (${leetcode.contestsParticipated} rounds)`);
    if (codechef) parts.push(`CodeChef: ${codechef.rating || "Unrated"} (${codechef.stars}★, ${codechef.division})`);
    if (!parts.length) return `${summaryHeader}\n\nConnect Codeforces, LeetCode, or CodeChef to analyze your contest rating trajectory.`;
    return `${summaryHeader}\n\nContest standing:\n• ${parts.join("\n• ")}\n\nHighest-leverage rating gain: after every contest, upsolve the very next problem you missed within 48 hours while the editorial intuition is fresh.`;
  }

  const connectedList = [
    leetcode && `LeetCode (@${leetcode.username}: ${leetcode.totalSolved} solved)`,
    codeforces && `Codeforces (@${codeforces.username}: ${codeforces.rating} rating)`,
    codechef && `CodeChef (@${codechef.username}: ${codechef.rating} rating)`,
    gfg && `GeeksforGeeks (@${gfg.username}: ${gfg.totalSolved} solved)`,
    github && `GitHub (@${github.username}: ${github.publicRepos} repos)`
  ].filter(Boolean);

  return `${summaryHeader}\n\nConnected profiles: ${connectedList.join(" · ")}.\n\nTop focus right now: ${
    analysis.weakTopics[0]
      ? `Strengthen ${analysis.weakTopics[0].topic} (${analysis.weakTopics[0].reason})`
      : "Maintain daily submission cadence and upsolve recent contest problems."
  }`;
}
