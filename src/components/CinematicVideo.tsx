"use client";

import { useEffect, useRef } from "react";
import { asset, clamp, isTouchDevice, prefersReducedMotion } from "@/lib/utils";

/**
 * The background video behaves like an interactive 3D object:
 * it never autoplays, and its currentTime is driven by cursor X + scroll progress,
 * eased with a fixed LERP inside a single requestAnimationFrame loop (refs only, no React state).
 */
const FPS = 24; // portfolio-background.mp4 is 24 fps
const CURSOR_SPAN = 0.6; // seconds the cursor can nudge the timeline either way

export default function CinematicVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const readyRef = useRef(false);
  const initialisedRef = useRef(false);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const frameRef = useRef(-1);

  // Pointer state (normalised)
  const cursorXRef = useRef(0.5);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const parallaxRef = useRef({ dx: 0, dy: 0 });
  const glowPosRef = useRef({ x: 50, y: 45 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true; // React doesn't reliably reflect the muted attribute.
    const reduced = prefersReducedMotion();
    const touch = isTouchDevice();
    // Scale down 3D intensity on small / touch screens.
    const intensity = touch || window.innerWidth < 768 ? 0.45 : 1;

    const onReady = () => {
      readyRef.current = true;
      if (initialisedRef.current) return;
      initialisedRef.current = true;
      video.pause();
      try {
        video.currentTime = 0;
      } catch {}
    };
    video.addEventListener("loadedmetadata", onReady);
    video.addEventListener("canplay", onReady);
    if (video.readyState >= 1) onReady();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const nx = e.clientX / window.innerWidth;
      const ny = e.clientY / window.innerHeight;
      cursorXRef.current = nx;
      mouseRef.current.x = nx;
      mouseRef.current.y = ny;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let raf = 0;
    const tick = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const scrollProgress = clamp(window.scrollY / maxScroll);

      // Scroll progress bar + readability dim (transform/opacity only).
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${scrollProgress})`;
      if (dimRef.current) {
        const heroRatio = clamp(window.scrollY / (window.innerHeight * 0.9));
        // Keep the character clearly visible below the hero — readability comes from panels + text shadow.
        dimRef.current.style.opacity = String(0.1 + heroRatio * 0.28);
      }

      // Video time: scroll is the timeline (character moves in lock-step with the page);
      // the cursor adds a small, bounded offset so it still reacts to the mouse.
      const duration = video.duration;
      if (Number.isFinite(duration) && duration > 0) {
        const lastFrame = duration - 1 / FPS;
        const cursorX = touch || reduced ? 0.5 : cursorXRef.current;
        const cursorOffset = (cursorX - 0.5) * 2 * CURSOR_SPAN;
        targetRef.current = Math.min(lastFrame, Math.max(0, scrollProgress * lastFrame + cursorOffset));

        currentRef.current += (targetRef.current - currentRef.current) * 0.1;

        // Snap to whole frames and never stack seeks: a new seek is issued only when the
        // frame actually changes and the previous seek has finished. Stacked seeks are what
        // cause smeared / half-decoded frames while scrolling fast.
        const frame = Math.round(currentRef.current * FPS);
        if (frame !== frameRef.current && !video.seeking) {
          const t = frame / FPS + 0.001;
          if (Math.abs(video.currentTime - t) > 0.001) {
            try {
              video.currentTime = t;
              frameRef.current = frame;
            } catch {}
          }
        }
      }

      // 3D parallax — floating cinematic plane.
      if (!reduced && planeRef.current) {
        const p = parallaxRef.current;
        const tx = (mouseRef.current.x - 0.5) * 2;
        const ty = (mouseRef.current.y - 0.5) * 2;
        p.dx += (tx - p.dx) * 0.06;
        p.dy += (ty - p.dy) * 0.06;
        const dx = p.dx * intensity;
        const dy = p.dy * intensity;
        // Gentle float: translation carries the depth, rotation stays under 1° so the
        // character is never skewed or stretched.
        planeRef.current.style.transform =
          `scale(1.06) translate3d(${(dx * -15).toFixed(2)}px, ${(dy * -15).toFixed(2)}px, 0) ` +
          `rotateX(${(dy * -0.6).toFixed(3)}deg) rotateY(${(dx * 0.6).toFixed(3)}deg)`;
      }

      // Cursor-following crimson spotlight.
      if (!reduced && !touch && glowRef.current) {
        const g = glowPosRef.current;
        g.x += (mouseRef.current.x * 100 - g.x) * 0.12;
        g.y += (mouseRef.current.y * 100 - g.y) * 0.12;
        glowRef.current.style.setProperty("--xp", `${g.x.toFixed(2)}%`);
        glowRef.current.style.setProperty("--yp", `${g.y.toFixed(2)}%`);
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      video.removeEventListener("loadedmetadata", onReady);
      video.removeEventListener("canplay", onReady);
    };
  }, []);

  return (
    <>
      <div ref={progressRef} className="cine-progress" aria-hidden="true" />
      <div className="cine-stage" aria-hidden="true">
        <div ref={planeRef} className="cine-plane">
          <video
            ref={videoRef}
            src={asset("/video/portfolio-background.mp4")}
            playsInline
            muted
            preload="auto"
            disablePictureInPicture
            tabIndex={-1}
          />
        </div>
        <div ref={dimRef} className="cine-dim" />
        <div className="cine-vignette" />
        <div ref={glowRef} className="cine-glow" />
      </div>
      <div className="cine-scan" aria-hidden="true" />
      <div className="cine-grain" aria-hidden="true" />
    </>
  );
}
