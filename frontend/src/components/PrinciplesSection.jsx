import { Reveal } from "@/lib/motion";
import { Wrench, Eye, FileText, RefreshCw, Users, ShieldCheck, KeyRound, Gauge } from "lucide-react";

const PRINCIPLES = [
  { icon: Wrench, t: "Practical engineering", d: "We define the problem and success criteria before choosing any technology." },
  { icon: Eye, t: "Transparent implementation", d: "You see what is being built, why, and — just as important — what it will not do." },
  { icon: FileText, t: "Documentation", d: "Every system ships with written documentation and training for your team." },
  { icon: RefreshCw, t: "Maintainability", d: "Simple, readable systems your own developers can pick up and extend." },
  { icon: Users, t: "Human oversight", d: "AI actions can require approval wherever the risk calls for it, with logs of what the system did." },
  { icon: ShieldCheck, t: "Security-conscious architecture", d: "Secrets stay server-side, inputs are validated, access is least-privilege by default." },
  { icon: KeyRound, t: "Clear ownership", d: "The system, its source code and its access belong to you at handover." },
  { icon: Gauge, t: "Sensible automation", d: "We automate what pays for itself and leave a human in the loop where judgement matters." },
];

export default function PrinciplesSection() {
  return (
    <section className="relative py-24 sm:py-28" id="why">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <span className="lbl">06 — Why Cengen</span>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Trust comes from <span className="text-sky">how we work.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {PRINCIPLES.map((p, i) => (
            <Reveal
              key={p.t}
              delay={0.04 * (i % 3)}
              className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <div className="card-surface group h-full p-6" data-testid={`principle-card-${i + 1}`}>
                <p.icon
                  size={22}
                  strokeWidth={1.8}
                  className="text-sky transition group-hover:scale-110"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-[1.02rem] font-bold text-white">{p.t}</h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-slate-400">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
