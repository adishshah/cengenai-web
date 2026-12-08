import { Reveal } from "@/lib/motion";
import { CMark } from "@/components/brand/CMark";
import { CONFIG } from "@/config";

/* Rendered only when CONFIG.FOUNDER_NAME and CONFIG.FOUNDER_BIO are both set.
   All copy lives in src/config.js. No portrait is shown: no verified founder
   photo exists yet. */
export default function FounderSection() {
  const { FOUNDER_NAME, FOUNDER_ROLE, FOUNDER_BIO, FOUNDER_HIGHLIGHTS, LOCATION } = CONFIG;
  if (!FOUNDER_NAME || !FOUNDER_BIO) return null;

  return (
    <section className="relative py-24 sm:py-28" id="about" data-testid="founder-section">
      <div className="glow-orb right-[12%] bottom-[10%] h-[300px] w-[300px] bg-vio/10" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="card-surface flex aspect-square max-w-sm items-center justify-center">
            <div className="text-center">
              <div className="flex justify-center">
                <CMark size={110} id="founder" />
              </div>
              {LOCATION && (
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
                  {LOCATION}
                </p>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="lbl">08 — About</span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Founder-led, <span className="text-sky">hands-on.</span>
          </h2>

          <div className="mt-6">
            <p className="font-display text-xl font-bold text-white" data-testid="founder-name">
              {FOUNDER_NAME}
            </p>
            {FOUNDER_ROLE && (
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-sky">
                {FOUNDER_ROLE}
              </p>
            )}
          </div>

          <p className="mt-4 max-w-2xl text-[0.98rem] leading-relaxed text-slate-300" data-testid="founder-bio">
            {FOUNDER_BIO}
          </p>

          {FOUNDER_HIGHLIGHTS?.length > 0 && (
            <dl className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3" data-testid="founder-highlights">
              {FOUNDER_HIGHLIGHTS.map(({ label, value }) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                    {label}
                  </dt>
                  <dd className="mt-2 text-sm leading-snug text-slate-200">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Reveal>
      </div>
    </section>
  );
}