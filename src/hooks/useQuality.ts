"use client";

import { useEffect, useState } from "react";

export type Quality = "high" | "medium" | "low";

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  hardwareConcurrency?: number;
  connection?: { saveData?: boolean; effectiveType?: string };
};

/**
 * Deteksi perangkat secara konservatif.
 * SSR selalu memakai "high" agar markup stabil, lalu diturunkan setelah mount.
 */
export function useQuality(): Quality {
  const [quality, setQuality] = useState<Quality>("high");

  useEffect(() => {
    const nav = navigator as NavigatorWithHints;
    const width = window.innerWidth;

    // Override QA: ?q=high|medium|low (dipakai untuk screenshot & pengujian).
    const forced = new URLSearchParams(window.location.search).get("q");
    if (forced === "high" || forced === "medium" || forced === "low") {
      setQuality(forced);
      return;
    }

    const memory = nav.deviceMemory ?? 8;
    const cores = nav.hardwareConcurrency ?? 8;
    const saveData = nav.connection?.saveData === true;
    const slowNet = /(^|-)2g$/.test(nav.connection?.effectiveType ?? "");
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    let next: Quality = "high";

    if (saveData || slowNet || memory <= 2 || cores <= 2) {
      next = "low";
    } else if (width < 768 || (coarse && (memory <= 4 || cores <= 4))) {
      next = "medium";
    } else if (width < 1180 && memory <= 4) {
      next = "medium";
    }

    setQuality(next);
  }, []);

  return quality;
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function useWebGLSupport(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}
