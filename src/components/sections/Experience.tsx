"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { experience, type ExpFilter } from "@/lib/data";
import { cn } from "@/lib/utils";
import SectionHeader from "../SectionHeader";

const filters: { id: ExpFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "product", label: "Product" },
  { id: "business", label: "Business" },
  { id: "operations", label: "Operations" },
];

const spring = { type: "spring" as const, stiffness: 260, damping: 30, mass: 0.8 };

export default function Experience() {
  const [filter, setFilter] = useState<ExpFilter>("all");
  const reduce = useReducedMotionSafe();
  const items = experience.filter((e) => filter === "all" || e.tags.includes(filter));
  const t = reduce ? { duration: 0 } : spring;

  return (
    <section
      id="experience"
      data-nav="experience"
      aria-labelledby="experience-title"
      className="relative px-[var(--gutter)] py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          id="experience-title"
          index="06"
          eyebrow="Experience"
          title={
            <>
              From the <span className="gradient-crimson">floor</span>
              <br />
              to the build.
            </>
          }
          kicker="Contact-centre floor → business ownership → product management → product and system building."
        />

        <LayoutGroup>
          <div role="group" aria-label="Filter experience" className="mb-12 flex flex-wrap gap-2 md:mb-16">
            {filters.map((f) => {
              const on = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={on}
                  className={cn(
                    "relative rounded-full border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors",
                    on ? "border-transparent text-white" : "border-line text-muted hover:text-text",
                  )}
                >
                  {on ? (
                    <motion.span layoutId="exp-filter" transition={t} className="absolute inset-0 rounded-full bg-crimson" aria-hidden="true" />
                  ) : null}
                  <span className="relative">{f.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative">
            {/* glowing spine */}
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-bright-red via-bright-red/40 to-transparent shadow-[0_0_14px_rgba(224,0,42,0.6)] lg:left-1/2"
            />
            <motion.ol layout transition={t} className="relative space-y-8 lg:space-y-0">
              <AnimatePresence mode="popLayout" initial={false}>
                {items.map((e, i) => {
                  const right = i % 2 === 1;
                  return (
                    <motion.li
                      key={e.company}
                      layout
                      initial={reduce ? false : { opacity: 0, y: 30, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.98 }}
                      transition={t}
                      className="relative grid pl-8 lg:grid-cols-2 lg:pl-0 lg:[&:not(:first-child)]:-mt-10"
                    >
                      {/* node */}
                      <span
                        aria-hidden="true"
                        className="absolute left-[3px] top-8 h-[9px] w-[9px] rotate-45 border border-bright-red bg-bg lg:left-1/2 lg:-ml-[4px]"
                      />
                      <div className={cn("lg:py-6", right ? "lg:col-start-2 lg:pl-16" : "lg:pr-16")}>
                        <article className="laser panel p-6 md:p-8">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-bright-red">{e.period}</span>
                            <span className="flex gap-1.5">
                              {e.tags.map((tag) => (
                                <span key={tag} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                                  {tag}
                                </span>
                              ))}
                            </span>
                          </div>
                          <h3 className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold uppercase leading-none">
                            {e.company}
                          </h3>
                          <p className="mt-2 text-base text-text/80">{e.title}</p>

                          {e.summary ? <p className="mt-5 leading-relaxed text-muted">{e.summary}</p> : null}

                          {e.progression ? (
                            <div className="mt-6">
                              <p className="label mb-3">Career progression</p>
                              <ol className="flex flex-wrap items-center gap-x-2 gap-y-2">
                                {e.progression.map((step, si) => (
                                  <li key={step} className="flex items-center gap-2">
                                    <span className={cn("text-sm", si === e.progression!.length - 1 ? "text-text" : "text-muted")}>{step}</span>
                                    {si < e.progression!.length - 1 ? (
                                      <span className="text-bright-red" aria-hidden="true">/</span>
                                    ) : null}
                                  </li>
                                ))}
                              </ol>
                            </div>
                          ) : null}

                          {e.metrics ? (
                            <div className="mt-6">
                              <p className="label mb-3">Verified metrics</p>
                              <ul className="grid grid-cols-2 gap-px bg-[var(--border)] sm:grid-cols-3">
                                {e.metrics.map((m) => (
                                  <li key={m} className="bg-[#070707] px-3 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-text/90">
                                    {m}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : null}

                          {e.highlights ? (
                            <div className="mt-6">
                              <p className="label mb-3">Highlights</p>
                              <ul className="flex flex-wrap gap-2">
                                {e.highlights.map((h) => (
                                  <li key={h} className="rounded-full border border-line px-3 py-1.5 text-[13px] text-text/85">
                                    {h}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : null}
                        </article>
                      </div>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </motion.ol>
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}
