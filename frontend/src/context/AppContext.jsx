import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { cleanHandle, fetchPlatformProfile, fetchUpcomingContests } from "../services/api.js";
import {
  clearSupabaseConfig,
  getSupabaseClient,
  getSupabaseConfig,
  saveSupabaseConfig
} from "../services/supabase.js";
import {
  ensureUserProfile,
  loadUserWorkspace,
  savePlatformSnapshot,
  saveUserDailyGoal,
  saveUserHandles,
  saveUserShareSettings
} from "../services/database.js";
import { buildPortableShareUrl, buildSupabaseShareUrl, sanitizeSlug } from "../utils/share.js";
import {
  mergeActivityMaps,
  computeActivityStats,
  buildWeeklySeries,
  buildMonthlySeries,
  buildCombinedContests,
  buildRecentSubmissions,
  buildSkillDistribution,
  generateCoachAnalysis
} from "../utils/analytics.js";

const HANDLES_STORAGE_KEY = "codetrack_saved_handles";
const GUEST_STORAGE_KEY = "codetrack_guest_user";
const GOAL_STORAGE_KEY = "codetrack_daily_goal";
const CACHE_STORAGE_KEY = "codingcoach_platform_cache";
const THEME_STORAGE_KEY = "codingcoach_theme";
const SHARE_META_STORAGE_KEY = "codingcoach_share_meta";

const INITIAL_HANDLES = {
  leetcode: "",
  codechef: "",
  codeforces: "",
  gfg: "",
  github: ""
};

const AppContext = createContext(null);

function mapSupabaseUser(u) {
  const email = u.email || "";
  const provider = u.app_metadata?.provider || "email";
  return {
    id: u.id,
    name: u.user_metadata?.full_name || email.split("@")[0] || "Developer",
    email,
    avatar:
      u.user_metadata?.avatar_url ||
      `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(
        u.user_metadata?.full_name || email || "CC"
      )}&backgroundColor=0071e3`,
    provider
  };
}

