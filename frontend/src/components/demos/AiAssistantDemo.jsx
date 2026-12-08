import { useRef, useState } from "react";

/* Deterministic local simulation. Same input always produces the same output.
   No network calls, no API keys, nothing stored. */
const SCENARIOS = [
  "Hi, we run a textile unit in Surat. We need a quotation this month for 5000 m dyed rayon. Reach me at priya@example.com or 98765 43210.",
  "Urgent: our chemical distribution company needs a quote for 10 drums of pigment additive, with COA documents.",
  "Hi, what are your delivery times?",
  "Our website order form is not working since this morning, please help.",
];

export const analyseEnquiry = (text) => {
  const t = text.trim();
  const l = t.toLowerCase();
  const email = (t.match(/[\w.+-]+@[\w-]+\.[\w.]+/) || [""])[0];
  const phone = (t.match(/\+?\d[\d\s-]{8,}\d/) || [""])[0];
  const qty = (t.match(/(\d[\d,]*)\s*(m|meter|metre|unit|pcs|kg|drum|box|roll|ltr|litre)/i) || [""])[0];
  const material = (l.match(/rayon|fabric|yarn|pigment|drum|chemical|bolt|spare|machinery/) || [""])[0];
  const urgent = /urgent|asap|this month|today|immediately/.test(l);
  const isSupport = /not working|issue|problem|error/.test(l);
  const isSales = /quote|price|cost|buy|quotation|order/.test(l);

  const intent = isSupport ? "Support request" : isSales ? "Sales enquiry" : /deliver|ship|dispatch/.test(l) ? "FAQ question" : "General enquiry";

  let score = 0;
  if (isSales) score += 2;
  if (urgent) score += 2;
  if (email || phone) score += 1;
  if (qty) score += 1;
  const tier = score >= 4 ? "A — hot lead" : score >= 2 ? "B — qualified" : "C — nurture";
  const confidence = isSales || isSupport ? "94%" : "78%";

  const reply =
    intent === "FAQ question"
      ? "Thank you for reaching out. Standard delivery is 3–5 working days depending on the item (sample FAQ response)."
      : intent === "Support request"
      ? "Sorry about that — I've logged this with our support team along with your details. Someone will follow up shortly."
      : `Thank you for your interest${material ? ` in ${material}` : ""}. Could you share your target quantity${qty ? ` (we noted ${qty})` : ""}, delivery location and timeline so we can prepare an accurate quotation?`;

  const record = {
    id: `LEAD-DEMO-${(t.length * 7 + (l.charCodeAt(0) || 65)) % 900 + 100}`,
    fields: [
      ["company type", material === "rayon" || material === "fabric" || material === "yarn" ? "Textile" : material ? "Industrial" : "Unspecified"],
      ["quantity noted", qty || "—"],
      ["contact", email || (phone ? "phone only" : "—")],
      ["urgency", urgent ? "High" : "Normal"],
    ],
  };

  const handoff = tier.startsWith("C") && intent === "FAQ question"
    ? "Stay automated — answer from FAQ, tag for weekly review"
    : tier.startsWith("A")
    ? "Route to a senior human BEFORE sending — same working day"
    : "Assign to a human for approval before sending";

  return { intent, confidence, qty, material, email, phone, urgent, score, tier, reply, record, handoff };
};

const STAGE_LABELS = ["Intent detection", "Information extraction", "Lead qualification", "Suggested response", "Lead record", "Human handoff"];

export default function AiAssistantDemo() {
  const [text, setText] = useState(SCENARIOS[0]);
  const [result, setResult] = useState(null);
  const [shown, setShown] = useState(0);
  const [busy, setBusy] = useState(false);
  const timers = useRef([]);

  const run = () => {
    if (!text.trim() || busy) return;
    timers.current.forEach(clearTimeout);
    setBusy(true);
    const r = analyseEnquiry(text);
    setResult(r);
    setShown(0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    STAGE_LABELS.forEach((_, i) => {
      const d = reduce ? 0 : 340 * (i + 1);
      timers.current.push(setTimeout(() => {
        setShown(i + 1);
        if (i === STAGE_LABELS.length - 1) setBusy(false);
      }, d));
    });
  };

  return (
    <div className="card-surface p-6 sm:p-8" data-testid="ai-assistant-demo">
      <p className="text-sm text-slate-400">
        A fictional enquiry arrives. Watch how Cengen-style automation reads it,
        qualifies it and prepares the next action.
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Sample scenarios">
        {SCENARIOS.map((s, i) => (
          <button
            key={i}
            type="button"
            data-testid={`ai-demo-scenario-${i + 1}`}
            onClick={() => setText(s)}
            className="rounded-full border border-sky-500/25 px-4 py-1.5 font-body text-xs text-slate-300 transition hover:border-sky hover:text-white"
          >
            Scenario {i + 1}
          </button>
        ))}
      </div>

      <label htmlFor="demo-enquiry-text" className="mt-5 block font-body text-sm font-semibold text-white">
        Customer enquiry
      </label>
      <textarea
        id="demo-enquiry-text"
        data-testid="ai-demo-enquiry-input"
        rows={4}
        value={text}
        maxLength={600}
        onChange={(e) => setText(e.target.value)}
        className="mt-2 w-full rounded-lg border border-sky-500/25 bg-ink p-3.5 font-body text-sm text-slate-200 placeholder:text-slate-600 focus:border-sky"
        placeholder="Type or paste an example enquiry…"
      />
      <button
        type="button"
        data-testid="ai-demo-submit-button"
        onClick={run}
        disabled={busy}
        className="btn-primary mt-4 disabled:cursor-wait disabled:opacity-60"
      >
        {busy ? "Analysing…" : "Analyse enquiry"}
      </button>

      {result && (
        <div className="mt-7 space-y-3" aria-live="polite" data-testid="ai-demo-results">
          {STAGE_LABELS.map((label, i) =>
            shown > i ? (
              <StageCard key={label} n={i + 1} label={label} result={result} />
            ) : null
          )}
        </div>
      )}
    </div>
  );
}

const StageCard = ({ n, label, result }) => {
  const bodies = [
    <p className="mono-row"><b>Intent</b>: {result.intent} · confidence {result.confidence}</p>,
    <p className="mono-row">
      <b>Extracted</b>: quantity {result.qty || "—"} · material {result.material || "—"} · email {result.email || "—"} · phone {result.phone || "—"} · urgency {result.urgent ? "high" : "normal"}
    </p>,
    <p className="mono-row"><b>Tier</b>: {result.tier} · score {result.score}/6</p>,
    <p className="rounded-lg border border-sky-500/40 bg-navy/80 p-3 font-body text-sm text-slate-200">{result.reply}</p>,
    <p className="mono-row">
      <b>{result.record.id}</b> created · {result.record.fields.map(([k, v]) => `${k}: ${v}`).join(" · ")}
    </p>,
    <p className="mono-row"><b>Handoff</b>: {result.handoff}</p>,
  ];
  return (
    <div className="rounded-lg border border-sky-500/15 bg-elev/50 p-4" data-testid={`ai-demo-stage-${n}`}>
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky">
        {String(n).padStart(2, "0")} · {label}
      </p>
      <div className="mt-2">{bodies[n - 1]}</div>
    </div>
  );
};
