import { useState } from "react";
import { Reveal } from "@/lib/motion";
import { ArrowUpRight, MessageCircle, Calendar, Mail } from "lucide-react";
import { CONFIG, LINKS, CONTACT_AVAILABLE } from "@/config";

export default function ContactSection() {
  const [form, setForm] = useState({ n: "", e: "", c: "", x: "", k: false });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  if (!CONTACT_AVAILABLE) return null;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const submit = (ev) => {
    ev.preventDefault();
    const ers = {};
    if (!form.n.trim()) ers.n = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.e)) ers.e = "Please enter a valid business email.";
    if (!form.c.trim()) ers.c = "Please enter your company.";
    if (form.x.trim().length < 10) ers.x = "Please describe your project in a sentence or two.";
    if (!form.k) ers.k = "Please tick the consent box to continue.";
    setErrors(ers);
    if (Object.keys(ers).length) {
      setStatus({ ok: false, msg: "Please fix the highlighted fields." });
      return;
    }
    const subject = `Project enquiry — ${form.c}`;
    const body = `Name: ${form.n}\nEmail: ${form.e}\nCompany: ${form.c}\n\n${form.x}`;
    setStatus({
      ok: true,
      msg: "Your email app should open with the message ready — press Send there. Nothing has been sent or stored by this website.",
      copy: `${subject}\n\n${body}`,
    });
    window.location.href = `mailto:${CONFIG.BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const copy = async () => {
    if (!status?.copy) return;
    try {
      await navigator.clipboard.writeText(status.copy);
      setStatus((s) => ({ ...s, msg: s.msg + " Copied to clipboard." }));
    } catch {
      setStatus((s) => ({ ...s, msg: s.msg + " Copy failed — please copy manually." }));
    }
  };

  const channels = [
    LINKS.booking && { icon: Calendar, label: "Book a discovery call", href: LINKS.booking, tid: "contact-link-booking" },
    LINKS.whatsapp && { icon: MessageCircle, label: "WhatsApp us", href: LINKS.whatsapp, tid: "contact-link-whatsapp" },
    LINKS.email && { icon: Mail, label: CONFIG.BUSINESS_EMAIL, href: LINKS.email, tid: "contact-link-email" },
  ].filter(Boolean);

  const field = (id, label, El, err) => (
    <div>
      <label htmlFor={`contact-${id}`} className="block font-body text-sm font-semibold text-white">
        {label}
      </label>
      {El}
      {err && <p className="mt-1 text-xs text-red-400" role="alert">{err}</p>}
    </div>
  );

  const inputCls = (bad) =>
    `mt-2 w-full rounded-lg border bg-ink p-3.5 font-body text-sm text-slate-200 placeholder:text-slate-600 focus:border-sky ${bad ? "border-red-500/70" : "border-sky-500/25"}`;

  return (
    <section className="relative py-24 sm:py-28" id="contact" data-testid="contact-section">
      <div className="glow-orb left-[10%] top-[10%] h-[380px] w-[380px] bg-cblue/20" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <span className="lbl">10 — Contact</span>
          <h2 className="mt-5 max-w-xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tell us what slows your business <span className="text-sky">down.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-slate-400">
            Start with a conversation. We'll understand the workflow and suggest a
            practical next step — with no obligation.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            {channels.map((ch) => (
              <a
                key={ch.tid}
                data-testid={ch.tid}
                href={ch.href}
                {...(ch.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="card-surface group inline-flex items-center gap-4 px-5 py-4"
              >
                <ch.icon size={19} className="text-sky" aria-hidden="true" />
                <span className="font-display text-[0.95rem] font-bold text-white">{ch.label}</span>
                <ArrowUpRight size={16} className="ml-auto text-slate-500 transition group-hover:text-sky" aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="mt-6 max-w-md font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500" data-testid="contact-placeholder-note">
            Pre-launch note: contact details above are placeholders — replace in config before launch
          </p>
        </Reveal>

        {LINKS.email && (
          <Reveal delay={0.1}>
            <form onSubmit={submit} noValidate className="card-surface space-y-5 p-7 sm:p-8" data-testid="contact-form">
              {field("name", "Name",
                <input id="contact-name" data-testid="contact-input-name" autoComplete="name" value={form.n} onChange={set("n")} aria-invalid={!!errors.n} className={inputCls(errors.n)} placeholder="Your name" />,
                errors.n)}
              {field("email", "Business email",
                <input id="contact-email" data-testid="contact-input-email" type="email" autoComplete="email" value={form.e} onChange={set("e")} aria-invalid={!!errors.e} className={inputCls(errors.e)} placeholder="you@company.com" />,
                errors.e)}
              {field("company", "Company",
                <input id="contact-company" data-testid="contact-input-company" autoComplete="organization" value={form.c} onChange={set("c")} aria-invalid={!!errors.c} className={inputCls(errors.c)} placeholder="Company name" />,
                errors.c)}
              {field("message", "Project description",
                <textarea id="contact-message" data-testid="contact-input-message" rows={4} maxLength={800} value={form.x} onChange={set("x")} aria-invalid={!!errors.x} className={inputCls(errors.x)} placeholder="What is slowing your business down?" />,
                errors.x)}
              <div>
                <label htmlFor="contact-consent" className="flex gap-3 text-[0.83rem] leading-relaxed text-slate-400">
                  <input id="contact-consent" data-testid="contact-consent-checkbox" type="checkbox" checked={form.k} onChange={set("k")} className="mt-1 h-4 w-4 accent-[#38BDF8]" />
                  <span>
                    I agree Cengen AI may use these details to reply to my enquiry,
                    as described in the privacy policy below.
                  </span>
                </label>
                {errors.k && <p className="mt-1 text-xs text-red-400" role="alert">{errors.k}</p>}
              </div>
              <button type="submit" data-testid="contact-submit-button" className="btn-primary w-full justify-center">
                Prepare email <ArrowUpRight size={15} strokeWidth={2.4} />
              </button>
              {status && (
                <p role="status" data-testid="contact-status" className={`text-sm leading-relaxed ${status.ok ? "text-emerald-400" : "text-red-400"}`}>
                  {status.msg}
                  {status.ok && status.copy && (
                    <>
                      {" "}
                      <button type="button" onClick={copy} data-testid="contact-copy-button" className="font-semibold text-sky underline">
                        Copy the message
                      </button>
                    </>
                  )}
                </p>
              )}
              <p className="text-[11px] leading-relaxed text-slate-500">
                This opens your email app with a prepared message. You decide
                whether to send it — this website does not send or store anything.
              </p>
            </form>
          </Reveal>
        )}
      </div>
    </section>
  );
}
