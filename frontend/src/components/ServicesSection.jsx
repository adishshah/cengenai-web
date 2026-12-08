import { ArrowUpRight } from "lucide-react";
import { Reveal, scrollToId } from "@/lib/motion";

/* --- custom visualisations per service --- */
const AgentLoopViz = () => (
  <svg viewBox="0 0 300 220" className="h-auto w-full" role="img" aria-label="Agent loop: perceive, understand, act, learn">
    <circle cx="150" cy="110" r="64" fill="none" stroke="rgba(56,189,248,0.35)" strokeWidth="1.5" className="flow" />
    {[
      ["Perceive", 150, 30], ["Understand", 244, 110], ["Act", 150, 196], ["Learn", 56, 110],
    ].map(([t, x, y]) => (
      <g key={t}>
        <circle cx={x} cy={y} r="17" fill="#0A2445" stroke="#38BDF8" strokeOpacity="0.6" />
        <circle cx={x} cy={y} r="4.5" fill="#38BDF8" className="pulse-dot" />
        <text x={x} y={y + (y < 110 ? -26 : 38)} fill="#CFE0F5" fontSize="11.5" fontFamily="Inter" textAnchor="middle">{t}</text>
      </g>
    ))}
    <text x="150" y="115" fill="#EAF3FF" fontSize="12" fontFamily="'JetBrains Mono'" textAnchor="middle">AGENT</text>
  </svg>
);

const AutomationViz = () => (
  <svg viewBox="0 0 300 220" className="h-auto w-full" role="img" aria-label="Automation: one event triggers many connected systems">
    <g stroke="rgba(56,189,248,0.5)" strokeWidth="1.5" fill="none" className="flow">
      <path d="M40 110 H 120 M120 110 Q 150 110 150 80 V 60 Q 150 40 180 40 H 240 M120 110 H 240 M120 110 Q 150 110 150 140 V 160 Q 150 180 180 180 H 240" />
    </g>
    {[[40, 110, "Event"], [265, 40, "CRM"], [265, 110, "ERP"], [265, 180, "Notify"]].map(([x, y, t]) => (
      <g key={t}>
        <rect x={x - 24} y={y - 15} width="48" height="30" rx="7" fill="#0A2445" stroke="#38BDF8" strokeOpacity="0.6" />
        <text x={x} y={y + 4} fill="#EAF3FF" fontSize="10.5" fontFamily="Inter" textAnchor="middle">{t}</text>
      </g>
    ))}
  </svg>
);

const ErpNextViz = () => (
  <svg viewBox="0 0 300 220" className="h-auto w-full" role="img" aria-label="ERPNext document chain lighting up">
    {["Enquiry", "Quotation", "Order", "Stock", "Invoice", "Report"].map((t, i) => {
      const x = 20 + (i % 3) * 92;
      const y = 60 + Math.floor(i / 3) * 88;
      return (
        <g key={t}>
          <rect x={x} y={y} width="76" height="52" rx="8" fill="#0A2445" stroke="#38BDF8" strokeOpacity="0.5" />
          <circle cx={x + 13} cy={y + 15} r="3.4" fill="#38BDF8" className="pulse-dot" style={{ animationDelay: `${i * 0.35}s` }} />
          <text x={x + 24} y={y + 19} fill="#EAF3FF" fontSize="10.5" fontFamily="Inter">{t}</text>
          <rect x={x + 10} y={y + 32} width="42" height="4" rx="2" fill="rgba(56,189,248,0.3)" />
        </g>
      );
    })}
  </svg>
);

const SoftwareViz = () => (
  <svg viewBox="0 0 300 220" className="h-auto w-full" role="img" aria-label="Software stack: interface, logic, data, integrations">
    {[
      ["Interface", 30], ["Business logic", 78], ["Data model", 126], ["Integrations", 174],
    ].map(([t, y], i) => (
      <g key={t}>
        <rect x="45" y={y} width="210" height="36" rx="8" fill={i === 1 ? "#1457D9" : "#0A2445"} stroke="#38BDF8" strokeOpacity="0.5" />
        <text x="150" y={y + 23} fill="#EAF3FF" fontSize="11.5" fontFamily="Inter" textAnchor="middle">{t}</text>
      </g>
    ))}
  </svg>
);

