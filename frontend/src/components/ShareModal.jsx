import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Copy,
  Check,
  ExternalLink,
  Link2,
  Database,
  Globe
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { BrandLogo } from "./BrandLogo.jsx";
import { PlatformIcon } from "./PlatformIcon.jsx";
import { sanitizeSlug } from "../utils/share.js";

const PLATFORM_FIELDS = [
  { key: "leetcode", label: "LeetCode", placeholder: "username" },
  { key: "codeforces", label: "Codeforces", placeholder: "handle" },
  { key: "codechef", label: "CodeChef", placeholder: "username" },
  { key: "gfg", label: "GFG", placeholder: "username" },
  { key: "github", label: "GitHub", placeholder: "username" }
];

export function ShareModal() {
  const {
    shareModalOpen,
    setShareModalOpen,
    currentUser,
    handles,
    updateHandle,
    analytics,
    shareMeta,
    updateShareSettings,
    buildShareLinks,
    supabaseConfig
  } = useApp();

  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [slug, setSlug] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [copiedType, setCopiedType] = useState("");
  const [saveNotice, setSaveNotice] = useState(null);

  useEffect(() => {
    if (shareModalOpen) {
      setDisplayName(shareMeta.displayName || currentUser?.name || "Developer");
      setBio(shareMeta.bio || "");
      setSlug(shareMeta.shareSlug || sanitizeSlug(currentUser?.name || ""));
      setIsPublic(shareMeta.isPublic ?? true);
      setSaveNotice(null);
    }
  }, [shareModalOpen, shareMeta, currentUser]);

  const { statsSummary } = analytics;
  const links = buildShareLinks({ name: displayName, bio, slug, handles });
  const activeUrl = links.supabaseUrl || links.portableUrl;

  const handleParts = [
    handles.leetcode && `LC: @${handles.leetcode}`,
    handles.codeforces && `CF: @${handles.codeforces}`,
    handles.codechef && `CC: @${handles.codechef}`,
    handles.gfg && `GFG: @${handles.gfg}`,
    handles.github && `GH: @${handles.github}`
  ].filter(Boolean);

  const handleSaveAndCopy = async (type = "link") => {
    const cleanSlug = sanitizeSlug(slug);
    const res = await updateShareSettings({
      shareSlug: cleanSlug,
      bio,
      isPublic,
      displayName
    });

    if (res && !res.ok && !res.localOnly) {
      setSaveNotice({ type: "error", text: res.error || "Could not save slug." });
      return;
    }

    const updatedLinks = buildShareLinks({ name: displayName, bio, slug: cleanSlug, handles });
    const targetUrl = updatedLinks.supabaseUrl || updatedLinks.portableUrl;

    try {
      if (type === "summary") {
        const text =
          `${displayName || "Developer"} — Coding Coach Progress\n` +
          `Solved: ${statsSummary.totalSolved.toLocaleString()} · Contests: ${statsSummary.totalContests} · Streak: ${statsSummary.streak}d\n` +
          (handleParts.length ? `${handleParts.join(" · ")}\n` : "") +
          `View Live Profile: ${targetUrl}`;
        await navigator.clipboard.writeText(text);
      } else {
        await navigator.clipboard.writeText(targetUrl);
      }
      setCopiedType(type);
      setSaveNotice({
        type: "success",
        text:
          type === "summary"
            ? "Summary + public link copied!"
            : "Shareable link copied — send it to anyone!"
      });
      setTimeout(() => setCopiedType(""), 2200);
    } catch {
      setSaveNotice({ type: "info", text: "Copy failed — select the link below manually." });
    }
  };

  const openPreview = () => {
    updateShareSettings({
      shareSlug: sanitizeSlug(slug),
      bio,
      isPublic,
      displayName
    });
    setShareModalOpen(false);
    const targetUrl = buildShareLinks({ name: displayName, bio, slug: sanitizeSlug(slug), handles });
    const chosen = targetUrl.supabaseUrl || targetUrl.portableUrl;
    const target = chosen.includes("#/") ? chosen.slice(chosen.indexOf("#/")) : "#/share";
    window.location.hash = target;
  };

  return (
    <AnimatePresence>
      {shareModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          onClick={() => setShareModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-[24px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BrandLogo size={26} showText={false} />
                <div>
                  <h3 className="text-base font-bold leading-none">Shareable Progress Link</h3>
                  <p className="text-[11px] text-[var(--text-muted)] mt-1">
                    Anyone opening your link sees all your coding stats in one view.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                aria-label="Close share modal"
                className="w-8 h-8 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Live Preview Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#06110b] via-[#0b2316] to-[#11162c] p-5 text-white border border-[#2cbb5d]/25">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="min-w-0">
                  <h4 className="text-lg font-bold tracking-tight truncate">
                    {displayName || "Developer"}
                  </h4>
                  <p className="text-[11px] font-mono-num text-slate-300 truncate mt-0.5">
                    {handleParts.length ? handleParts.join(" · ") : "Fill any handle below to link"}
                  </p>
                </div>
                <span className="text-[10px] font-mono-num font-bold uppercase px-2.5 py-1 rounded-full bg-[#2cbb5d]/20 text-[#39d353] border border-[#2cbb5d]/30 shrink-0 inline-flex items-center gap-1">
                  {supabaseConfig.configured && currentUser?.provider !== "guest" ? (
                    <>
                      <Database className="w-3 h-3" /> Cloud Link
                    </>
                  ) : (
                    <>
                      <Globe className="w-3 h-3" /> Instant Link
                    </>
                  )}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: "Solved", val: statsSummary.totalSolved.toLocaleString() },
                  { label: "Contests", val: statsSummary.totalContests.toLocaleString() },
                  { label: "Streak", val: `${statsSummary.streak}d` },
                  { label: "Score", val: statsSummary.consistencyScore !== null ? `${statsSummary.consistencyScore}` : "—" }
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-white/[0.07] p-2.5">
                    <div className="text-[10px] text-slate-300">{stat.label}</div>
                    <div className="text-sm font-bold font-mono-num text-[#39d353]">{stat.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Editable Profile & Handles */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold block mb-1">Display Name</label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Rounak Kumar"
                    className="pro-input px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold block mb-1">
                    Custom Slug {supabaseConfig.configured && currentUser?.provider !== "guest" ? "(Supabase)" : "(optional)"}
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(sanitizeSlug(e.target.value))}
                    placeholder="rounak-dev"
                    className="pro-input px-3 py-2 text-xs font-mono-num"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold block mb-1">Short Bio</label>
                <input
                  type="text"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="CS undergrad · Grinding DSA & building web apps"
                  className="pro-input px-3 py-2 text-xs"
                />
              </div>

              <div>
                <span className="text-[11px] font-semibold block mb-1.5">Platform Handles (included in your link)</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {PLATFORM_FIELDS.map((f) => (
                    <div
                      key={f.key}
                      className="flex items-center gap-1.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] px-2.5 py-1.5"
                    >
                      <PlatformIcon platform={f.key} size={14} />
                      <input
                        type="text"
                        value={handles[f.key] || ""}
                        onChange={(e) => updateHandle(f.key, e.target.value)}
                        placeholder={f.label}
                        className="w-full bg-transparent text-xs font-mono-num focus:outline-none placeholder:text-[var(--text-muted)]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Generated Link Bar */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-hairline)] px-3 py-2">
                <Link2 className="w-4 h-4 text-[#2cbb5d] shrink-0" />
                <input
                  type="text"
                  readOnly
                  value={activeUrl}
                  onFocus={(e) => e.target.select()}
                  className="w-full bg-transparent text-[11px] font-mono-num text-[var(--text-secondary)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={openPreview}
                  title="Open public page"
                  className="p-1.5 rounded-lg hover:bg-[var(--bg-hover)] text-[var(--text-muted)] hover:text-[#2cbb5d] shrink-0 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>

              {saveNotice && (
                <p
                  className={`text-[11px] font-medium ${
                    saveNotice.type === "error"
                      ? "text-rose-500"
                      : saveNotice.type === "success"
                      ? "text-[#1a7f37] dark:text-[#39d353]"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {saveNotice.text}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
              <button
                type="button"
                onClick={openPreview}
                className="pro-btn-secondary px-4 py-2 text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Preview Public Page
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSaveAndCopy("summary")}
                  className="pro-btn-secondary px-3.5 py-2 text-xs"
                >
                  {copiedType === "summary" ? <Check className="w-3.5 h-3.5 text-[#2cbb5d]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedType === "summary" ? "Copied" : "Copy Summary"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSaveAndCopy("link")}
                  className="sd-tactile inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#2cbb5d] hover:bg-[#39d353] text-[#050a07] font-bold text-xs shadow-[0_6px_20px_-6px_rgba(44,187,93,0.55)] cursor-pointer"
                >
                  {copiedType === "link" ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
                  <span>{copiedType === "link" ? "Link Copied!" : "Copy Share Link"}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
