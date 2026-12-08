import { useState } from "react";
import { RotateCcw, Play } from "lucide-react";

/* ERPNext-style operations lifecycle: deterministic sample data, clearly labelled. */
const ITEMS = [
  { name: "Cotton fabric (roll)", stock: 120, price: 1850 },
  { name: "Steel bolts (box)", stock: 240, price: 640 },
  { name: "Pigment additive (drum)", stock: 80, price: 4200 },
];

const STEPS = ["Enquiry", "Quotation", "Sales order", "Purchase / stock", "Invoice", "Reporting"];

export default function ErpSimulator() {
  const [item, setItem] = useState(ITEMS[0]);
  const [qty, setQty] = useState(60);
  const [step, setStep] = useState(-1); // -1 idle
  const [runs, setRuns] = useState(0);

  const shortfall = Math.max(0, qty - item.stock);
  const fulfilled = Math.min(qty, item.stock);
  const tax = Math.round(fulfilled * item.price * 0.18);
  const total = Math.round(fulfilled * item.price + tax);
  const docIds = {
    enquiry: `ENQ-${1041 + runs}`,
    quote: `QT-${2087 + runs}`,
    so: `SO-${3120 + runs}`,
    pr: `PR-${88 + runs}`,
    inv: `INV-${5099 + runs}`,
  };

  const run = () => {
    setStep(0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    [1, 2, 3, 4, 5].forEach((s, i) => {
      setTimeout(() => {
        setStep(s + 1);
        if (s === 5) setRuns((r) => r + 1);
      }, reduce ? 0 : 700 * (i + 1));
    });
  };

  const reset = () => setStep(-1);

  const cards = [
    { t: "Enquiry", ok: step >= 1, body: `${docIds.enquiry} received — “${qty} × ${item.name}” from Northfield Supplies (sample)` },
    { t: "Quotation", ok: step >= 2, body: `${docIds.quote} sent — ${qty} × ${item.name} @ ₹${item.price.toLocaleString("en-IN")}/unit (sample pricing)` },
    { t: "Sales order", ok: step >= 3, body: `${docIds.so} confirmed — order accepted by customer, no re-entry of data` },
    {
      t: "Purchase / stock",
      ok: step >= 4,
      body: shortfall
        ? `${fulfilled} reserved from stock · shortfall of ${shortfall} → ${docIds.pr} draft purchase request (needs approval)`
        : "Fully available in stock — reserved for dispatch, no purchase needed",
    },
    {
      t: "Invoice",
      ok: step >= 5,
      body: `${docIds.inv} generated — subtotal ₹${(fulfilled * item.price).toLocaleString("en-IN")} + GST ₹${tax.toLocaleString("en-IN")} = ₹${total.toLocaleString("en-IN")} (sample tax treatment)`,
    },
    {
      t: "Reporting",
      ok: step >= 6,
      body: `Live view updated — ${runs || 1} order${runs ? "s" : ""} this session · ${qty} units · ₹${total.toLocaleString("en-IN")} value · exceptions: ${shortfall ? "stock shortfall flagged" : "none"}`,
    },
  ];

  return (
    <div className="card-surface p-6 sm:p-8" data-testid="erp-simulator">
      <p className="text-sm text-slate-400">
        A polished simulation of a connected ERPNext-style flow — enquiry to
        invoice with zero re-entry. Totals and stock are sample data.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <div>
          <label htmlFor="erp-item" className="block font-body text-sm font-semibold text-white">Item</label>
          <select
            id="erp-item"
            data-testid="erp-item-select"
            value={item.name}
            onChange={(e) => setItem(ITEMS.find((i) => i.name === e.target.value))}
            className="mt-2 w-full rounded-lg border border-sky-500/25 bg-ink p-3 font-body text-sm text-slate-200 focus:border-sky"
          >
            {ITEMS.map((i) => (
              <option key={i.name} value={i.name}>{i.name} — stock {i.stock}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="erp-qty" className="block font-body text-sm font-semibold text-white">Quantity</label>
          <input
            id="erp-qty"
            data-testid="erp-qty-input"
            type="number"
            min={1}
            max={999}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Math.min(999, +e.target.value || 1)))}
            className="mt-2 w-full rounded-lg border border-sky-500/25 bg-ink p-3 font-body text-sm text-slate-200 focus:border-sky"
          />
        </div>
        <div className="flex gap-3">
          <button type="button" data-testid="erp-run-button" onClick={run} disabled={step >= 0 && step < 6} className="btn-primary disabled:opacity-50">
            <Play size={15} /> Run the flow
          </button>
          <button type="button" data-testid="erp-reset-button" onClick={reset} className="btn-ghost !px-4" aria-label="Reset simulation">
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      <ol className="mt-8 grid gap-3 lg:grid-cols-2" data-testid="erp-stage-cards">
        {cards.map((c, i) => (
          <li
            key={c.t}
            data-testid={`erp-stage-${i + 1}`}
            className={`rounded-xl border p-4 transition-all duration-500 ${
              c.ok ? "border-sky/50 bg-elev/60 opacity-100" : "border-white/8 bg-navy/40 opacity-45"
            }`}
            aria-current={c.ok}
          >
            <p className="flex items-center justify-between font-display text-sm font-bold text-white">
              {String(i + 1).padStart(2, "0")} · {c.t}
              {c.ok && <span className="rounded-full bg-sky/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-sky">done</span>}
            </p>
            <p className="mono-row mt-2">{c.body}</p>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-[11px] text-slate-500">
        Demonstration only — this is not connected to any live ERPNext instance.
      </p>
    </div>
  );
}
