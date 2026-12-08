import { useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -76 });
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export const Reveal = ({ children, delay = 0, y = 28, className = "", as = "div" }) => {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
};

/* masked line-by-line reveal for display headlines.
   `active`: when defined, the reveal waits for this flag (e.g. until the
   cinematic intro finishes) instead of firing on first scroll-into-view. */
export const KineticLines = ({ lines, className = "", lineClassName = "", active }) => {
  const reduce = useReducedMotion();
  const show = active === undefined ? true : active;
  const anim = { y: show ? 0 : "110%" };
  const at = active === undefined
    ? { whileInView: { y: 0 }, viewport: { once: true, amount: 0.4 } }
    : { animate: anim };
  if (reduce) {
    return (
      <span className={className}>
        {lines.map((l, i) => (
          <span key={i} className={lineClassName}>{l}</span>
        ))}
      </span>
    );
  }
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span className={`mask-line ${lineClassName}`} key={i}>
          <motion.span
            initial={{ y: "110%" }}
            {...at}
            transition={{ duration: 0.85, delay: show ? i * 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

export const useParallax = (strength = 14) => {
  const reduce = useReducedMotion();
  const handler = useCallback(
    (e) => {
      if (reduce) return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX / r.width - 0.5) * 2;
      const y = (e.clientY / r.height - 0.5) * 2;
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
    },
    [reduce]
  );
  return { onPointerMove: handler, style: { ["--px"]: 0, ["--py"]: 0 } };
};
