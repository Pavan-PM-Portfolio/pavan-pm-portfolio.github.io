"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * framer-motion's useReducedMotion reads matchMedia on the first client render,
 * which differs from the static HTML and causes a hydration mismatch.
 * This returns false until mounted, then the real preference.
 */
export function useReducedMotionSafe(): boolean {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? Boolean(reduce) : false;
}
