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
          <h2 className="text-2xl font-bold tracking-tight text-[#1d1d1f]">AI Coding Coach</h2>
          <p className="text-sm text-[#6e6e73] mt-1">
            Data-driven diagnostic assistant powered by your real topic counts and contest history.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full bg-[#4a0057] text-white self-start">
          <Sparkles className="w-3.5 h-3.5 text-[#f9e076]" />
          {coachAnalysis.readinessLabel}
        </span>
      </div>

      {!coachAnalysis.hasData && (
        <div className="rounded-[24px] bg-[#f9e076]/55 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Info className="w-4 h-4 text-[#5c4800] shrink-0 mt-0.5" />
            <div className="text-xs text-[#1d1d1f]">
              No platform data is synced yet. Connect at least one handle to unlock personalized weak-topic detection and roadmaps.
            </div>
          </div>
          <button
            type="button"
            onClick={() => setActiveTab("platforms")}
            className="apple-btn-dark px-4 py-2 text-xs shrink-0"
          >
            Connect Platforms
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <div className="xl:col-span-7 apple-card flex flex-col h-[560px] overflow-hidden">
          <div className="px-6 py-4 border-b border-black/[0.06] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#4a0057]" />
              <span className="text-sm font-bold text-[#1d1d1f]">Coach Assistant</span>
            </div>
            <span className="text-[11px] font-mono-num text-[#86868b]">Live Stats Grounded</span>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                    m.role === "user"
                      ? "bg-[#0071e3] text-white"
                      : "bg-[#f5f5f7] text-[#1d1d1f]"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="px-5 pt-3 pb-5 border-t border-black/[0.06] space-y-2.5 bg-[#fbfbfd]">
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  className="text-[11px] px-3 py-1.5 rounded-full bg-white border border-black/[0.08] hover:border-[#0071e3] text-[#1d1d1f] transition-colors"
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
                className="flex-1 px-4 py-2.5 rounded-full bg-white border border-black/[0.1] text-xs text-[#1d1d1f] placeholder-[#86868b] focus:outline-none focus:border-[#0071e3]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="apple-btn-primary px-5 py-2.5 text-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Ask</span>
              </button>
            </form>
          </div>
        </div>

        <div className="xl:col-span-5 space-y-5">
          <div className="apple-card p-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-[#b45309]" />
              <h3 className="text-sm font-bold text-[#1d1d1f]">Weak-Topic Detection</h3>
            </div>
            {!coachAnalysis.hasData ? (
              <p className="text-xs text-[#86868b]">Sync LeetCode or Codeforces to detect topic gaps.</p>
            ) : !coachAnalysis.weakTopics.length ? (
              <p className="text-xs text-[#6e6e73]">
                {platformsData.leetcode || platformsData.codeforces
                  ? "No major topic gaps detected across your solved tags."
                  : "Connect LeetCode or Codeforces to compute topic-tag coverage."}
              </p>
            ) : (
              <div className="space-y-2.5">
                {coachAnalysis.weakTopics.map((w) => (
                  <div key={w.topic} className="rounded-2xl bg-[#f5f5f7] p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#1d1d1f]">{w.topic}</span>
                      <span
                        className={`text-[10px] font-mono-num font-semibold px-2 py-0.5 rounded-full ${
                          w.severity === "Gap"
                            ? "bg-[#fee2e2] text-[#b91c1c]"
                            : "bg-[#fef3c7] text-[#b45309]"
                        }`}
                      >
                        {w.severity} · {w.solved}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#6e6e73] mt-1">{w.reason}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="apple-card p-6">
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-4 h-4 text-[#0d6832]" />
              <h3 className="text-sm font-bold text-[#1d1d1f]">Daily Recommendations</h3>
            </div>
            {!coachAnalysis.dailyRecommendations.length ? (
              <p className="text-xs text-[#86868b]">Connect a platform to generate today&apos;s recommended problems.</p>
            ) : (
              <div className="space-y-2">
                {coachAnalysis.dailyRecommendations.map((rec) => (
                  <a
                    key={rec.title}
                    href={rec.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#f5f5f7] hover:bg-[#ebebef] transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#1d1d1f] truncate">{rec.title}</div>
                      <div className="text-[11px] text-[#6e6e73] mt-0.5">
                        {rec.platform} · {rec.difficulty} · {rec.reason}
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-[#0071e3] shrink-0" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {coachAnalysis.hasData && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 apple-card p-6">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-4 h-4 text-[#4a0057]" />
              <h3 className="text-base font-bold text-[#1d1d1f]">Personalized 3-Week Roadmap</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {coachAnalysis.roadmap.map((phase) => (
                <div key={phase.phase} className="rounded-2xl bg-[#f5f5f7] p-4 space-y-2">
                  <div className="text-[10px] font-mono-num font-bold uppercase text-[#0071e3]">{phase.phase}</div>
                  <div className="text-xs font-bold text-[#1d1d1f]">{phase.title}</div>
                  <div className="text-[11px] text-[#6e6e73]">Focus: {phase.focus}</div>
                  <ul className="space-y-1.5 pt-1">
                    {phase.tasks.map((t) => (
                      <li key={t} className="flex items-start gap-1.5 text-[11px] text-[#1d1d1f]">
                        <CheckCircle2 className="w-3 h-3 text-[#34c759] shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 apple-card p-6">
            <h3 className="text-base font-bold text-[#1d1d1f] mb-4">Progress Insights</h3>
            <div className="space-y-2.5">
              {coachAnalysis.insights.map((ins) => (
                <div key={ins.title} className="rounded-2xl bg-[#f5f5f7] p-3.5">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#1d1d1f]">
                    <span>{ins.title}</span>
                    <span className="font-mono-num text-[11px] text-[#0071e3]">{ins.metric}</span>
                  </div>
                  <p className="text-[11px] text-[#6e6e73] mt-1">{ins.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
