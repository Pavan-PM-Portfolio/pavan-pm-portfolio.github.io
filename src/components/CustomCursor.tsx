"use client";

import { useEffect, useRef } from "react";
import { isTouchDevice, prefersReducedMotion } from "@/lib/utils";

const HOVER_SELECTOR = "a, button, [role='button'], [data-cursor], input, label, summary";

/** Desktop-only cursor: LERP'd outer ring, inner dot, hover expansion, magnetic [data-magnetic] targets. */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");
    dot.style.display = "block";
    ring.style.display = "block";

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...mouse };
    let visible = false;
    let magnet: HTMLElement | null = null;
    const magnetOffset = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const setVisible = (v: boolean) => {
      visible = v;
      dot.style.opacity = v ? "1" : "0";
      ring.style.opacity = v ? "1" : "0";
    };
    setVisible(false);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target as Element | null;
      const hoverEl = target?.closest?.(HOVER_SELECTOR);
      ring.classList.toggle("is-hover", Boolean(hoverEl));

      const m = target?.closest?.("[data-magnetic]") as HTMLElement | null;
      if (m !== magnet) {
        if (magnet) magnet.style.transform = "";
        magnet = m;
      }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        // Subtract the element's current pull so the rect centre stays stable.
        magnetOffset.x = (e.clientX - (r.left - current.x + r.width / 2)) * 0.28;
        magnetOffset.y = (e.clientY - (r.top - current.y + r.height / 2)) * 0.28;
      }
    };
    const onLeave = () => setVisible(false);
    const onDown = () => ring.classList.add("is-down");
    const onUp = () => ring.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let raf = 0;
    const tick = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.16;
      ringPos.y += (mouse.y - ringPos.y) * 0.16;
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;

      if (magnet) {
        current.x += (magnetOffset.x - current.x) * 0.2;
        current.y += (magnetOffset.y - current.y) * 0.2;
        magnet.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      } else {
        current.x = 0;
        current.y = 0;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
      if (magnet) magnet.style.transform = "";
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-ring" style={{ display: "none" }} aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" style={{ display: "none" }} aria-hidden="true" />
    </>
  );
}
