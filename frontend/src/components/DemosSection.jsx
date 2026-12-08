import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AiAssistantDemo from "@/components/demos/AiAssistantDemo";
import ErpSimulator from "@/components/demos/ErpSimulator";
import { Reveal } from "@/lib/motion";

const TABS = [
  { id: "assistant", label: "AI enquiry assistant" },
  { id: "operations", label: "Operations simulator" },
];

export default function DemosSection() {
  const [tab, setTab] = useState(0);

  return (
    <section className="relative py-24 sm:py-28" id="demos">
      <div className="glow-orb left-[4%] top-[20%] h-[380px] w-[380px] bg-cblue/15" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <span className="lbl">05 — Demonstrations</span>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Try it <span className="text-sky">before we talk.</span>
          </h2>
          <p className="mt-4 inline-block rounded-full border border-sky-500/30 bg-cblue/10 px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-sky">
            Local deterministic demonstration — nothing is sent, no client data
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 inline-flex flex-wrap rounded-lg border border-sky-500/20 bg-navy/70 p-1" role="tablist" aria-label="Demonstrations">
            {TABS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === i}
                aria-controls={`demo-panel-${t.id}`}
                data-testid={`demo-tab-${t.id}`}
                onClick={() => setTab(i)}
                className={`rounded-md px-5 py-2.5 font-body text-sm font-semibold transition ${
                  tab === i ? "bg-sky text-navy" : "text-slate-300 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-6" id={`demo-panel-${TABS[tab].id}`} role="tabpanel" aria-label={TABS[tab].label}>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {tab === 0 ? <AiAssistantDemo /> : <ErpSimulator />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
