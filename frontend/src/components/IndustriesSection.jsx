import { Reveal } from "@/lib/motion";

const INDUSTRIES = [
  {
    id: "manufacturing",
    name: "Manufacturing & Engineering",
    img: "/assets/ind-manufacturing.jpg",
    problem: "Job status and material shortages live in chats and spreadsheets.",
    solution: "Production orders, stock and approvals in one ERPNext record, with alerts when a job is at risk.",
  },
  {
    id: "textiles",
    name: "Textiles & Apparel",
    img: "/assets/ind-textiles.jpg",
    problem: "Order variants, dye lots and sample approvals are hard to track across buyers.",
    solution: "Structured order and approval workflows, with automatic status updates to buyers.",
  },
  {
    id: "chemicals",
    name: "Chemicals",
    img: "/assets/ind-chemicals.jpg",
    problem: "Batch records and compliance paperwork are compiled by hand.",
    solution: "Digitised batch and document workflows with review steps and full traceability.",
  },
  {
    id: "wholesale",
    name: "Wholesale & Distribution",
    img: "/assets/ind-wholesale.jpg",
    problem: "Quotes, stock and payment follow-ups are reconciled late.",
    solution: "Connected sales, inventory and receivables, with live margin and outstanding reports.",
  },
  {
    id: "realestate",
    name: "Real Estate",
    img: "/assets/ind-realestate.jpg",
    problem: "Site-visit enquiries are followed up inconsistently across brokers and channels.",
    solution: "Instant qualification, CRM capture and scheduled site-visit follow-ups.",
  },
  {
    id: "education",
    name: "Education",
    img: "/assets/ind-education.jpg",
    problem: "Admission enquiries and fee follow-ups pile up during peak season.",
    solution: "An enquiry assistant plus automated reminders and a clear staff view of every applicant.",
  },
];

export default function IndustriesSection() {
  return (
    <section className="lt noise relative py-24 sm:py-28" id="industries">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <span className="lbl">04 — Industries</span>
          <h2 className="mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Where connected systems <span className="text-cblue">typically help.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-500">
            Plausible applications for businesses like these. These are scenarios
            we design for — not claims of past client projects.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.id} delay={0.05 * (i % 3)}>
              <article className="card-surface flex h-full flex-col overflow-hidden !p-0" data-testid={`industry-card-${ind.id}`}>
                <div className="duotone h-48 rounded-none border-0 border-b border-sky-500/10">
                  <img src={ind.img} alt={`${ind.name} — illustrative industry context`} loading="lazy" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg font-bold text-navy">{ind.name}</h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-slate-600">
                    <b className="font-semibold text-navy">Typical problem — </b>
                    {ind.problem}
                  </p>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-slate-600">
                    <b className="font-semibold text-cblue">How systems help — </b>
                    {ind.solution}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
