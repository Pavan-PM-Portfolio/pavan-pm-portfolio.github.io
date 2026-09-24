"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { navItems, profile, type NavId } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useScrollTo } from "./LenisProvider";

export default function Navbar() {
  const [active, setActive] = useState<NavId | null>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const scrollTo = useScrollTo();
  const reduce = useReducedMotionSafe();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Active section via IntersectionObserver — a thin band in the middle of the viewport.
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav]"));
    const hero = document.getElementById("top");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          setActive(el.id === "top" ? null : (el.dataset.nav as NavId));
        }
      },
      { rootMargin: "-45% 0px -54% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    if (hero) io.observe(hero);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: Escape to close, focus first link on open, return focus on close.
  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      setOpen(false);
      scrollTo(id === "top" ? 0 : `#${id}`, { offset: id === "top" ? 0 : -24 });
      try {
        const url = id === "top" ? window.location.pathname + window.location.search : `#${id}`;
        history.replaceState(null, "", url);
      } catch {
        /* sandboxed frames may block history writes — scrolling still works */
      }
    },
    [scrollTo],
  );

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[100] px-4 pt-4 md:px-6 md:pt-5">
        <nav
          aria-label="Primary"
          className={cn(
            "glass pointer-events-auto mx-auto flex max-w-[1240px] items-center justify-between rounded-full py-2 pl-5 pr-2 transition-[background-color,border-color] duration-500",
            scrolled ? "bg-black/60" : "bg-black/25",
          )}
        >
          <a
            href="#top"
            onClick={(e) => go(e, "top")}
            className="font-display text-xl font-semibold uppercase tracking-wide"
            aria-label="Pavan — back to top"
            data-magnetic
          >
            {profile.shortName}
            <span className="text-bright-red">.</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative z-10 block rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors",
                      isActive ? "text-white" : "text-muted hover:text-text",
                    )}
                  >
                    {item.label}
                  </a>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-crimson shadow-[0_0_24px_rgba(196,0,36,0.45)]"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>

          <a
            href={`mailto:${profile.email}`}
            className="hidden rounded-full border border-line px-5 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-text transition-colors hover:border-bright-red hover:bg-crimson lg:inline-block"
            data-magnetic
          >
            Let&apos;s talk
          </a>

          <button
            ref={toggleRef}
            type="button"
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={cn(
                "absolute h-px w-5 bg-text transition-transform duration-300",
                open ? "rotate-45" : "-translate-y-[4px]",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-5 bg-text transition-transform duration-300",
                open ? "-rotate-45" : "translate-y-[4px]",
              )}
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            data-lenis-prevent
            className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#050505]/95 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
            style={{ touchAction: "none" }}
            initial={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
          >
            <ul className="space-y-1">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                  className="border-b border-line"
                >
                  <a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={`#${item.id}`}
                    onClick={(e) => go(e, item.id)}
                    className="flex items-baseline justify-between py-3"
                  >
                    <span
                      className={cn(
                        "font-display text-[clamp(2.4rem,11vw,3.6rem)] font-semibold uppercase leading-none",
                        active === item.id ? "text-bright-red" : "text-text",
                      )}
                    >
                      {item.label}
                    </span>
                    <span className="label">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="space-y-2">
              <p className="label">Contact</p>
              <a href={`mailto:${profile.email}`} className="block text-lg text-text">
                {profile.email}
              </a>
              <p className="label pt-2">{profile.location}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
