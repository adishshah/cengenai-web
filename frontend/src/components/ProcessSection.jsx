import { Reveal } from "@/lib/motion";

const STEPS = [
  ["Discover", "Goals, constraints and the people involved — mapped before anything is built."],
  ["Map the process", "Today's workflow written down and agreed, so we fix the real problem."],
  ["Prototype", "A working version you can click early — decisions get easier."],
  ["Build & integrate", "Connected to your tools stage by stage, with review gates you approve."],
  ["Deploy, document & improve", "Launch, handover, training — then refinement as the team settles in."],
];

export default function ProcessSection() {
  return (
    <section className="lt noise relative py-24 sm:py-28" id="approach">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <span className="lbl">07 — Approach</span>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            You stay in control <span className="text-cblue">at every stage.</span>
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-8 lg:grid-cols-5" data-testid="process-steps">
          {STEPS.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={0.06 * i}>
              <div className="relative border-t-2 border-cblue/60 pt-5">
                <span className="absolute -top-[5px] left-0 h-2 w-2 rounded-full bg-cblue" aria-hidden="true" />
                <p className="font-mono text-[11px] tracking-[0.2em] text-cblue">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-[1.05rem] font-bold text-navy">{t}</h3>
                <p className="mt-2 text-[0.87rem] leading-relaxed text-slate-600">{d}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.15}>
          <p className="mt-12 max-w-3xl text-[0.95rem] leading-relaxed text-slate-600">
            Each stage ends with a review gate where you approve scope and
            acceptance criteria. Your team is involved throughout — and the
            system, access and documentation are yours at handover.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
