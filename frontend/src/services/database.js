import { getSupabaseClient } from "./supabase.js";

export async function ensureUserProfile(user) {
  const supabase = getSupabaseClient();
  if (!supabase || !user?.id) return null;

  const payload = {
    id: user.id,
    email: user.email || null,
    full_name: user.name || user.email?.split("@")[0] || "Developer",
    avatar_url: user.avatar || null,
    updated_at: new Date().toISOString()
  };

  try {
    const { data, error } = await supabase
      .from("profiles")
      .upsert(payload, { onConflict: "id" })
      .select()
      .single();
    if (error) return null;
    return data;
  } catch {
    return null;
  }
}

export async function loadUserWorkspace(userId) {
  const supabase = getSupabaseClient();
  if (!supabase || !userId) return null;

  try {
    const [profileRes, handlesRes] = await Promise.all([
      supabase.from("profiles").select("daily_goal, full_name, avatar_url").eq("id", userId).maybeSingle(),
      supabase
        .from("platform_handles")
        .select("leetcode, codechef, codeforces, gfg, github")
        .eq("user_id", userId)
        .maybeSingle()
    ]);

    return {
      dailyGoal: profileRes.data?.daily_goal || null,
      fullName: profileRes.data?.full_name || null,
      handles: handlesRes.data || null
    };
  } catch {
    return null;
  }
}

export async function saveUserHandles(userId, handles) {
  const supabase = getSupabaseClient();
  if (!supabase || !userId) return false;

  try {
    const { error } = await supabase.from("platform_handles").upsert(
      {
        user_id: userId,
        leetcode: handles.leetcode || "",
        codechef: handles.codechef || "",
        codeforces: handles.codeforces || "",
        gfg: handles.gfg || "",
        github: handles.github || "",
        updated_at: new Date().toISOString()
      },
      { onConflict: "user_id" }
    );
    return !error;
  } catch {
    return false;
  }
}

export async function saveUserDailyGoal(userId, dailyGoal) {
  const supabase = getSupabaseClient();
  if (!supabase || !userId) return false;

  try {
    const { error } = await supabase
      .from("profiles")
      .update({ daily_goal: dailyGoal, updated_at: new Date().toISOString() })
      .eq("id", userId);
    return !error;
  } catch {
    return false;
  }
}

export async function savePlatformSnapshot(userId, platform, handle, payload) {
  const supabase = getSupabaseClient();
  if (!supabase || !userId || !platform || !handle || !payload) return false;

  try {
    const { error } = await supabase.from("platform_snapshots").insert({
      user_id: userId,
      platform,
      handle,
      payload,
      synced_at: new Date().toISOString()
    });
    return !error;
  } catch {
    return false;
  }
}
