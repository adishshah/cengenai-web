import { Wordmark } from "@/components/brand/CMark";
import { scrollToId } from "@/lib/motion";
import { CONFIG, LINKS, CONTACT_AVAILABLE } from "@/config";

const NAV = [
  ["Solutions", "solutions"],
  ["Workflow", "workflow"],
  ["Industries", "industries"],
  ["Live demos", "demos"],
  ["Approach", "approach"],
  ["FAQ", "faq"],
];

export default function Footer({ onReplayIntro }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-sky-500/10 bg-ink" data-testid="site-footer">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Wordmark markSize={30} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Practical AI systems, business automation and connected software —
              engineered in {CONFIG.LOCATION}.
            </p>
            <button
              type="button"
              onClick={onReplayIntro}
              data-testid="replay-cinematic-intro-button"
              className="mt-6 rounded-md border border-sky-500/30 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-sky transition hover:border-sky hover:text-white"
            >
              Replay intro
            </button>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-sm font-bold text-white">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV.map(([label, id]) => (
                <li key={id}>
                  <button
                    type="button"
                    data-testid={`footer-link-${id}`}
                    onClick={() => scrollToId(id)}
                    className="text-sm text-slate-400 transition hover:text-white"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-bold text-white">Reach us</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CONTACT_AVAILABLE && (
                <li className="text-slate-400">{CONFIG.LOCATION}</li>
              )}
              {LINKS.email && (
                <li><a data-testid="footer-link-email" href={LINKS.email} className="text-slate-300 transition hover:text-white">{CONFIG.BUSINESS_EMAIL}</a></li>
              )}
              {LINKS.whatsapp && (
                <li><a data-testid="footer-link-whatsapp" href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white">WhatsApp</a></li>
              )}
              {LINKS.booking && (
                <li><a data-testid="footer-link-booking" href={LINKS.booking} target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white">Book a call</a></li>
              )}
              {LINKS.linkedin && (
                <li><a data-testid="footer-link-linkedin" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white">LinkedIn</a></li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 max-w-3xl border-t border-white/8 pt-10" id="privacy" data-testid="privacy-policy">
          <h2 className="font-display text-sm font-bold text-white">Privacy policy</h2>
          <div className="mt-4 space-y-3 text-[0.84rem] leading-relaxed text-slate-500">
            <p>
              <b className="text-slate-300">What we ask for:</b> name, business
              email, company and a project description, plus your consent. We ask
              only so we can reply to your enquiry.
            </p>
            <p>
              <b className="text-slate-300">How it works:</b> the form opens a
              pre-filled email in your own email application. You decide whether
              to send it. This website does not store or transmit form contents
              and has no database.
            </p>
            <p>
              <b className="text-slate-300">Once you send an email:</b> it reaches
              our mailbox and is handled through your and our email providers. We
              use it only to respond to you and do not sell it. To ask what we
              hold about you, or to have it deleted, email us at the address shown
              above.
            </p>
            <p>
              <b className="text-slate-300">Third parties:</b> this site loads
              fonts from Google Fonts. It uses no analytics or advertising
              cookies. We make no compliance or certification claims.
            </p>
          </div>
        </div>

        <p className="mt-10 text-[11px] text-slate-600">
          © {year} Cengen AI. Demonstrations and scenarios are illustrative;
          contact details are placeholders until launch.
        </p>
      </div>
    </footer>
  );
}
