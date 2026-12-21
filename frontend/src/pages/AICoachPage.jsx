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
      text: "Ask me about your weak topics, contest rating strategy, or today's practice plan. Every response is grounded strictly in your synced platform data."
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
          <h2 className="text-lg font-semibold text-white tracking-tight">AI Coding Coach</h2>
          <p className="text-xs text-zinc-400 mt-1">
            Data-driven diagnostic assistant powered by your real topic counts, difficulty balance, and contest history.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-num px-2.5 py-1 rounded-md border border-violet-500/25 bg-violet-500/10 text-violet-300 self-start">
          <Sparkles className="w-3.5 h-3.5" />
          {coachAnalysis.readinessLabel}
        </span>
      </div>

      {!coachAnalysis.hasData && (
        <div className="rc-surface rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-amber-500/20">
          <div className="flex items-start gap-3">
            <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-zinc-300">
              No platform data is synced yet. Connect LeetCode, Codeforces, CodeChef, GeeksforGeeks, or GitHub to unlock real weak-topic detection and personalized roadmaps.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("platforms")}
            className="px-3.5 py-2 rounded-lg bg-white text-black text-xs font-semibold hover:bg-zinc-200 shrink-0"
          >
            Connect Platforms
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Chat Interface */}
        <div className="xl:col-span-7 rc-surface rounded-xl flex flex-col h-[560px]">
          <div className="px-5 py-3.5 border-b border-white/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-sm font-semibold text-white">Coach Assistant</span>
            </div>
            <span className="text-[11px] text-zinc-500 font-mono-num">Live Stats Grounded</span>
          </div>

          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 text-xs leading-relaxed whitespace-pre-line ${
                    m.role === "user"
                      ? "bg-violet-600/25 border border-violet-500/35 text-white"
                      : "bg-white/[0.03] border border-white/[0.08] text-zinc-200"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="px-4 pt-2 pb-4 border-t border-white/[0.06] space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  className="text-[11px] px-2.5 py-1 rounded-md border border-white/[0.08] bg-white/[0.025] hover:bg-white/[0.07] text-zinc-300 transition-colors"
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
                className="flex-1 px-3.5 py-2.5 rounded-lg border border-white/[0.09] bg-[#090a0e] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-violet-500/60"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-white text-black text-xs font-semibold hover:bg-zinc-200 disabled:opacity-40 transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Ask</span>
              </button>
            </form>
          </div>
        </div>

        {/* Weak-Topic Detection & Daily Recommendations */}
        <div className="xl:col-span-5 space-y-4">
          <div className="rc-surface rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-semibold text-white">Weak-Topic Detection</h3>
            </div>
            {!coachAnalysis.hasData ? (
              <p className="text-xs text-zinc-500">Sync LeetCode or Codeforces to detect topic gaps from real tag counts.</p>
            ) : !coachAnalysis.weakTopics.length ? (
              <p className="text-xs text-zinc-400">
                {platformsData.leetcode || platformsData.codeforces
                  ? "No major topic gaps detected across your solved tags."
                  : "Connect LeetCode or Codeforces to compute topic-tag coverage."}
              </p>
            ) : (
              <div className="space-y-2.5">
                {coachAnalysis.weakTopics.map((w) => (
                  <div key={w.topic} className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-white">{w.topic}</span>
                      <span
                        className={`text-[10px] font-mono-num px-2 py-0.5 rounded border ${
                          w.severity === "Gap"
                            ? "bg-rose-500/10 border-rose-500/25 text-rose-300"
                            : "bg-amber-500/10 border-amber-500/25 text-amber-300"
                        }`}
                      >
                        {w.severity} · {w.solved} solved
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-1">{w.reason}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rc-surface rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">Daily Coding Recommendations</h3>
            </div>
            {!coachAnalysis.dailyRecommendations.length ? (
              <p className="text-xs text-zinc-500">Connect a platform to generate today's recommended problems.</p>
            ) : (
              <div className="space-y-2">
                {coachAnalysis.dailyRecommendations.map((rec) => (
                  <a
                    key={rec.title}
                    href={rec.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 p-3 rounded-lg border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-white truncate">{rec.title}</div>
                      <div className="text-[11px] text-zinc-500 mt-0.5">
                        {rec.platform} · {rec.difficulty} · {rec.reason}
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Personalized Learning Roadmap & Progress Insights */}
      {coachAnalysis.hasData && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 rc-surface rounded-xl p-5">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-4 h-4 text-violet-400" />
              <h3 className="text-sm font-semibold text-white">Personalized 3-Week Roadmap</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {coachAnalysis.roadmap.map((phase) => (
                <div key={phase.phase} className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3.5 space-y-2">
                  <div className="text-[10px] font-mono-num uppercase text-violet-400">{phase.phase}</div>
                  <div className="text-xs font-semibold text-white">{phase.title}</div>
                  <div className="text-[11px] text-zinc-400">Focus: {phase.focus}</div>
                  <ul className="space-y-1.5 pt-1">
                    {phase.tasks.map((t) => (
                      <li key={t} className="flex items-start gap-1.5 text-[11px] text-zinc-400">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rc-surface rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Progress-Based Insights</h3>
            <div className="space-y-2.5">
              {coachAnalysis.insights.map((ins) => (
                <div key={ins.title} className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                  <div className="flex items-center justify-between text-xs font-medium text-white">
                    <span>{ins.title}</span>
                    <span className="font-mono-num text-[11px] text-blue-300">{ins.metric}</span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-1">{ins.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