export function AppProvider({ children }) {
  const [route, setRoute] = useState(() => {
    const hash = window.location.hash;
    const hasGuest = Boolean(localStorage.getItem(GUEST_STORAGE_KEY));
    if (hash.startsWith("#/share") || hash.startsWith("#/u/")) {
      return "public";
    }
    if (hash.startsWith("#/signin")) {
      return "signin";
    }
    if (hash.startsWith("#/dashboard") || (hasGuest && hash !== "#/")) {
      return "dashboard";
    }
    return "landing";
  });

  const [activeTab, setActiveTab] = useState("overview");
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(GUEST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [supabaseVersion, setSupabaseVersion] = useState(0);
  const supabaseConfig = useMemo(
    () => getSupabaseConfig(),
    [supabaseVersion] // eslint-disable-line react-hooks/exhaustive-deps
  );
  const supabase = useMemo(
    () => getSupabaseClient(),
    [supabaseVersion] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const [authNotice, setAuthNotice] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  const [handles, setHandles] = useState(() => {
    try {
      const saved = localStorage.getItem(HANDLES_STORAGE_KEY);
      if (saved) return { ...INITIAL_HANDLES, ...JSON.parse(saved) };
    } catch {}
    return INITIAL_HANDLES;
  });

  const [platformsData, setPlatformsData] = useState(() => {
    try {
      const cached = localStorage.getItem(CACHE_STORAGE_KEY);
      if (cached) return JSON.parse(cached);
    } catch {}
    return {
      leetcode: null,
      codechef: null,
      codeforces: null,
      gfg: null,
      github: null
    };
  });

  const [platformStatus, setPlatformStatus] = useState({
    leetcode: { status: "idle", error: null, syncedAt: null },
    codechef: { status: "idle", error: null, syncedAt: null },
    codeforces: { status: "idle", error: null, syncedAt: null },
    gfg: { status: "idle", error: null, syncedAt: null },
    github: { status: "idle", error: null, syncedAt: null }
  });

  const [isSyncing, setIsSyncing] = useState(false);
  const [syncBanner, setSyncBanner] = useState(null);
  const [upcomingContests, setUpcomingContests] = useState([]);
  const [contestsLoading, setContestsLoading] = useState(false);
  const [dailyGoal, setDailyGoalState] = useState(() => {
    const val = Number(localStorage.getItem(GOAL_STORAGE_KEY));
    return [1, 2, 3, 5].includes(val) ? val : 2;
  });

  const [shareMeta, setShareMeta] = useState(() => {
    try {
      const saved = localStorage.getItem(SHARE_META_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return { shareSlug: "", bio: "", isPublic: true, displayName: "" };
  });

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch {}
    return "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);

  // Initialize sync timestamps from cached data on mount
  useEffect(() => {
    setPlatformStatus((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(next)) {
        if (platformsData[key]) {
          next[key] = {
            status: "connected",
            error: null,
            syncedAt: platformsData[key].lastUpdated || null
          };
        }
      }
      return next;
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Persist handles & cache locally
  useEffect(() => {
    localStorage.setItem(HANDLES_STORAGE_KEY, JSON.stringify(handles));
  }, [handles]);

  useEffect(() => {
    try {
      localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(platformsData));
    } catch {}
  }, [platformsData]);

  useEffect(() => {
    localStorage.setItem(GOAL_STORAGE_KEY, String(dailyGoal));
  }, [dailyGoal]);

  useEffect(() => {
    try {
      localStorage.setItem(SHARE_META_STORAGE_KEY, JSON.stringify(shareMeta));
    } catch {}
  }, [shareMeta]);

  // Hydrate profile + handles from Supabase when user signs in
  const hydrateFromDatabase = useCallback(async (mappedUser) => {
    if (!mappedUser?.id) return;
    await ensureUserProfile(mappedUser);
    const workspace = await loadUserWorkspace(mappedUser.id);
    if (!workspace) return;
    if (workspace.dailyGoal && [1, 2, 3, 5].includes(workspace.dailyGoal)) {
      setDailyGoalState(workspace.dailyGoal);
    }
    setShareMeta((prev) => ({
      ...prev,
      shareSlug: workspace.shareSlug || prev.shareSlug,
      bio: workspace.bio ?? prev.bio,
      isPublic: workspace.isPublic ?? prev.isPublic,
      displayName: workspace.fullName || prev.displayName
    }));
    if (workspace.handles) {
      const hasRemote = Object.values(workspace.handles).some(Boolean);
      if (hasRemote) {
        setHandles((prev) => ({
          ...prev,
          ...workspace.handles
        }));
      }
    }
  }, []);

  // Dedicated Coding Coach Supabase Auth Listener (only active when configured)
  useEffect(() => {
    if (!supabase) return;

    const urlParams = new URLSearchParams(window.location.search);
    const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));

    const errorMsg =
      urlParams.get("error_description") ||
      urlParams.get("error") ||
      hashParams.get("error_description") ||
      hashParams.get("error");

    if (errorMsg) {
      window.history.replaceState({}, document.title, window.location.origin + window.location.pathname + "#/");
      setAuthNotice({
        type: "error",
        message: `Sign-In Notice: ${decodeURIComponent(errorMsg).replace(/\+/g, " ")}`
      });
      setAuthModalOpen(true);
      return;
    }

    const code = urlParams.get("code");
    const hasToken = hashParams.has("access_token");

    const cleanUrlToDashboard = () => {
      const cleanUrl = window.location.origin + window.location.pathname + "#/dashboard";
      window.history.replaceState({}, document.title, cleanUrl);
    };

    (async () => {
      if (code) {
        setAuthNotice({ type: "info", message: "Completing secure sign-in..." });
        try {
          const { data, error } = await supabase.auth.exchangeCodeForSession(code);
          if (!error && data?.session?.user) {
            const mapped = mapSupabaseUser(data.session.user);
            setCurrentUser(mapped);
            localStorage.removeItem(GUEST_STORAGE_KEY);
            setAuthNotice(null);
            setAuthModalOpen(false);
            cleanUrlToDashboard();
            setRoute("dashboard");
            hydrateFromDatabase(mapped);
            return;
          }
        } catch {}
      }

      try {
        const {
          data: { session }
        } = await supabase.auth.getSession();
        if (session?.user) {
          const mapped = mapSupabaseUser(session.user);
          setCurrentUser(mapped);
          localStorage.removeItem(GUEST_STORAGE_KEY);
          setAuthNotice(null);
          if (window.location.hash === "#/dashboard" || code || hasToken) {
            cleanUrlToDashboard();
            setRoute("dashboard");
          }
          hydrateFromDatabase(mapped);
        }
      } catch {}
    })();

    const { data: subscription } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        const mapped = mapSupabaseUser(session.user);
        setCurrentUser(mapped);
        localStorage.removeItem(GUEST_STORAGE_KEY);
        setAuthNotice(null);
        setAuthModalOpen(false);
        if (event === "SIGNED_IN") {
          cleanUrlToDashboard();
          setRoute("dashboard");
          hydrateFromDatabase(mapped);
        }
      } else if (event === "SIGNED_OUT") {
        setCurrentUser(null);
        localStorage.removeItem(GUEST_STORAGE_KEY);
        setRoute("landing");
      }
    });

    return () => {
      subscription?.subscription?.unsubscribe();
    };
  }, [supabase, hydrateFromDatabase]);

  // Sync hash routing
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash.startsWith("#/share") || window.location.hash.startsWith("#/u/")) {
        setRoute("public");
      } else if (window.location.hash.startsWith("#/signin")) {
        setRoute("signin");
      } else if (window.location.hash.startsWith("#/dashboard")) {
        setRoute("dashboard");
      } else if (window.location.hash === "#/" || window.location.hash === "") {
        setRoute("landing");
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigateTo = useCallback((nextRoute, tab) => {
    if (nextRoute === "signin") {
      window.location.hash = "#/signin";
      setRoute("signin");
    } else if (nextRoute === "dashboard") {
      window.location.hash = "#/dashboard";
      setRoute("dashboard");
      if (tab) setActiveTab(tab);
    } else {
      window.location.hash = "#/";
      setRoute("landing");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const reconfigureSupabase = useCallback((url, anonKey) => {
    saveSupabaseConfig(url, anonKey);
    setSupabaseVersion((v) => v + 1);
    setAuthNotice(null);
  }, []);

  const resetSupabaseConfig = useCallback(() => {
    clearSupabaseConfig();
    setSupabaseVersion((v) => v + 1);
  }, []);

  const setDailyGoal = useCallback(
    (nextGoal) => {
      setDailyGoalState(nextGoal);
      if (currentUser?.id && currentUser?.provider !== "guest") {
        saveUserDailyGoal(currentUser.id, nextGoal);
      }
    },
    [currentUser]
  );

  const updateShareSettings = useCallback(
    async ({ shareSlug, bio, isPublic, displayName }) => {
      const cleanSlug = sanitizeSlug(shareSlug);
      setShareMeta((prev) => ({
        ...prev,
        shareSlug: cleanSlug,
        bio: bio ?? prev.bio,
        isPublic: isPublic ?? prev.isPublic,
        displayName: displayName ?? prev.displayName
      }));
      if (currentUser?.id && currentUser?.provider !== "guest" && supabase) {
        return saveUserShareSettings(currentUser.id, {
          shareSlug: cleanSlug,
          bio: bio ?? "",
          isPublic: isPublic ?? true
        });
      }
      return { ok: true, localOnly: true, shareSlug: cleanSlug };
    },
    [currentUser, supabase]
  );

  const requireSupabase = () => {
    if (!supabase) {
      setAuthNotice({
        type: "info",
        message:
          "Connect your own Coding Coach Supabase project in Settings (or .env) first so users stay inside Coding Coach and save to your database."
      });
      return false;
    }
    return true;
  };

  const signInWithEmail = useCallback(
    async (email, password) => {
      setAuthNotice(null);
      if (!requireSupabase()) return { ok: false };
      setAuthLoading(true);
      try {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data?.user) {
          const mapped = mapSupabaseUser(data.user);
          setCurrentUser(mapped);
          setAuthModalOpen(false);
          navigateTo("dashboard", "overview");
          hydrateFromDatabase(mapped);
        }
        return { ok: true };
      } catch (err) {
        setAuthNotice({ type: "error", message: err.message || "Unable to sign in." });
        return { ok: false, error: err.message };
      } finally {
        setAuthLoading(false);
      }
    },
    [supabase, navigateTo, hydrateFromDatabase] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const signUpWithEmail = useCallback(
    async (email, password, fullName) => {
      setAuthNotice(null);
      if (!requireSupabase()) return { ok: false };
      setAuthLoading(true);
      try {
        const redirectTo = window.location.origin + window.location.pathname;
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: redirectTo,
            data: { full_name: fullName || email.split("@")[0] }
          }
        });
        if (error) throw error;
        if (data?.session?.user) {
          const mapped = mapSupabaseUser(data.session.user);
          setCurrentUser(mapped);
          setAuthModalOpen(false);
          navigateTo("dashboard", "overview");
          hydrateFromDatabase(mapped);
          return { ok: true };
        }
        setAuthNotice({
          type: "success",
          message: "Account created! Check your inbox to confirm your email, then sign in."
        });
        return { ok: true, needsConfirmation: true };
      } catch (err) {
        setAuthNotice({ type: "error", message: err.message || "Unable to create account." });
        return { ok: false, error: err.message };
      } finally {
        setAuthLoading(false);
      }
    },
    [supabase, navigateTo, hydrateFromDatabase] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const signInWithMagicLink = useCallback(
    async (email) => {
      setAuthNotice(null);
      if (!requireSupabase()) return { ok: false };
      setAuthLoading(true);
      try {
        const redirectTo = window.location.origin + window.location.pathname;
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: redirectTo }
        });
        if (error) throw error;
        setAuthNotice({
          type: "success",
          message: `Magic sign-in link sent to ${email}. Open it to stay right inside Coding Coach.`
        });
        return { ok: true };
      } catch (err) {
        setAuthNotice({ type: "error", message: err.message || "Could not send magic link." });
        return { ok: false };
      } finally {
        setAuthLoading(false);
      }
    },
    [supabase] // eslint-disable-line react-hooks/exhaustive-deps
  );

  const signInWithGoogle = useCallback(async () => {
    setAuthNotice(null);
    if (window.location.protocol === "file:") {
      setAuthNotice({
        type: "error",
        message: "Google OAuth requires running over http://localhost or HTTPS."
      });
      return;
    }
    if (!requireSupabase()) return;
    setAuthLoading(true);
    try {
      const redirectTo = window.location.origin + window.location.pathname;
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo,
          queryParams: { access_type: "offline", prompt: "consent" }
        }
      });
      if (error) throw error;
      if (data?.url) window.location.href = data.url;
    } catch (err) {
      setAuthLoading(false);
      setAuthNotice({ type: "error", message: err.message || "Google Sign-In failed" });
    }
  }, [supabase]); // eslint-disable-line react-hooks/exhaustive-deps

  const enterAsGuest = useCallback(
    (tab = "overview") => {
      if (!currentUser) {
        const guest = {
          name: "Developer",
          email: "Local Guest Session",
          avatar: "https://api.dicebear.com/7.x/initials/svg?seed=CC&backgroundColor=0071e3",
          provider: "guest"
        };
        setCurrentUser(guest);
        localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(guest));
      }
      setAuthModalOpen(false);
      navigateTo("dashboard", tab);
    },
    [currentUser, navigateTo]
  );

  const signOut = useCallback(() => {
    if (supabase) {
      supabase.auth.signOut().catch(() => {});
    }
    setCurrentUser(null);
    localStorage.removeItem(GUEST_STORAGE_KEY);
    navigateTo("landing");
  }, [supabase, navigateTo]);

  const updateHandle = useCallback(
    (platformKey, rawValue) => {
      const cleaned = cleanHandle(rawValue);
      setHandles((prev) => {
        const next = { ...prev, [platformKey]: cleaned };
        if (currentUser?.id && currentUser?.provider !== "guest") {
          saveUserHandles(currentUser.id, next);
        }
        return next;
      });
    },
    [currentUser]
  );

  const syncSinglePlatform = useCallback(
    async (platformKey, overrideHandle) => {
      const targetHandle = cleanHandle(overrideHandle ?? handles[platformKey]);
      if (!targetHandle) {
        setPlatformsData((prev) => ({ ...prev, [platformKey]: null }));
        setPlatformStatus((prev) => ({
          ...prev,
          [platformKey]: { status: "idle", error: null, syncedAt: null }
        }));
        return { ok: false, empty: true };
      }

      setPlatformStatus((prev) => ({
        ...prev,
        [platformKey]: { ...prev[platformKey], status: "syncing", error: null }
      }));

      try {
        const data = await fetchPlatformProfile(platformKey, targetHandle);
        setPlatformsData((prev) => ({ ...prev, [platformKey]: data }));
        setPlatformStatus((prev) => ({
          ...prev,
          [platformKey]: {
            status: "connected",
            error: null,
            syncedAt: data.lastUpdated || new Date().toISOString()
          }
        }));
        if (currentUser?.id && currentUser?.provider !== "guest") {
          savePlatformSnapshot(currentUser.id, platformKey, targetHandle, data);
        }
        return { ok: true, data };
      } catch (err) {
        setPlatformStatus((prev) => ({
          ...prev,
          [platformKey]: {
            status: "error",
            error: err.message || "Failed to fetch profile",
            syncedAt: prev[platformKey]?.syncedAt || null
          }
        }));
        return { ok: false, error: err.message };
      }
    },
    [handles, currentUser]
  );

  const syncAllPlatforms = useCallback(
    async (overrideHandles) => {
      const target = overrideHandles || handles;
      const keys = Object.keys(INITIAL_HANDLES).filter((k) => Boolean(cleanHandle(target[k])));
      if (!keys.length) {
        setSyncBanner({
          type: "error",
          message: "Enter at least one platform handle to synchronize live data."
        });
        return;
      }

      setIsSyncing(true);
      setSyncBanner({ type: "info", message: `Syncing ${keys.length} connected platform(s)...` });

      const results = await Promise.all(
        keys.map(async (k) => ({ key: k, ...(await syncSinglePlatform(k, target[k])) }))
      );

      const failures = results.filter((r) => !r.ok && !r.empty);
      const successes = results.filter((r) => r.ok);

      if (failures.length && successes.length === 0) {
        setSyncBanner({
          type: "error",
          message: failures.map((f) => `${f.key}: ${f.error}`).join(" · ")
        });
      } else if (failures.length) {
        setSyncBanner({
          type: "info",
          message: `Synced ${successes.length}/${keys.length}. Errors: ${failures.map((f) => `${f.key} (${f.error})`).join(", ")}`
        });
      } else {
        setSyncBanner({
          type: "success",
          message: `Synchronized ${successes.length} platform(s) from live APIs.`
        });
      }
      setIsSyncing(false);
    },
    [handles, syncSinglePlatform]
  );

  const loadSampleProfile = useCallback(async () => {
    const sample = {
      leetcode: "neal_wu",
      codeforces: "tourist",
      codechef: "gennady.korotkevich",
      gfg: "arshgoyal",
      github: "torvalds"
    };
    setHandles(sample);
    await syncAllPlatforms(sample);
  }, [syncAllPlatforms]);

  const clearAllPlatforms = useCallback(() => {
    setHandles(INITIAL_HANDLES);
    setPlatformsData({ leetcode: null, codechef: null, codeforces: null, gfg: null, github: null });
    setPlatformStatus({
      leetcode: { status: "idle", error: null, syncedAt: null },
      codechef: { status: "idle", error: null, syncedAt: null },
      codeforces: { status: "idle", error: null, syncedAt: null },
      gfg: { status: "idle", error: null, syncedAt: null },
      github: { status: "idle", error: null, syncedAt: null }
    });
    setSyncBanner(null);
    localStorage.removeItem(CACHE_STORAGE_KEY);
  }, []);

  const loadContests = useCallback(async () => {
    setContestsLoading(true);
    try {
      const data = await fetchUpcomingContests();
      setUpcomingContests(data.contests || []);
    } catch {
      setUpcomingContests([]);
    } finally {
      setContestsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadContests();
  }, [loadContests]);

  const analytics = useMemo(() => {
    const { leetcode, codeforces, codechef, gfg, github } = platformsData;
    const totalSolved =
      (leetcode?.totalSolved || 0) +
      (codeforces?.problemsSolvedFromFetchedSubmissions || 0) +
      (codechef?.totalSolved || 0) +
      (gfg?.totalSolved || 0);

    const totalContests =
      (leetcode?.contestsParticipated || 0) +
      (codeforces?.contestsParticipated || 0) +
      (codechef?.contestsParticipated || 0);

    const mergedActivity = mergeActivityMaps(
      leetcode?.activity,
      codeforces?.activity,
      codechef?.activity,
      github?.activity
    );

    const activitySummary = computeActivityStats(mergedActivity);
    const weeklySeries = buildWeeklySeries(mergedActivity);
    const monthlySeries = buildMonthlySeries(mergedActivity);
    const contestsHistory = buildCombinedContests(platformsData);
    const recentSubmissions = buildRecentSubmissions(platformsData);
    const skillDistribution = buildSkillDistribution(platformsData);

    const todayKey = new Date().toISOString().slice(0, 10);
    const localTodayKey = (() => {
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    })();
    const todaySubmissions = mergedActivity[localTodayKey] || mergedActivity[todayKey] || 0;

    const hasAnyData = Boolean(leetcode || codeforces || codechef || gfg || github);
    const consistencyScore = hasAnyData
      ? Math.min(
          100,
          Math.round(
            activitySummary.activeDays * 0.25 +
              activitySummary.streak * 3.5 +
              Math.min(totalSolved * 0.05, 30) +
              totalContests * 0.5
          )
        )
      : null;

    const statsSummary = {
      totalSolved,
      totalContests,
      ...activitySummary,
      todaySubmissions,
      consistencyScore,
      hasAnyData
    };

    const coachAnalysis = generateCoachAnalysis(platformsData, statsSummary);

    return {
      statsSummary,
      mergedActivity,
      weeklySeries,
      monthlySeries,
      contestsHistory,
      recentSubmissions,
      skillDistribution,
      coachAnalysis
    };
  }, [platformsData]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandPaletteOpen((o) => !o);
        return;
      }
      if (e.key === "Escape") {
        setCommandPaletteOpen(false);
        setAuthModalOpen(false);
        setShareModalOpen(false);
        return;
      }
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || e.metaKey || e.ctrlKey || e.altKey) return;

      if (route === "dashboard") {
        const tabMap = {
          "1": "overview",
          "2": "platforms",
          "3": "analytics",
          "4": "activity",
          "5": "coach",
          "6": "leaderboard",
          "7": "settings"
        };
        if (tabMap[e.key]) {
          setActiveTab(tabMap[e.key]);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [route]);

  const value = {
    route,
    navigateTo,
    activeTab,
    setActiveTab,
    currentUser,
    authNotice,
    setAuthNotice,
    authModalOpen,
    setAuthModalOpen,
    shareModalOpen,
    setShareModalOpen,
    commandPaletteOpen,
    setCommandPaletteOpen,
    authLoading,
    supabaseConfig,
    reconfigureSupabase,
    resetSupabaseConfig,
    signInWithEmail,
    signUpWithEmail,
    signInWithMagicLink,
    signInWithGoogle,
    enterAsGuest,
    signOut,
    handles,
    updateHandle,
    platformsData,
    platformStatus,
    isSyncing,
    syncBanner,
    setSyncBanner,
    syncSinglePlatform,
    syncAllPlatforms,
    loadSampleProfile,
    clearAllPlatforms,
    upcomingContests,
    contestsLoading,
    loadContests,
    dailyGoal,
    setDailyGoal,
    shareMeta,
    updateShareSettings,
    theme,
    toggleTheme,
    analytics,
    buildShareLinks: (overrides = {}) => {
      const effectiveName = overrides.name ?? shareMeta.displayName ?? currentUser?.name ?? "Developer";
      const effectiveBio = overrides.bio ?? shareMeta.bio ?? "";
      const effectiveSlug = sanitizeSlug(overrides.slug ?? shareMeta.shareSlug ?? "");
      const effectiveHandles = overrides.handles ?? handles;
      return {
        portableUrl: buildPortableShareUrl({
          name: effectiveName,
          bio: effectiveBio,
          handles: effectiveHandles,
          platformsData,
          statsSummary: analytics.statsSummary
        }),
        supabaseUrl:
          supabaseConfig.configured && effectiveSlug && currentUser?.provider !== "guest"
            ? buildSupabaseShareUrl(effectiveSlug)
            : ""
      };
    }
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
