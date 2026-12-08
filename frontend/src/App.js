import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import "@/App.css";
import CinematicIntro from "@/components/CinematicIntro";
import Navbar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import Marquee from "@/components/Marquee";
import ProblemsSection from "@/components/ProblemsSection";
import ServicesSection from "@/components/ServicesSection";
import WorkflowSection from "@/components/WorkflowSection";
import IndustriesSection from "@/components/IndustriesSection";
import DemosSection from "@/components/DemosSection";
import PrinciplesSection from "@/components/PrinciplesSection";
import ProcessSection from "@/components/ProcessSection";
import FounderSection from "@/components/FounderSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ErrorBoundary from "@/components/ErrorBoundary";

const INTRO_SEEN_KEY = "cengen_intro_seen";
const reduceMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function App() {
  const [introDone, setIntroDone] = useState(() => {
    try {
      return sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
    } catch {
      return true;
    }
  });
  const lenisRef = useRef(null);

  useEffect(() => {
    if (reduceMotion()) return undefined;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let raf = 0;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current || window.__lenis;
    if (!introDone) {
      document.documentElement.style.overflow = "hidden";
      if (lenis) lenis.stop();
    } else {
      document.documentElement.style.overflow = "";
      if (lenis) lenis.start();
    }
  }, [introDone]);

  const handleIntroDone = () => {
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      /* private mode — intro simply plays each visit */
    }
    setIntroDone(true);
  };

  const replayIntro = () => {
    try {
      sessionStorage.removeItem(INTRO_SEEN_KEY);
    } catch {
      /* noop */
    }
    window.scrollTo(0, 0);
    setIntroDone(false);
  };

  return (
    <ErrorBoundary>
      {!introDone && <CinematicIntro onDone={handleIntroDone} />}
      <Navbar ready={introDone} />
      <main id="top">
        <HeroSection ready={introDone} />
        <Marquee />
        <ProblemsSection />
        <ServicesSection />
        <WorkflowSection />
        <IndustriesSection />
        <DemosSection />
        <PrinciplesSection />
        <ProcessSection />
        <FounderSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer onReplayIntro={replayIntro} />
    </ErrorBoundary>
  );
}

export default App;