import React, { useState } from "react";
import { Sparkles, Send, Target, Layers, CheckCircle2, ExternalLink, Info, AlertTriangle } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { answerCoachQuestion } from "../utils/analytics.js";

const SUGGESTED_QUESTIONS = [
  "What are my weakest algorithm topics right now?",
  "Build me a 3-week roadmap based on my stats",
  "What should I practice today?",
  "How can I improve my contest rating?"
];

export function AICoachPage() {
  const { platformsData, analytics, setActiveTab } = useApp();
  const { coachAnalysis, statsSummary } = analytics;

  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text: "Ask me about your weak topics, contest rating strategy, or today's practice plan. Every answer is grounded strictly in your synced platform data."
    }
  ]);
  const [input, setInput] = useState("");

  const sendQuestion = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = answerCoachQuestion(trimmed, platformsData, statsSummary);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: trimmed },
      { id: `a-${Date.now() + 1}`, role: "assistant", text: reply }
    ]);
    setInput("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">AI Coding Coach</h2>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Data-driven diagnostic assistant powered by your real topic counts and contest history.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 text-white self-start">
          <Sparkles className="w-3.5 h-3.5" />
          {coachAnalysis.readinessLabel}
        </span>
      </div>

      {!coachAnalysis.hasData && (
        <div className="pro-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-amber-500/30 bg-amber-500/10">
          <div className="flex items-start gap-3">
            <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div className="text-xs">
              No platform data is synced yet. Connect at least one handle to unlock weak-topic detection and roadmaps.
            </div>
          </div>
          <button type="button" onClick={() => setActiveTab("platforms")} className="pro-btn-primary px-4 py-2 text-xs shrink-0">
            Connect Platforms
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-7 pro-card flex flex-col h-[560px] overflow-hidden">
          <div className="px-6 py-4 border-b border-[var(--border-hairline)] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-bold">Coach Assistant</span>
            </div>
            <span className="text-[11px] font-mono-num text-[var(--text-muted)]">Live Stats Grounded</span>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    m.role === "user"
                      ? "bg-gradient-to-r from-indigo-500 to-sky-500 text-white"
                      : "bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-hairline)]"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="px-5 pt-3 pb-5 border-t border-[var(--border-hairline)] space-y-2.5 bg-[var(--bg-subtle)]/50">
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  className="text-[11px] px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-hairline)] hover:border-indigo-500/50 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about weak topics, roadmap, or contest strategy..."
                className="pro-input flex-1 px-4 py-2.5 text-xs rounded-full"
              />
              <button type="submit" disabled={!input.trim()} className="pro-btn-primary px-5 py-2.5 text-xs">
                <Send className="w-3.5 h-3.5" />
                <span>Ask</span>
              </button>
            </form>
          </div>
        </div>

        <div className="xl:col-span-5 space-y-5">
          <div className="pro-card p-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <h3 className="text-sm font-bold">Weak-Topic Detection</h3>
            </div>
            {!coachAnalysis.hasData ? (
              <p className="text-xs text-[var(--text-muted)]">Sync LeetCode or Codeforces to detect topic gaps.</p>
            ) : !coachAnalysis.weakTopics.length ? (
              <p className="text-xs text-[var(--text-secondary)]">
                {platformsData.leetcode || platformsData.codeforces
                  ? "No major topic gaps detected across your solved tags."
                  : "Connect LeetCode or Codeforces to compute topic-tag coverage."}
              </p>
            ) : (
              <div className="space-y-2.5">
                {coachAnalysis.weakTopics.map((w) => (
                  <div key={w.topic} className="rounded-2xl bg-[var(--bg-subtle)] p-3.5 border border-[var(--border-hairline)]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">{w.topic}</span>
                      <span
                        className={`text-[10px] font-mono-num font-semibold px-2 py-0.5 rounded-full ${
                          w.severity === "Gap" ? "bg-rose-500/15 text-rose-500" : "bg-amber-500/15 text-amber-500"
                        }`}
                      >
                        {w.severity} · {w.solved}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] mt-1">{w.reason}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pro-card p-6">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold">Daily Recommendations</h3>
            </div>
            {!coachAnalysis.dailyRecommendations.length ? (
              <p className="text-xs text-[var(--text-muted)]">Connect a platform to generate today&apos;s recommended problems.</p>
            ) : (
              <div className="space-y-2">
                {coachAnalysis.dailyRecommendations.map((rec) => (
                  <a
                    key={rec.title}
                    href={rec.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] border border-[var(--border-hairline)] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate">{rec.title}</div>
                      <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                        {rec.platform} · {rec.difficulty} · {rec.reason}
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {coachAnalysis.hasData && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 pro-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-4 h-4 text-indigo-400" />
              <h3 className="text-base font-bold">Personalized 3-Week Roadmap</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {coachAnalysis.roadmap.map((phase) => (
                <div key={phase.phase} className="rounded-2xl bg-[var(--bg-subtle)] p-4 border border-[var(--border-hairline)] space-y-2">
                  <div className="text-[10px] font-mono-num font-bold uppercase text-indigo-400">{phase.phase}</div>
                  <div className="text-xs font-bold">{phase.title}</div>
                  <div className="text-[11px] text-[var(--text-muted)]">Focus: {phase.focus}</div>
                  <ul className="space-y-1.5 pt-1">
                    {phase.tasks.map((t) => (
                      <li key={t} className="flex items-start gap-1.5 text-[11px]">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 pro-card p-6">
            <h3 className="text-base font-bold mb-4">Progress Insights</h3>
            <div className="space-y-2.5">
              {coachAnalysis.insights.map((ins) => (
                <div key={ins.title} className="rounded-2xl bg-[var(--bg-subtle)] p-3.5 border border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>{ins.title}</span>
                    <span className="font-mono-num text-[11px] text-sky-400">{ins.metric}</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)] mt-1">{ins.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
