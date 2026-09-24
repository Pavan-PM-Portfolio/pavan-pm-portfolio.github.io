"use client";

import { useEffect, useRef, useState } from "react";
import { certifications, type Certification } from "@/lib/data";
import { isTouchDevice, prefersReducedMotion } from "@/lib/utils";
import Reveal from "../Reveal";
import SectionHeader from "../SectionHeader";

type Face = { key: string; label: string; value: string; sub: string };

/** Each verified certificate contributes its own facts as faces — nothing is invented. */
function facesFor(c: Certification): Face[] {
  return [
    { key: `${c.short}-cert`, label: "Certification", value: c.short, sub: c.name },
    { key: `${c.short}-issuer`, label: "Issued by", value: c.issuer, sub: c.name },
    { key: `${c.short}-id`, label: "Credential ID", value: c.credentialId, sub: `${c.short} · ${c.issuer}` },
    { key: `${c.short}-issued`, label: "Issued", value: c.issued, sub: `${c.short} · ${c.issuer}` },
    { key: `${c.short}-valid`, label: "Valid through", value: c.validThrough, sub: `${c.short} · ${c.issuer}` },
  ];
}

function radiusFor(w: number) {
  if (w < 768) return 275;
  if (w < 1024) return 380;
  return 480;
}

function CertCard3D({ c }: { c: Certification }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || isTouchDevice() || prefersReducedMotion()) return;
    let raf = 0;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };
    const tick = () => {
      cur.x += (target.x - cur.x) * 0.1;
      cur.y += (target.y - cur.y) * 0.1;
      el.style.transform = `rotateY(${cur.x * 10}deg) rotateX(${cur.y * -10}deg)`;
      el.style.setProperty("--sx", `${50 + cur.x * 40}%`);
      el.style.setProperty("--sy", `${50 + cur.y * 40}%`);
      raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div style={{ perspective: "1100px" }}>
      <div
        ref={ref}
        className="relative aspect-[1.58/1] w-full overflow-hidden border border-[var(--border-strong)] bg-gradient-to-br from-[#171717] via-[#0b0b0b] to-[#1a0308] p-6 shadow-[0_40px_80px_rgba(0,0,0,0.6),0_0_60px_rgba(196,0,36,0.18)] md:p-8"
        style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "radial-gradient(circle at var(--sx,50%) var(--sy,50%), rgba(255,255,255,0.10), transparent 45%)",
          }}
        />
        <div aria-hidden="true" className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">{c.issuer}</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-bright-red/60" aria-hidden="true">
              <span className="h-2 w-2 rotate-45 bg-bright-red" />
            </span>
          </div>
          <div>
            <p className="font-display text-[clamp(3.2rem,7vw,5.5rem)] font-bold leading-none text-text">{c.short}</p>
            <p className="mt-1 font-display text-lg uppercase tracking-wide text-text/85 md:text-2xl">{c.name}</p>
          </div>
          <dl className="grid grid-cols-3 gap-3 border-t border-line pt-4">
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Credential ID</dt>
              <dd className="mt-1 font-mono text-xs text-text md:text-sm">{c.credentialId}</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Issued</dt>
              <dd className="mt-1 font-mono text-xs text-text md:text-sm">{c.issued}</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">Valid through</dt>
              <dd className="mt-1 font-mono text-xs text-text md:text-sm">{c.validThrough}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

