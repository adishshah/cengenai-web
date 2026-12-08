import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/brand/CMark";
import { scrollToId } from "@/lib/motion";
import { CONTACT_AVAILABLE } from "@/config";

const LINKS = [
  { id: "solutions", label: "Solutions" },
  { id: "workflow", label: "Workflow" },
  { id: "industries", label: "Industries" },
  { id: "demos", label: "Live demos" },
  { id: "approach", label: "Approach" },
  { id: "faq", label: "FAQ" },
];

export default function Navbar({ ready }) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 250 : 0);
  };

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : { y: -70, opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-40 border-b border-sky-500/10 bg-ink/80 backdrop-blur-xl"
      data-testid="cengen-navbar"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          data-testid="nav-link-home"
          onClick={(e) => {
            e.preventDefault();
            go("top");
          }}
          className="shrink-0"
          aria-label="Cengen AI — back to top"
        >
          <Wordmark markSize={28} />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <button
              key={l.id}
              type="button"
              data-testid={`nav-link-${l.id}`}
              onClick={() => go(l.id)}
              className="font-body text-[0.86rem] font-medium text-slate-300 transition hover:text-white"
            >
              {l.label}
            </button>
          ))}
          {CONTACT_AVAILABLE && (
            <button
              type="button"
              data-testid="nav-cta-discuss"
              onClick={() => go("contact")}
              className="btn-primary !px-5 !py-2.5 !text-[0.85rem]"
            >
              Discuss a project <ArrowUpRight size={15} strokeWidth={2.4} />
            </button>
          )}
        </nav>

        <button
          type="button"
          className="rounded-md border border-white/25 p-2 text-white lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          data-testid="nav-mobile-toggle"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <motion.div
        style={{ scaleX: progress }}
        className="h-[2px] origin-left bg-gradient-to-r from-cblue via-sky to-vio"
        data-testid="nav-scroll-progress"
      />

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden border-b border-sky-500/10 bg-ink/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {LINKS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  data-testid={`nav-link-mobile-${l.id}`}
                  onClick={() => go(l.id)}
                  className="rounded-md px-3 py-2.5 text-left font-body text-[0.95rem] text-slate-200 transition hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </button>
              ))}
              {CONTACT_AVAILABLE && (
                <button
                  type="button"
                  data-testid="nav-cta-mobile-discuss"
                  onClick={() => go("contact")}
                  className="btn-primary mt-2 justify-center"
                >
                  Discuss a project <ArrowUpRight size={15} strokeWidth={2.4} />
                </button>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
