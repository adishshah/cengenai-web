const ITEMS = [
  "Practical AI agents",
  "Workflow automation",
  "ERPNext & Frappe",
  "Custom business software",
  "Human oversight by design",
  "Connected operations",
  "Surat, Gujarat, India",
];

export default function Marquee() {
  return (
    <div className="marquee border-y border-sky-500/10 bg-navy/60 py-5" aria-label="What Cengen builds" data-testid="brand-marquee">
      <div className="marquee-track font-mono text-[11px] uppercase tracking-[0.26em] text-slate-400">
        {ITEMS.map((t) => (
          <span key={t} className="inline-flex items-center gap-3.5">
            {t}
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky/70" aria-hidden="true" />
          </span>
        ))}
        <span className="inline-flex items-center gap-3.5" aria-hidden="true">
          {ITEMS.map((t) => (
            <span key={`d-${t}`} className="inline-flex items-center gap-3.5">
              {t}
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-sky/70" />
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
