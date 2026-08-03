"use client";

import { useEffect, useState, useCallback, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ─── All statically-referenced asset paths ────────────────────
// Every image and video referenced across the site. Dynamically-
// interpolated assets (e.g. `${project.image}`) use all known
// values from the data arrays.
const ASSETS_TO_PRELOAD: string[] = [
    // Hero video
    "/assets/videos/hero-video-1.mp4",
    // Hero poster
    "/assets/images/video-poster-1.jpg",
    // Decorative SVG
    "/assets/images/nndxp7GpWoddHJ8n6U24blncI.svg",
    // Logo marquee SVGs
    "/assets/images/UsU6TSwGi1GYzawTJkBdu5BNeqg.svg",
    "/assets/images/GPSxJ7zrNG4isyTYg1gr1HjRTA.svg",
    "/assets/images/nqpiPJ0ZgUpGPFfNDKzd0n8eOo.svg",
    "/assets/images/RsaJCL4Sj4fVM9spQ7bKyrgyngo.svg",
    "/assets/images/6QEz8kJbwqWFzbNDcgcMwaBk7Jk.svg",
    "/assets/images/3Y1x3Iz9CnzoCeLjfRflZMOiF0.svg",
    "/assets/images/mGAxAGDBjt0JHg8MI0F9P9FkW0g.svg",
    "/assets/images/DRmXHpCYBybKANjsypghwN6FGCY.svg",
    "/assets/images/duZwjP73YzY6931zuqasWWfWDZY.svg",
    "/assets/images/CwjfV6kgrUasvAU4TBPAKVEdqM.svg",
    "/assets/images/mrbkelb0EHMsZhT9eOgiSpeVIgo.svg",
    "/assets/images/pYqN0LamU3K96ZRpqwVFEuXCzqg.svg",
    "/assets/images/uTkuLOi3ZjuJHBQNS9i0C4T7A.svg",
    "/assets/images/8LtSXMmNjpVaruiiqMNkdJXfkg.svg",
    "/assets/images/kurrL4pv84sniLEt0JYjzeBZq58.svg",
    "/assets/images/CISV8ApwN2fGRlGTstlNHxJ5tw.svg",
    // TeamGrid images (used in /about)
    "/assets/images/GIMRdH8dZSD3uPWu3xwSWnyRJY.jpg",
    "/assets/images/PQ0CdHcvW9qzllrrn2lyBWphgQ.jpg",
    "/assets/images/TpZ2CrtmA37AVPZojolRnAczbQ8.jpg",
    "/assets/images/MlufJeWUmaLTDOPjyglgkEbHdQ.jpg",
    "/assets/images/xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg",
    // About page
    "/assets/images/5yyiq2tkZSescxjDzYMQnk1n8E_d2c3.jpg",
    "/assets/images/63bZ92C1IACgwkpUtZ6XhJIjGLo_22b4.jpg",
    "/assets/images/CbmkqNbxGqLIF6f8HhhLjAtITV8.jpg",
    "/assets/images/Z7xKN4BD6bpZC5SYsPjilDl2J8_db69.jpeg",
    "/assets/images/CWCPDfg166Jzi3s28EmKJXDSRY8_36d2.svg",
    "/assets/images/IjJbAwaA1ZLyEKeoY7Rt34gi8_10c7.svg",
    "/assets/images/kx7i9t6VjfxyzohOBwWoVkPs_d503.svg",
    "/assets/images/37G2nkRQW6auGI2Hd79xjRiKWfc_84e3.svg",
    // Featured projects serve from the Sanity CDN (uploaded heroes);
    // they are no longer local files, so they are not preloaded here.
    // Insights hero
    "/assets/images/6GwrKzXzNodjRpfhql82bLNul1E_c015.jpeg",
    "/assets/images/29amBkkRhwTMnqGwWbRkfjBNCI_fb9f.jpg",
];

// ─── Progress bar ─────────────────────────────────────────────
function ProgressBar({ value }: { value: number }) {
    return (
        <div className="w-32 h-[2px] bg-white/10 rounded-full overflow-hidden mt-6">
            <motion.div
                className="h-full rounded-full"
                style={{
                    background: "linear-gradient(90deg, #f55733, #f5c433, #15bf5f)",
                }}
                initial={{ width: "0%" }}
                animate={{ width: `${value}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
            />
        </div>
    );
}

// ─── Loading Screen ───────────────────────────────────────────
export default function LoadingScreen({
    onLoaded,
    sanityUrls = [],
}: {
    onLoaded: () => void;
    /** Sanity CDN image URLs to wait on before revealing the site. */
    sanityUrls?: string[];
}) {
    const [progress, setProgress] = useState(0);
    const [textIndex, setTextIndex] = useState(0);
    const [ready, setReady] = useState(false);
    const [showSite, setShowSite] = useState(false);
    const mounted = useRef(true);

    // Merge Sanity CDN images into the preload batch (deduped, after locals).
    const allAssets = useMemo(
        () => Array.from(new Set([...ASSETS_TO_PRELOAD, ...sanityUrls])),
        [sanityUrls]
    );

    const rotatingTexts = [
        "Loading assets...",
        "Preparing experience...",
        "Almost there...",
    ];

    // Preload a single asset (image or video)
    const preloadAsset = useCallback(
        (src: string): Promise<void> => {
            return new Promise((resolve) => {
                if (src.endsWith(".mp4")) {
                    const video = document.createElement("video");
                    const timeout = setTimeout(() => resolve(), 8000); // max 8s per video
                    video.oncanplaythrough = () => {
                        clearTimeout(timeout);
                        resolve();
                    };
                    video.onerror = () => {
                        clearTimeout(timeout);
                        resolve();
                    };
                    video.preload = "auto";
                    video.src = src;
                    video.load();
                } else {
                    const img = new Image();
                    const timeout = setTimeout(() => resolve(), 4000); // max 4s per image
                    img.onload = () => {
                        clearTimeout(timeout);
                        resolve();
                    };
                    img.onerror = () => {
                        clearTimeout(timeout);
                        resolve();
                    };
                    img.src = src;
                }
            });
        },
        []
    );

    // Rotate loading text
    useEffect(() => {
        if (ready) return;
        const interval = setInterval(() => {
            setTextIndex((i) => (i + 1) % rotatingTexts.length);
        }, 2500);
        return () => clearInterval(interval);
    }, [ready]);

    // Batch preload with progress tracking
    useEffect(() => {
        let cancelled = false;
        const BATCH = 6; // 6 concurrent
        let completed = 0;
        const total = allAssets.length;

        async function run() {
            for (let i = 0; i < total; i += BATCH) {
                const batch = allAssets.slice(i, i + BATCH);
                await Promise.all(batch.map((src) => preloadAsset(src)));
                if (cancelled) return;
                completed += batch.length;
                const pct = Math.min(
                    Math.round((completed / total) * 100),
                    100
                );
                setProgress(pct);
            }
            // Ensure minimum display time (1.2s total felt)
            await new Promise((r) => setTimeout(r, 600));
            if (!cancelled) {
                setProgress(100);
                setReady(true);
            }
        }

        run();
        return () => {
            cancelled = true;
        };
    }, [preloadAsset, allAssets]);

    // Notify parent once ready
    useEffect(() => {
        if (ready && mounted.current) {
            const timer = setTimeout(() => {
                setShowSite(true);
                onLoaded();
            }, 500); // brief pause at 100% for visual satisfaction
            return () => clearTimeout(timer);
        }
    }, [ready, onLoaded]);

    return (
        <AnimatePresence mode="wait">
            {!showSite ? (
                <motion.div
                    key="loader"
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        transition: { duration: 0.6, ease: "easeInOut" },
                    }}
                    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#1a1a1a]"
                >
                    {/* Brand mark — inline SVG wordmark (white variant, for the dark loader) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex items-center justify-center mb-8"
                    >
                        <svg
                            viewBox="0 0 68.67 12.32"
                            width="180"
                            role="img"
                            aria-label="MELQUIDEZ"
                        >
                            <path fill="#ffffff" d="M4.67,3.35v.94A2,2,0,0,1,6.48,3.2a1.74,1.74,0,0,1,1.67,1,2.37,2.37,0,0,1,1.94-1,1.81,1.81,0,0,1,1.46.62,2.7,2.7,0,0,1,.51,1.75V9.63H10.23V5.74c0-.74-.28-1.12-.84-1.12A.93.93,0,0,0,8.64,5a1.38,1.38,0,0,0-.27.9V9.63H6.53V5.72c0-.73-.28-1.1-.85-1.1A.91.91,0,0,0,4.94,5a1.31,1.31,0,0,0-.27.87V9.63H2.83V3.35Z"/>
                            <path fill="#ffffff" d="M17.89,7.64l1.43.7a3,3,0,0,1-2.73,1.42,3.23,3.23,0,0,1-2.36-.89,3.14,3.14,0,0,1-.9-2.33,3.38,3.38,0,0,1,.89-2.41A3,3,0,0,1,16.5,3.2a2.75,2.75,0,0,1,2.16.87,3.44,3.44,0,0,1,.78,2.39V7H15.18a1.8,1.8,0,0,0,.39,1,1.3,1.3,0,0,0,1,.42,1.4,1.4,0,0,0,.74-.17A1.57,1.57,0,0,0,17.89,7.64Zm-2.67-1.8h2.43a1.68,1.68,0,0,0-.34-1,1,1,0,0,0-.82-.31,1.1,1.1,0,0,0-.84.31A1.9,1.9,0,0,0,15.22,5.84Z"/>
                            <path fill="#ffffff" d="M20.78,9.63v-9h1.83v9Z"/>
                            <path fill="#ffffff" d="M28.44,11.81V8.67a2,2,0,0,1-1.91,1.09,2.27,2.27,0,0,1-1.86-.89A3.79,3.79,0,0,1,24,6.48a3.81,3.81,0,0,1,.69-2.39,2.25,2.25,0,0,1,1.88-.89,2,2,0,0,1,1.89,1.08V3.35h1.84v8.46ZM27.17,4.62c-.88,0-1.32.63-1.32,1.88s.43,1.83,1.3,1.83a1.18,1.18,0,0,0,1-.48,2.31,2.31,0,0,0,.35-1.37,2.36,2.36,0,0,0-.35-1.36A1.14,1.14,0,0,0,27.17,4.62Z"/>
                            <path fill="#ffffff" d="M35.77,9.63v-1A2,2,0,0,1,33.9,9.76a1.76,1.76,0,0,1-1.43-.62A2.71,2.71,0,0,1,32,7.38v-4h1.83V7.17c0,.77.29,1.15.86,1.15A1,1,0,0,0,35.47,8a1.38,1.38,0,0,0,.3-.94V3.35h1.84V9.63Z"/>
                            <path fill="#ffffff" d="M39.51.8a1.07,1.07,0,0,1,.75-.29A1.05,1.05,0,0,1,41,.8a1,1,0,0,1,.31.72,1,1,0,0,1-.31.72,1.06,1.06,0,0,1-.76.3,1,1,0,0,1-.75-.3,1,1,0,0,1-.31-.72A1,1,0,0,1,39.51.8Zm-.17,8.83V3.35h1.83V9.63Z"/>
                            <path fill="#ffffff" d="M47,9.63v-1a2,2,0,0,1-1.9,1.13,2.26,2.26,0,0,1-1.87-.89,3.74,3.74,0,0,1-.7-2.39,3.75,3.75,0,0,1,.7-2.39,2.23,2.23,0,0,1,1.87-.89A2.06,2.06,0,0,1,47,4.28V.59h1.83v9Zm-1.28-5c-.88,0-1.32.63-1.32,1.88s.44,1.83,1.3,1.83a1.16,1.16,0,0,0,1-.48,2.24,2.24,0,0,0,.36-1.37,2.29,2.29,0,0,0-.36-1.36A1.13,1.13,0,0,0,45.73,4.62Z"/>
                            <path fill="#ffffff" d="M54.73,7.64l1.43.7a3,3,0,0,1-2.73,1.42,3.23,3.23,0,0,1-2.36-.89,3.14,3.14,0,0,1-.9-2.33,3.38,3.38,0,0,1,.89-2.41,3,3,0,0,1,2.28-.93,2.75,2.75,0,0,1,2.16.87,3.44,3.44,0,0,1,.78,2.39V7H52a1.8,1.8,0,0,0,.39,1,1.3,1.3,0,0,0,1,.42,1.4,1.4,0,0,0,.74-.17A1.57,1.57,0,0,0,54.73,7.64Zm-2.67-1.8h2.43a1.68,1.68,0,0,0-.34-1,1,1,0,0,0-.82-.31,1.1,1.1,0,0,0-.84.31A1.9,1.9,0,0,0,52.06,5.84Z"/>
                            <path fill="#ffffff" d="M57.15,9.63V8.31l3-3.53H57.3V3.35h5.05V4.7L59.41,8.2h3.05V9.63Z"/>
                            <path fill="#f15834" d="M64.72,7.49a1,1,0,0,1,.78.34,1.12,1.12,0,0,1,0,1.59,1.13,1.13,0,0,1-1.92-.8,1.06,1.06,0,0,1,.33-.8A1.1,1.1,0,0,1,64.72,7.49Z"/>
                        </svg>
                    </motion.div>

                    {/* Tagline */}
                    <p className="text-white/30 text-xs tracking-[0.2em] uppercase mb-8">
                        Digital Studio
                    </p>

                    {/* Progress */}
                    <ProgressBar value={progress} />

                    {/* Status text */}
                    <motion.p
                        key={textIndex}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="text-white/20 text-[11px] tracking-[0.15em] uppercase mt-4"
                    >
                        {rotatingTexts[textIndex]}
                    </motion.p>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
}
