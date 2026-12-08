import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/lib/motion";

const ROWS = [
  {
    title: "Missed enquiries",
    today: "Messages arrive across WhatsApp, email and forms. Follow-up depends on who noticed.",
    cengen: "Every enquiry is captured, qualified and routed to a named owner.",
  },
  {
    title: "Repetitive admin work",
    today: "The same details are retyped across sheets, tools and documents.",
    cengen: "Details are entered once and flow to every system that needs them.",
  },
  {
    title: "Disconnected systems",
    today: "Sales, stock and accounts each hold a different version of the truth.",
    cengen: "One connected set of records — often on ERPNext — agreed by everyone.",
  },
  {
    title: "Manual data entry",
    today: "People spend hours moving information between tools by hand.",
    cengen: "Documents are read automatically, with humans approving the exceptions.",
  },
  {
    title: "Slow customer responses",
    today: "Replies wait until the right person happens to see the message.",
    cengen: "AI drafts the response instantly; a person approves and sends.",
  },
  {
    title: "Lost leads",
    today: "Interested buyers go quiet because nobody followed up in time.",
    cengen: "Automated follow-ups and reminders until a human takes over.",
  },
  {
    title: "Poor operational visibility",
    today: "Decisions wait while someone compiles numbers that should already be visible.",
    cengen: "Live reports built from your actual records, ready when you are.",
  },
];

export default function ProblemsSection() {
  const [mode, setMode] = useState("today");

  return (
    <section className="lt noise relative py-24 sm:py-28" id="problems">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <span className="lbl">01 — The friction</span>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            The work is happening.{" "}
            <span className="text-cblue">The systems should keep up.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="mt-10 inline-flex rounded-lg border border-navy/15 bg-white p-1"
            role="group"
            aria-label="Compare operations before and after"
          >
            {[
              ["today", "Today — fragmented"],
              ["cengen", "With Cengen — connected"],
            ].map(([key, label]) => (
              <button
                key={key}
                type="button"
                data-testid={`problem-tab-${key}`}
                aria-pressed={mode === key}
                onClick={() => setMode(key)}
                className={`rounded-md px-5 py-2.5 font-body text-sm font-semibold transition ${
                  mode === key ? "bg-navy text-white" : "text-navy/70 hover:text-navy"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3" data-testid="problems-matrix">
          {ROWS.map((r, i) => (
            <Reveal key={r.title} delay={0.05 * i}>
              <div className="card-surface h-full p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cblue">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold text-navy">{r.title}</h3>
                <div className="mt-3 min-h-[72px]">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={mode}
                      initial={false}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-[0.92rem] leading-relaxed"
                    >
                      {mode === "today" ? r.today : r.cengen}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <p className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-slate-400">
                  {mode === "today" ? "Before" : "After"}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-2xl text-sm text-slate-500">
            A realistic picture of the operational friction we design against —
            not a list of client claims.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
