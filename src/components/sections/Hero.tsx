"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { profile, telemetry } from "@/lib/data";
import { asset, prefersReducedMotion } from "@/lib/utils";
import { useScrollTo } from "../LenisProvider";

function CountUp({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;
    let start = 0;
    const dur = 1600;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const step = (t: number) => {
          if (!start) start = t;
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = `${prefix}${Math.round(value * eased)}${suffix}`;
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, prefix, suffix]);
  return (
    <span ref={ref}>
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

export default function Hero({ hasResume }: { hasResume: boolean }) {
  const reduce = useReducedMotionSafe();
  const scrollTo = useScrollTo();
  const ease = [0.2, 0.8, 0.2, 1] as const;

  const line = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { y: "105%" },
          animate: { y: "0%" },
          transition: { duration: 1.1, delay, ease },
        };

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-[var(--gutter)] pb-8 pt-32 md:pb-10"
    >
      {/* Giant watermark */}
      <div
        aria-hidden="true"
        className="watermark pointer-events-none absolute left-1/2 top-[14%] -translate-x-1/2 select-none font-display text-[34vw] font-bold uppercase leading-none tracking-[-0.02em] md:top-[8%] md:text-[28vw]"
      >
        PAVAN
      </div>

      <div className="relative mx-auto w-full max-w-[1440px]">
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-6 flex flex-wrap items-center gap-x-5 gap-y-2 md:mb-8"
        >
          <span className="label text-text">
            <span className="text-bright-red">01</span> / Product Manager
          </span>
          <span className="hidden h-px w-12 bg-line md:block" aria-hidden="true" />
          <span className="label">{profile.name}</span>
        </motion.div>

        <h1
          id="hero-title"
          className="font-display font-semibold uppercase leading-[0.86] tracking-[-0.015em]"
          style={{ fontSize: "clamp(3.3rem, min(11.5vw, 15.5vh), 11rem)" }}
        >
          <span className="block overflow-hidden pb-[0.04em]">
            <motion.span className="block text-text" {...line(0.25)}>
              Building
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.04em]">
            <motion.span className="block" {...line(0.38)}>
              <span className="gradient-crimson">Systems</span> <span className="text-text">that</span>
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.04em]">
            <motion.span className="block" {...line(0.51)}>
              <span className="text-text">Move</span> <span className="gradient-crimson">Business.</span>
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease }}
          className="mt-7 flex flex-col gap-6 md:mt-9 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <p className="label mb-3 text-text/80">Enterprise Workflow · CRM · 0→1 · AI</p>
            <p className="text-[15px] leading-relaxed text-text/70 md:text-base">{profile.positioning}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#products", { offset: -24 });
              }}
              data-magnetic
              className="group inline-flex items-center gap-3 rounded-full bg-crimson px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white shadow-[0_0_30px_rgba(196,0,36,0.35)] transition-colors hover:bg-bright-red"
            >
              View products
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" className="transition-transform group-hover:translate-y-0.5">
                <path d="M7 1v12M1.5 7.5 7 13l5.5-5.5" stroke="currentColor" fill="none" strokeWidth="1.4" />
              </svg>
            </a>
            {hasResume ? (
              <a
                href={asset(profile.resumePath)}
                download
                data-magnetic
                className="inline-flex items-center gap-3 rounded-full border border-line bg-black/30 px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-text backdrop-blur transition-colors hover:border-bright-red"
              >
                Download résumé
              </a>
            ) : null}
          </div>
        </motion.div>

        {/* Hero telemetry */}
        <motion.ul
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.1 }}
          className="mt-10 grid grid-cols-2 border-t border-line md:mt-12 md:grid-cols-5"
          aria-label="Career telemetry"
        >
          {telemetry.map((t, i) => (
            <li
              key={t.code}
              className={
                "relative border-b border-line py-4 pr-4 md:border-b-0 md:py-5 " +
                (i % 2 === 1 ? "pl-4 md:pl-5 " : "md:pl-5 ") +
                (i === 0 ? "md:!pl-0 " : "md:border-l ") +
                (i % 2 === 1 ? "border-l " : "") +
                (i === 4 ? "col-span-2 border-b-0 md:col-span-1" : "")
              }
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted">{t.code}</span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-muted">
                  <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-bright-red" aria-hidden="true" />
                  {t.unit}
                </span>
              </div>
              <div className="flex flex-col">
                <p className="order-2 mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{t.label}</p>
                <p className="order-1 mt-2 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-medium leading-none tabular-nums text-text">
                  <CountUp value={t.value} prefix={t.prefix} suffix={t.suffix} />
                </p>
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
