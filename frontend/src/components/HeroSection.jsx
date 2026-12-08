import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { scrollToId, KineticLines, Reveal } from "@/lib/motion";

/* Customer → AI → Business systems → People → Outcomes pipeline visual */
const STAGES = [
  { label: "Customer", sub: "Enquiry arrives", y: 60 },
  { label: "AI agent", sub: "Understands · qualifies", y: 140 },
  { label: "Business systems", sub: "CRM · ERP · stock", y: 220 },
  { label: "People", sub: "Approve · act", y: 300 },
  { label: "Outcomes", sub: "Faster · visible", y: 380 },
];
const FLOW_PATH = "M 90 60 H 430 M 430 60 Q 470 60 470 100 L 470 100 Q 470 140 430 140 M 90 140 H 430 M 430 140 Q 470 140 470 180 L 470 180 Q 470 220 430 220 M 90 220 H 430 M 430 220 Q 470 220 470 260 L 470 260 Q 470 300 430 300 M 90 300 H 430 M 430 300 Q 470 300 470 340 L 470 340 Q 470 380 430 380 M 90 380 H 430";

const PipelineVisual = () => {
  const reduce = useReducedMotion();
  return (
    <div className="relative">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 34, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 900 }}
        className="rounded-2xl border border-sky-500/20 bg-gradient-to-b from-elev/90 to-navy/90 p-3 shadow-[0_30px_80px_rgba(4,13,27,0.6)]"
        data-testid="hero-pipeline-visual"
      >
        <div className="rounded-xl border border-white/10 bg-ink/90 p-5">
          <svg viewBox="0 0 520 440" className="block h-auto w-full" role="img" aria-label="Diagram: enquiries flow from customers through an AI agent, business systems and people into outcomes">
            <g stroke="rgba(56,189,248,0.5)" strokeWidth="1.6" fill="none" className={reduce ? "" : "flow"}>
              <path d={FLOW_PATH} />
            </g>
            {STAGES.map((s, i) => (
              <g key={s.label}>
                <rect x="20" y={s.y - 26} width="420" height="52" rx="10" fill="#0A2445" stroke="#38BDF8" strokeOpacity="0.45" />
                <circle cx="48" cy={s.y} r="5" fill={i === 1 ? "#EAF3FF" : "#38BDF8"} className={reduce ? "" : "pulse-dot"} style={{ animationDelay: `${i * 0.4}s` }} />
                <text x="70" y={s.y - 2} fill="#fff" fontSize="15" fontWeight="700" fontFamily="Manrope, sans-serif">{s.label}</text>
                <text x="70" y={s.y + 15} fill="#7E93AE" fontSize="11" fontFamily="Inter, sans-serif">{s.sub}</text>
                <text x="428" y={s.y + 4} fill="#38BDF8" fontSize="10" fontFamily="'JetBrains Mono', monospace" textAnchor="end">{`0${i + 1}`}</text>
              </g>
            ))}
          </svg>
          <div className="mt-3 flex items-center justify-between border-t border-white/10 px-1 pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
            <span>Cengen system flow</span>
            <span>Illustrative</span>
          </div>
        </div>

        <div
          className={`absolute -top-5 right-4 hidden rounded-xl border border-sky-500/25 bg-navy px-4 py-3 shadow-2xl sm:block ${reduce ? "" : "hero-float-a"}`}
          style={{ transform: "translate(calc(var(--px,0) * 10px), calc(var(--py,0) * 8px))" }}
          data-testid="hero-chip-lead"
        >
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">Lead intake</p>
          <p className="mt-1 font-display text-[13px] font-bold text-white">New enquiry · qualified</p>
          <p className="text-[11px] text-sky">Routed to sales · no retyping</p>
        </div>
        <div
          className={`absolute -bottom-9 left-3 hidden rounded-xl border border-sky-500/25 bg-navy px-4 py-3 shadow-2xl sm:block ${reduce ? "" : "hero-float-b"}`}
          style={{ transform: "translate(calc(var(--px,0) * -12px), calc(var(--py,0) * -9px))" }}
          data-testid="hero-chip-order"
        >
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-400">Operations</p>
          <p className="mt-1 font-display text-[13px] font-bold text-white">Order → stock → report</p>
          <p className="text-[11px] text-sky">One connected record</p>
        </div>
      </motion.div>
    </div>
  );
};

export default function HeroSection({ ready }) {
  const reduce = useReducedMotion();
  const anim = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      className="grid-bg relative flex min-h-screen items-center overflow-hidden pb-20 pt-28"
      onPointerMove={(e) => {
        if (reduce) return;
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        e.currentTarget.style.setProperty("--px", x.toFixed(3));
        e.currentTarget.style.setProperty("--py", y.toFixed(3));
      }}
    >
      <div className="glow-orb left-[8%] top-[16%] h-[420px] w-[420px] bg-cblue/25" aria-hidden="true" />
      <div className="glow-orb bottom-[6%] right-[4%] h-[360px] w-[360px] bg-sky/10" aria-hidden="true" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
        <div>
          <motion.p {...anim(0.05)} className="lbl" data-testid="hero-eyebrow">
            AI Engineering · Business Automation · ERP Systems
          </motion.p>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[4.2rem]">
            <KineticLines
              active={ready}
              lines={[
                <span key="a">Make your business</span>,
                <span key="b">work smarter.</span>,
                <span key="c" className="text-sky">Not harder.</span>,
              ]}
            />
          </h1>
          <motion.p {...anim(0.5)} className="mt-7 max-w-[36em] text-base leading-relaxed text-slate-300 sm:text-lg" data-testid="hero-supporting-copy">
            Practical AI agents, intelligent automation and business software that
            eliminate operational friction and help businesses move faster.
          </motion.p>
          <motion.div {...anim(0.62)} className="mt-9 flex flex-wrap gap-4">
            <button
              type="button"
              data-testid="hero-cta-discuss-project"
              onClick={() => scrollToId("contact")}
              className="btn-primary"
            >
              Discuss a Project <ArrowUpRight size={16} strokeWidth={2.4} />
            </button>
            <button
              type="button"
              data-testid="hero-cta-explore-capabilities"
              onClick={() => scrollToId("solutions")}
              className="btn-ghost"
            >
              Explore Our Capabilities <ArrowDown size={16} strokeWidth={2.4} />
            </button>
          </motion.div>
          <motion.div {...anim(0.74)} className="mt-12 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-slate-500">
            <span>AI agents</span>
            <span>Workflow automation</span>
            <span>ERPNext &amp; Frappe</span>
            <span>Custom software</span>
          </motion.div>
        </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 34 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 34 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <PipelineVisual />
      </motion.div>
      </div>
    </section>
  );
}
