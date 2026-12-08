import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/lib/motion";

const STAGES = [
  {
    title: "Customer enquiry",
    desc: "An enquiry arrives from the website, email or WhatsApp and is captured in one place.",
    payload: ["source: website form", "message: “Need a quote for 200 units”", "status: received"],
  },
  {
    title: "AI qualification",
    desc: "An assistant identifies intent, asks follow-ups and scores fit. Uncertain cases go straight to a person.",
    payload: ["intent: sales enquiry", "fit score: high", "review: human approves reply"],
  },
  {
    title: "CRM / ERP record",
    desc: "A clean lead or order record is created in your CRM or ERPNext. No retyping.",
    payload: ["record: lead created", "owner: sales", "fields: company, need, timeline"],
  },
  {
    title: "Team action",
    desc: "The right person is notified; tasks and approvals have owners and deadlines.",
    payload: ["notify: sales lead", "task: send quote", "due: next working day"],
  },
  {
    title: "Reporting & insights",
    desc: "Leaders see response times and pipeline from live records instead of compiled spreadsheets.",
    payload: ["view: weekly pipeline", "source: live records", "exceptions: flagged"],
  },
];

export default function WorkflowSection() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const interacted = useRef(false);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!auto || reduce) return undefined;
    const id = setInterval(() => {
      if (!interacted.current) setActive((a) => (a + 1) % STAGES.length);
    }, 3800);
    return () => clearInterval(id);
  }, [auto, reduce]);

  const pick = (i) => {
    interacted.current = true;
    setAuto(false);
    setActive(i);
  };

  return (
    <section className="relative overflow-hidden py-24 sm:py-28" id="workflow">
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <span className="lbl">03 — The connected workflow</span>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One enquiry. <span className="text-sky">Five connected moves.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
            Select any stage to inspect what happens inside. The pulse shows
            information travelling through the system.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 overflow-x-auto pb-2" data-testid="workflow-pipeline">
            <div className="flex min-w-[680px] items-start gap-0">
              {STAGES.map((s, i) => (
                <div key={s.title} className="relative flex-1">
                  {i < STAGES.length - 1 && (
                    <div className="absolute left-1/2 top-6 h-[2px] w-full bg-gradient-to-r from-cblue/70 to-sky/40" aria-hidden="true" />
                  )}
                  <button
                    type="button"
                    data-testid={`workflow-step-${i + 1}`}
                    aria-pressed={active === i}
                    onClick={() => pick(i)}
                    className="group relative flex w-full flex-col items-center gap-3 px-2 text-center"
                  >
                    <span
                      className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 font-mono text-xs transition ${
                        active === i
                          ? "border-sky bg-sky text-navy shadow-[0_0_24px_rgba(56,189,248,0.5)]"
                          : "border-sky/40 bg-navy text-sky group-hover:border-sky"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className={`font-display text-[0.83rem] font-bold leading-tight transition ${active === i ? "text-white" : "text-slate-400 group-hover:text-white"}`}>
                      {s.title}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="card-surface mt-10 grid gap-8 p-7 sm:p-9 lg:grid-cols-[1.1fr_1fr]" aria-live="polite" data-testid="workflow-detail-panel">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-sky">
                Stage {String(active + 1).padStart(2, "0")} / 05
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold text-white">{STAGES[active].title}</h3>
              <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-slate-300">{STAGES[active].desc}</p>
              <div className="mt-6 h-1 w-full overflow-hidden rounded bg-white/10">
                <div className="h-full bg-gradient-to-r from-cblue via-sky to-vio transition-all duration-500" style={{ width: `${((active + 1) / STAGES.length) * 100}%` }} />
              </div>
            </div>
            <div className="rounded-xl border border-sky-500/20 bg-ink p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Data at this stage</p>
              <div className="mono-row mt-3 space-y-1.5">
                {STAGES[active].payload.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="mt-4 text-[11px] text-slate-500">Illustrative output — not a client deployment.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
