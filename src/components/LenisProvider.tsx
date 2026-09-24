"use client";

import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/utils";

type ScrollToFn = (target: string | number, opts?: { offset?: number; immediate?: boolean }) => void;

const LenisContext = createContext<ScrollToFn>(() => {});

export function useScrollTo() {
  return useContext(LenisContext);
}

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback<ScrollToFn>((target, opts) => {
    const offset = opts?.offset ?? 0;
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, { offset, immediate: opts?.immediate, duration: 1.4 });
      return;
    }
    // Reduced motion / no Lenis: native jump.
    if (typeof target === "number") {
      window.scrollTo({ top: target + offset });
    } else {
      const el = document.querySelector(target);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LenisContext.Provider value={scrollTo}>{children}</LenisContext.Provider>
    </MotionConfig>
  );
}
