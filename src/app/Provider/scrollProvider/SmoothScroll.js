"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export default function SmoothScroll({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,

      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),

      orientation: "vertical",
      gestureOrientation: "vertical",

      smoothWheel: true,
      allowNestedScroll: true,

      wheelMultiplier: 0.9,

      touchMultiplier: 1.2,

      infinite: false,
    });

    let rafId;

    const raf = (time) => {
      lenis.raf(time);

      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return children;
}