const SERVICES = [
  {
    n: "01",
    title: "AI Agents",
    tag: "Assistants that do the work",
    problem: "Enquiries wait, staff answer the same questions repeatedly, and follow-up depends on who is free.",
    impl: "Website and internal knowledge assistants, lead qualification, support and voice-style agents — wired to your data, with human handoff wherever risk calls for it.",
    apply: "Faster responses, less repetitive service work, and a team that spends time on judgement instead of repetition.",
    viz: <AgentLoopViz />,
    cta: ["Try the enquiry demo", "demos"],
  },
  {
    n: "02",
    title: "Workflow Automation",
    tag: "Work that moves itself",
    problem: "Work stalls between people and tools: handoffs, approvals, retyping and follow-ups.",
    impl: "Event-driven automation across the tools you already use — notifications, document processing, CRM and ERP updates, API integrations.",
    apply: "Fewer manual handoffs, fewer duplicate entries, and processes that keep moving after office hours.",
    viz: <AutomationViz />,
    cta: ["See the connected workflow", "workflow"],
  },
  {
    n: "03",
    title: "ERPNext & Frappe",
    tag: "One source of operational truth",
    problem: "Records are scattered across sheets, chats and tools; nobody agrees on the numbers.",
    impl: "Discovery, implementation, configuration, custom Frappe apps, data migration, training and ongoing support — on ERPNext.",
    apply: "Connected operational records, process control, and reporting people actually trust.",
    viz: <ErpNextViz />,
    cta: ["Try the operations demo", "demos"],
  },
  {
    n: "04",
    title: "Custom Business Software",
    tag: "Built around your process",
    problem: "No off-the-shelf tool fits how your business actually works.",
    impl: "Internal portals, dashboards, workflow applications and reporting — designed, built and documented for one specific operational need.",
    apply: "A tool shaped to your workflow, not the other way round.",
    viz: <SoftwareViz />,
    cta: ["Discuss a project", "contact"],
  },
];

export default function ServicesSection() {
  return (
    <section className="relative py-24 sm:py-28" id="solutions">
      <div className="glow-orb right-[10%] top-[8%] h-[340px] w-[340px] bg-cblue/15" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <span className="lbl">02 — What we build</span>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Four capabilities. <span className="text-sky">One goal: work that flows.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
            We start with the business problem. AI is not always the answer — if a
            simpler automation or process change works better, we will say so.
          </p>
        </Reveal>

        <div className="mt-16 space-y-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={0.04 * i}>
              <article
                className={`card-surface grid items-center gap-8 p-7 sm:p-10 lg:grid-cols-[1.25fr_1fr] ${i % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}
                data-testid={`service-card-${s.n}`}
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-sky">{s.n}</p>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-[1.7rem]">{s.title}</h3>
                  <p className="mt-1 text-sm font-medium text-sky/90">{s.tag}</p>
                  <dl className="mt-6 space-y-4">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">The problem</dt>
                      <dd className="mt-1 text-[0.93rem] leading-relaxed text-slate-300">{s.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">What we implement</dt>
                      <dd className="mt-1 text-[0.93rem] leading-relaxed text-slate-300">{s.impl}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Business application</dt>
                      <dd className="mt-1 text-[0.93rem] leading-relaxed text-slate-300">{s.apply}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={() => scrollToId(s.cta[1])}
                    data-testid={`service-cta-${s.n}`}
                    className="mt-6 inline-flex items-center gap-2 font-display text-sm font-bold text-sky transition hover:text-white"
                  >
                    {s.cta[0]} <ArrowUpRight size={15} strokeWidth={2.4} />
                  </button>
                </div>
                <div className="rounded-xl border border-sky-500/15 bg-ink/70 p-5">{s.viz}</div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
