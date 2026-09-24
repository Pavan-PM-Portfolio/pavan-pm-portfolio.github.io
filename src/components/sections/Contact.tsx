"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/data";
import { asset } from "@/lib/utils";
import Reveal from "../Reveal";

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to legacy path */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export default function Contact({ hasResume }: { hasResume: boolean }) {
  const [copied, setCopied] = useState<"idle" | "ok" | "fail">("idle");
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await copyText(profile.email);
    setCopied(ok ? "ok" : "fail");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied("idle"), 2200);
  };

  const links = [
    { label: "Phone", value: profile.phone, href: profile.phoneHref, external: false },
    { label: "LinkedIn", value: profile.linkedin, href: profile.linkedinHref, external: true },
    { label: "Taskora", value: profile.taskora, href: profile.taskoraHref, external: true },
  ];

  return (
    <section
      id="contact"
      data-nav="contact"
      aria-labelledby="contact-title"
      className="relative px-[var(--gutter)] pb-16 pt-28 md:pt-40"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="label text-bright-red">10</span>
            <span className="h-px w-10 bg-bright-red/70" aria-hidden="true" />
            <span className="label">Contact</span>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            id="contact-title"
            className="mt-8 font-display text-[clamp(3rem,11vw,10rem)] font-semibold uppercase leading-[0.86] tracking-[-0.015em]"
          >
            Have a <span className="gradient-crimson">complex</span>
            <br />
            system to build?
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <div className="mt-14 flex flex-col gap-4 md:mt-20 md:flex-row md:items-center">
            <a
              href={`mailto:${profile.email}`}
              data-magnetic
              className="group inline-flex items-center gap-4 break-all font-display text-[clamp(1.6rem,4.4vw,3.6rem)] font-medium leading-none text-text transition-colors hover:text-bright-red"
            >
              {profile.email}
            </a>
            <div className="relative">
              <button
                type="button"
                onClick={onCopy}
                data-magnetic
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-text transition-colors hover:border-bright-red hover:bg-crimson"
                aria-label={`Copy email address ${profile.email}`}
              >
                <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true">
                  <rect x="3.5" y="3.5" width="8" height="8" stroke="currentColor" fill="none" strokeWidth="1.2" />
                  <path d="M1.5 9V1.5H9" stroke="currentColor" fill="none" strokeWidth="1.2" />
                </svg>
                Copy email
              </button>
              <span aria-live="polite" className="sr-only">
                {copied === "ok" ? "Email copied to clipboard" : copied === "fail" ? "Copy failed" : ""}
              </span>
              <AnimatePresence>
                {copied !== "idle" ? (
                  <motion.span
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="absolute left-0 top-full mt-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-bright-red"
                    aria-hidden="true"
                  >
                    {copied === "ok" ? "Copied ✓" : "Copy failed — select the address"}
                  </motion.span>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.22}>
          <ul className="mt-16 grid border-t border-line md:grid-cols-3">
            {links.map((l) => (
              <li key={l.label} className="border-b border-line md:border-b-0 md:border-r md:last:border-r-0">
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="laser group flex items-center justify-between gap-4 py-6 md:px-6 md:first:pl-0"
                >
                  <span>
                    <span className="label block">{l.label}</span>
                    <span className="mt-2 block break-all text-base text-text transition-colors group-hover:text-bright-red md:text-lg">
                      {l.value}
                    </span>
                  </span>
                  <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden="true" className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-bright-red">
                    <path d="M2 10 10 2M4 2h6v6" stroke="currentColor" fill="none" strokeWidth="1.2" />
                  </svg>
                  {l.external ? <span className="sr-only">(opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {hasResume ? (
          <Reveal delay={0.1}>
            <a
              href={asset(profile.resumePath)}
              download
              data-magnetic
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-crimson px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white shadow-[0_0_30px_rgba(196,0,36,0.35)] transition-colors hover:bg-bright-red"
            >
              Download résumé
              <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
                <path d="M7 1v12M1.5 7.5 7 13l5.5-5.5" stroke="currentColor" fill="none" strokeWidth="1.4" />
              </svg>
            </a>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
