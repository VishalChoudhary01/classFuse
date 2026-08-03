"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll({
    children,
}) {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.05,

            easing: (t) =>
                Math.min(
                    1,
                    1.001 -
                    Math.pow(2, -10 * t)
                ),

            orientation: "vertical",
            gestureOrientation: "vertical",

            smoothWheel: true,

            wheelMultiplier: 0.9,

            touchMultiplier: 1.2,

            infinite: false,
        });

        let rafId;

        const raf = (time) => {
            lenis.raf(time);

            rafId =
                requestAnimationFrame(raf);
        };

        rafId =
            requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return children;
}