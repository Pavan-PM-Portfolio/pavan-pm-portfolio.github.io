"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { aboutPanel, domains, profile, progression, trajectory } from "@/lib/data";
import Reveal from "../Reveal";
import SectionHeader from "../SectionHeader";

function Trajectory() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div className="mt-24 md:mt-36">
      <Reveal>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p className="max-w-3xl font-display text-[clamp(2rem,5.2vw,4.6rem)] font-semibold uppercase leading-[0.95]">
            I don&apos;t just manage products.
            <br />
            <span className="gradient-crimson">I build the systems behind them.</span>
          </p>
          <p className="label md:mb-2">Build trajectory · 2018 → now</p>
        </div>
      </Reveal>

      <ol ref={ref} className="relative mt-12 md:mt-16">
        {/* progress spine */}
        <span className="absolute bottom-0 left-[11px] top-0 w-px bg-line md:left-[15px]" aria-hidden="true" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-bright-red shadow-[0_0_12px_rgba(224,0,42,0.7)] md:left-[15px]"
          style={{ scaleY: reduce ? 1 : scaleY }}
        />
        {trajectory.map((t, i) => {
          const isNow = i === trajectory.length - 1;
          return (
            <Reveal as="li" key={t.name} delay={i * 0.04} className="relative">
              <div className="laser group grid grid-cols-[24px_1fr] items-baseline gap-x-5 border-b border-line py-5 md:grid-cols-[32px_minmax(0,1fr)_minmax(0,1fr)] md:gap-x-8 md:py-7">
                <span
                  aria-hidden="true"
                  className={
                    "relative top-[-0.15em] mx-auto block h-[9px] w-[9px] rotate-45 border " +
                    (isNow ? "border-bright-red bg-bright-red pulse-dot" : "border-muted bg-bg group-hover:border-bright-red")
                  }
                />
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-muted">0{i + 1}</span>
                  <span className="font-display text-[clamp(1.7rem,4.4vw,3.6rem)] font-semibold uppercase leading-none transition-colors group-hover:text-bright-red">
                    {t.name}
                  </span>
                  {isNow ? (
                    <span className="rounded-full border border-bright-red/60 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-bright-red">
                      Now
                    </span>
                  ) : null}
                </div>
                <p className="col-start-2 mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:col-start-3 md:mt-0 md:text-right md:text-xs">
                  {t.tag}
                </p>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      data-nav="about"
      aria-labelledby="about-title"
      className="relative px-[var(--gutter)] py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader
          id="about-title"
          index="02"
          eyebrow="About / System inspection"
          title={
            <>
              Product <span className="text-muted">×</span> Systems
              <br />
              <span className="text-muted">×</span> <span className="gradient-crimson">Business</span>
            </>
          }
          kicker={profile.positioning}
        />

        <Reveal>
          <div className="panel tick-corners overflow-hidden">
            {/* panel chrome */}
            <div className="flex items-center justify-between border-b border-line px-5 py-3 md:px-7">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                sys.inspect / pavan_kumar_sg
              </span>
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-bright-red" aria-hidden="true" />
                Operational
              </span>
            </div>

            <div className="grid lg:grid-cols-[1.1fr_1fr]">
              {/* spec rows */}
              <dl className="divide-y divide-[var(--border)] lg:border-r lg:border-line">
                {aboutPanel.map((row) => (
                  <div key={row.key} className="grid grid-cols-[110px_1fr] items-baseline gap-4 px-5 py-5 md:grid-cols-[160px_1fr] md:px-7 md:py-6">
                    <dt className="label">{row.key}</dt>
                    <dd className="font-display text-[clamp(1.25rem,2.4vw,2rem)] font-medium uppercase leading-tight">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* domains */}
              <div className="border-t border-line p-5 md:p-7 lg:border-t-0">
                <p className="label mb-5">Works across</p>
                <ul className="grid grid-cols-2 gap-px bg-[var(--border)] sm:grid-cols-3">
                  {domains.map((d, i) => (
                    <li key={d} className="group flex items-center justify-between bg-surface px-4 py-5 transition-colors hover:bg-[#120406]">
                      <span className="font-display text-lg font-medium uppercase tracking-wide md:text-xl">{d}</span>
                      <span className="font-mono text-[10px] text-muted group-hover:text-bright-red">
                        D{String(i + 1).padStart(2, "0")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* progression */}
            <div className="border-t border-line p-5 md:p-7">
              <p className="label mb-6">Progression</p>
              <ol className="grid gap-6 md:grid-cols-4 md:gap-0">
                {progression.map((p, i) => (
                  <li key={p.step} className="relative md:pr-6">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-bright-red">{p.step}</span>
                      {i < progression.length - 1 ? (
                        <span className="hidden h-px flex-1 bg-gradient-to-r from-bright-red/70 to-transparent md:block" aria-hidden="true" />
                      ) : null}
                    </div>
                    <p className="mt-3 font-display text-xl font-medium uppercase leading-tight md:text-2xl">{p.label}</p>
                    <p className="mt-1 text-sm text-muted">{p.note}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>

        <Trajectory />
      </div>
    </section>
  );
}