function CylinderGallery({ faces }: { faces: Face[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const cylRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const angleRef = useRef(0);
  const velRef = useRef(0);
  const dragRef = useRef<{ active: boolean; lastX: number; lastT: number }>({ active: false, lastX: 0, lastT: 0 });
  const radiusRef = useRef(480);
  const autoRef = useRef(true);
  const [autoSpin, setAutoSpin] = useState(true);

  const n = faces.length;
  const step = 360 / n;

  useEffect(() => {
    autoRef.current = autoSpin;
  }, [autoSpin]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      autoRef.current = false;
      setAutoSpin(false);
    }
    const stage = stageRef.current;
    const cyl = cylRef.current;
    if (!stage || !cyl) return;

    const layout = () => {
      radiusRef.current = radiusFor(window.innerWidth);
      const R = radiusRef.current;
      cardRefs.current.forEach((card, i) => {
        if (card) card.style.transform = `translate(-50%, -50%) rotateY(${i * step}deg) translateZ(${R}px)`;
      });
    };
    layout();
    window.addEventListener("resize", layout);

    const onDown = (e: PointerEvent) => {
      dragRef.current = { active: true, lastX: e.clientX, lastT: performance.now() };
      velRef.current = 0;
      stage.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.active) return;
      const now = performance.now();
      const dx = e.clientX - d.lastX;
      const deg = dx * 0.28;
      angleRef.current += deg;
      const dt = Math.max(1, now - d.lastT);
      velRef.current = (deg / dt) * 16.67; // deg per frame
      d.lastX = e.clientX;
      d.lastT = now;
    };
    const onUp = (e: PointerEvent) => {
      dragRef.current.active = false;
      if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
    };
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    let raf = 0;
    const tick = () => {
      if (!dragRef.current.active) {
        velRef.current *= 0.945; // throw inertia
        if (Math.abs(velRef.current) < 0.001) velRef.current = 0;
        angleRef.current += velRef.current;
        if (autoRef.current && Math.abs(velRef.current) < 0.06) angleRef.current += 0.06;
      }
      const R = radiusRef.current;
      cyl.style.transform = `translateZ(${-R}px) rotateY(${angleRef.current}deg)`;

      // Cosine visibility: fade faces as they turn away.
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const cos = Math.cos(((i * step + angleRef.current) * Math.PI) / 180);
        card.style.opacity = cos <= 0 ? "0" : String(Math.min(1, 0.15 + cos * 0.95));
        card.style.visibility = cos <= -0.05 ? "hidden" : "visible";
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", layout);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [step]);

  const nudge = (dir: number) => {
    velRef.current += dir * 2.4;
  };

  return (
    <div>
      <div
        ref={stageRef}
        role="region"
        aria-roledescription="3D gallery"
        aria-label="Certification details — drag or use arrow keys to rotate"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") nudge(-1);
          if (e.key === "ArrowRight") nudge(1);
        }}
        className="relative h-[300px] cursor-grab select-none active:cursor-grabbing md:h-[360px]"
        style={{ perspective: "1400px", touchAction: "pan-y" }}
        data-cursor
      >
        <div ref={cylRef} className="absolute inset-0" style={{ transformStyle: "preserve-3d", willChange: "transform" }}>
          {faces.map((f, i) => (
            <div
              key={f.key}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="absolute left-1/2 top-1/2 flex h-[200px] w-[210px] flex-col justify-between border border-[var(--border-strong)] bg-gradient-to-b from-[#141414] to-[#070707] p-5 md:h-[240px] md:w-[270px] md:p-6"
              style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted">{f.label}</span>
                <span className="font-mono text-[9px] text-bright-red">
                  {String(i + 1).padStart(2, "0")}/{String(faces.length).padStart(2, "0")}
                </span>
              </div>
              <p className="font-display text-[1.9rem] font-semibold uppercase leading-none md:text-[2.4rem]">{f.value}</p>
              <p className="border-t border-line pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{f.sub}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Drag to rotate · throw to spin</p>
        <button
          type="button"
          onClick={() => setAutoSpin((v) => !v)}
          aria-pressed={autoSpin}
          className="rounded-full border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:border-bright-red hover:text-text"
        >
          {autoSpin ? "Auto-spin on" : "Auto-spin paused"}
        </button>
      </div>
    </div>
  );
}

export default function Certifications() {
  const faces = certifications.flatMap(facesFor);
  return (
    <section
      id="certification"
      data-nav="experience"
      aria-labelledby="cert-title"
      className="relative overflow-hidden px-[var(--gutter)] py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <SectionHeader id="cert-title" index="08" eyebrow="Certification" title={<>Certified <span className="gradient-crimson">ScrumMaster</span></>} />
        <Reveal>
          <div className="mx-auto grid max-w-[640px] gap-6">
            {certifications.map((c) => (
              <CertCard3D key={c.credentialId} c={c} />
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1} className="mt-16 md:mt-24">
          <div className="mb-2 flex items-center gap-4">
            <span className="label">Credential gallery</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>
          <CylinderGallery faces={faces} />
        </Reveal>
      </div>
    </section>
  );
}
