import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Which coding platforms does Coding Coach support?",
    a: "Coding Coach integrates directly with LeetCode, Codeforces, CodeChef, GeeksforGeeks, and GitHub. Paste a username or full profile URL and handles auto-extract automatically."
  },
  {
    q: "Does the AI Coach make up fake stats or generic advice?",
    a: "No. Every diagnostic, weak-topic alert, and 3-week roadmap is computed strictly from your real synced submission counts, topic tags, contest ratings, and difficulty splits."
  },
  {
    q: "Why did sign-in previously redirect to another project?",
    a: "Previously the app fell back to a shared Supabase project URL whose redirect pointed elsewhere. Now Coding Coach uses only your dedicated Supabase Project URL and Anon Key (configured via .env or Dashboard → Settings), keeping users inside Coding Coach and storing their data in your own Postgres tables."
  },
  {
    q: "Can I try the dashboard without creating an account?",
    a: "Yes. Click Explore Dashboard or use the hero Quick-Connect bar to load live public profiles immediately in local guest mode."
  },
  {
    q: "Is my user data private in Supabase?",
    a: "Yes. The included supabase/schema.sql enables Row Level Security (RLS) on profiles, platform_handles, and platform_snapshots so each authenticated user can only access their own rows."
  }
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pb-24">
      <div className="text-center mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-500">
          FAQ
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2">
          Common questions, straight answers.
        </h2>
      </div>

      <div className="space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="pro-card overflow-hidden transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <span className="text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                  {item.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-emerald-500" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-hairline)] pt-3">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
