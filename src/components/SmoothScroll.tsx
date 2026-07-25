"use client";

import { useEffect } from "react";

// Skip Lenis entirely — scroll-based Framer Motion effects
// work natively. Lenis caused crashes on some mobile browsers.
export default function SmoothScroll() {
    useEffect(() => {
        let cleanup: (() => void) | null = null;

        try {
            const isMobile =
                "ontouchstart" in window && window.innerWidth < 768;
            if (isMobile) return;

            // Dynamic import to avoid crashing on unsupported browsers
            const init = async () => {
                try {
                    const { default: Lenis } = await import("lenis");
                    const lenis = new Lenis({
                        duration: 1.2,
                        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                        orientation: "vertical",
                        smoothWheel: true,
                    });

                    function raf(time: number) {
                        lenis.raf(time);
                        requestAnimationFrame(raf);
                    }

                    requestAnimationFrame(raf);

                    cleanup = () => {
                        lenis.destroy();
                    };
                } catch {
                    // Lenis failed to load — noop, native scroll works fine
                }
            };

            init();
        } catch {
            // Bail gracefully on any error
        }

        return () => {
            cleanup?.();
        };
    }, []);

    return null;
}
