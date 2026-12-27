import { createClient } from "@supabase/supabase-js";

export const SB_URL_STORAGE_KEY = "codingcoach_sb_url";
export const SB_KEY_STORAGE_KEY = "codingcoach_sb_anon_key";

export function getSupabaseConfig() {
  const envUrl = import.meta.env.VITE_SUPABASE_URL || "";
  const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

  let storedUrl = "";
  let storedKey = "";
  try {
    storedUrl = localStorage.getItem(SB_URL_STORAGE_KEY) || "";
    storedKey = localStorage.getItem(SB_KEY_STORAGE_KEY) || "";
  } catch {
    // ignore storage errors
  }

  const url = (storedUrl || envUrl).trim();
  const anonKey = (storedKey || envKey).trim();
  const isValidUrl = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url);
  const configured = Boolean(isValidUrl && anonKey.length > 20);

  return {
    url,
    anonKey,
    configured,
    source: storedUrl && storedKey ? "local" : envUrl && envKey ? "env" : "none"
  };
}

let cachedClient = null;
let cachedSignature = "";

export function getSupabaseClient() {
  const { url, anonKey, configured } = getSupabaseConfig();
  if (!configured) return null;

  const sig = `${url}|${anonKey}`;
  if (cachedClient && cachedSignature === sig) {
    return cachedClient;
  }

  cachedClient = createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });
  cachedSignature = sig;
  return cachedClient;
}

export function saveSupabaseConfig(url, anonKey) {
  localStorage.setItem(SB_URL_STORAGE_KEY, (url || "").trim());
  localStorage.setItem(SB_KEY_STORAGE_KEY, (anonKey || "").trim());
  cachedClient = null;
  cachedSignature = "";
}

export function clearSupabaseConfig() {
  localStorage.removeItem(SB_URL_STORAGE_KEY);
  localStorage.removeItem(SB_KEY_STORAGE_KEY);
  cachedClient = null;
  cachedSignature = "";
}
