"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { systemCapabilities, systemFlow } from "@/lib/data";
import { cn } from "@/lib/utils";
import Reveal from "../Reveal";
import SectionHeader from "../SectionHeader";

type Cap = (typeof systemCapabilities)[number];

export default function Systems() {
  const [active, setActive] = useState(0);
  const [capHover, setCapHover] = useState<Cap | null>(null);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });

  // Walk the flow automatically until the visitor takes over.
  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % systemFlow.length), 2200);
    return () => window.clearInterval(id);
  }, [auto, inView, reduce]);

  const activeNode = systemFlow[active];
  const litCaps = new Set<string>(capHover ? [capHover] : activeNode.caps);
  const nodeLit = (i: number) =>
    capHover ? (systemFlow[i].caps as readonly string[]).includes(capHover) : i === active;

  const take = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <section
      id="systems"
      data-nav="systems"
      aria-labelledby="systems-title"
      className="relative px-[var(--gutter)] py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]" ref={ref}>
        <SectionHeader
          id="systems-title"
          index="04"
          eyebrow="Systems thinking"
          title={
            <>
              How the <span className="gradient-crimson">system</span>
              <br />
              fits together.
            </>
          }
          kicker="Operational products live or die on the chain between a person and a decision. This is the chain I design for — select any stage to see what has to hold it up."
        />

        <Reveal>
          <div className="panel grid-lines relative overflow-hidden p-5 md:p-8">
            <div className="mb-8 flex items-center justify-between">
              <span className="label">Flow · user → AI</span>
              <button
                type="button"
                onClick={() => setAuto((v) => !v)}
                className="rounded-full border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:border-bright-red hover:text-text"
                aria-pressed={auto}
              >
                {auto ? "Auto-walk on" : "Auto-walk paused"}
              </button>
            </div>

            <ol className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-8 lg:gap-0" aria-label="System flow">
              {/* travelling packet on desktop */}
              {!reduce ? (
                <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-px bg-line lg:block">
                  <motion.span
                    className="absolute -top-[2px] h-[5px] w-10 rounded-full bg-bright-red shadow-[0_0_14px_rgba(224,0,42,0.9)]"
                    animate={{ left: ["0%", "100%"] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
                  />
                </span>
              ) : null}
              {systemFlow.map((n, i) => {
                const lit = nodeLit(i);
                return (
                  <li key={n.id} className="relative lg:px-1.5">
                    <button
                      type="button"
                      onClick={() => take(i)}
                      onMouseEnter={() => take(i)}
                      onFocus={() => take(i)}
                      aria-pressed={i === active && !capHover}
                      className={cn(
                        "relative z-10 flex w-full items-center justify-between gap-3 border px-4 py-4 text-left transition-all duration-300 lg:flex-col lg:items-start lg:py-6",
                        lit
                          ? "border-bright-red bg-[#1a0409] shadow-[0_0_36px_rgba(196,0,36,0.35)]"
                          : "border-line bg-[#080808] hover:border-[var(--border-strong)]",
                      )}
                    >
                      <span className={cn("font-mono text-[10px] tracking-[0.2em]", lit ? "text-bright-red" : "text-muted")}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-xl font-medium uppercase leading-tight lg:text-[1.35rem]">
                        {n.label}
                      </span>
                    </button>
                    {i < systemFlow.length - 1 ? (
                      <span aria-hidden="true" className="mx-auto block h-3 w-px bg-line sm:hidden" />
                    ) : null}
                  </li>
                );
              })}
            </ol>

            <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-[1fr_2fr]">
              <div aria-live="polite">
                <p className="label">Stage</p>
                <p className="mt-2 font-display text-4xl font-semibold uppercase md:text-5xl">
                  {capHover ? capHover : activeNode.label}
                </p>
                <p className="mt-2 text-sm text-muted">
                  {capHover
                    ? "Stages that depend on this capability are highlighted above."
                    : `Held up by ${activeNode.caps.join(", ").toLowerCase()}.`}
                </p>
              </div>
              <div>
                <p className="label mb-4">Related capabilities</p>
                <ul className="flex flex-wrap gap-2" onMouseLeave={() => setCapHover(null)}>
                  {systemCapabilities.map((c) => {
                    const on = litCaps.has(c);
                    return (
                      <li key={c}>
                        <button
                          type="button"
                          onMouseEnter={() => {
                            setAuto(false);
                            setCapHover(c);
                          }}
                          onFocus={() => {
                            setAuto(false);
                            setCapHover(c);
                          }}
                          onBlur={() => setCapHover(null)}
                          className={cn(
                            "rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all duration-300",
                            on
                              ? "border-bright-red bg-crimson text-white shadow-[0_0_20px_rgba(196,0,36,0.4)]"
                              : "border-line text-muted hover:text-text",
                          )}
                        >
                          {c}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          A way of thinking about operational products — not a proprietary architecture diagram.
        </p>
      </div>
    </section>
  );
}
