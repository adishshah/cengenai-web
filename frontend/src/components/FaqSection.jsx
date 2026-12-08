import { useState } from "react";
import { Reveal } from "@/lib/motion";

const FAQS = [
  ["Do I need to know exactly what to build?", "No. Many projects start with a problem, like slow follow-ups on enquiries. We map the process first and propose options — including simpler ones that don't need AI at all."],
  ["Can you work with our existing software?", "Usually, yes — through APIs, exports or lightweight integrations. We confirm feasibility during discovery before promising anything."],
  ["Do you implement ERPNext?", "Yes: discovery, implementation, configuration, custom Frappe apps, data migration, training and ongoing support."],
  ["How long does a project take?", "It depends on scope. After discovery we give a staged timeline. Small prototypes can be quick; full ERP rollouts take longer and run in phases."],
  ["Can AI actions require human approval?", "Yes. We design approval steps for customer-facing or high-impact actions, and keep logs of what the system did."],
  ["How is our data handled?", "We collect only what the project needs, agree access up front, and avoid unnecessary copies. Specific terms are confirmed in writing for each project."],
  ["What happens after launch?", "You receive documentation and training. Support and further improvements can continue under a separate agreement."],
  ["How are projects priced?", "By scope, after discovery — with clear stages and deliverables. We discuss options on the first call."],
];

export default function FaqSection() {
  const [open, setOpen] = useState(-1);

  return (
    <section className="lt noise relative py-24 sm:py-28" id="faq">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <span className="lbl">09 — Questions</span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Fair questions, <span className="text-cblue">straight answers.</span>
          </h2>
        </Reveal>

        <div className="mt-12" data-testid="faq-accordion">
          {FAQS.map(([q, a], i) => (
            <Reveal key={q} delay={0.03 * i}>
              <div className="border-b border-navy/10">
                <button
                  type="button"
                  data-testid={`faq-accordion-trigger-${i + 1}`}
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-display text-[1.02rem] font-bold text-navy">{q}</span>
                  <span
                    className={`shrink-0 text-cblue transition-transform duration-300 ${open === i ? "rotate-45" : ""}`}
                    aria-hidden="true"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M8 1v14M1 8h14" />
                    </svg>
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300"
                  style={{ gridTemplateRows: open === i ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-[0.93rem] leading-relaxed text-slate-600">{a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
