"use client";

import { useEffect, useState, useCallback, useRef } from "react";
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
    "/assets/images/8pko4g12TPx6mCqPn9HmJmu8CzA_eb53.jpg",
    // About page
    "/assets/images/5yyiq2tkZSescxjDzYMQnk1n8E_d2c3.jpg",
    "/assets/images/63bZ92C1IACgwkpUtZ6XhJIjGLo_22b4.jpg",
    "/assets/images/CbmkqNbxGqLIF6f8HhhLjAtITV8.jpg",
    "/assets/images/Z7xKN4BD6bpZC5SYsPjilDl2J8_db69.jpeg",
    "/assets/images/CWCPDfg166Jzi3s28EmKJXDSRY8_36d2.svg",
    "/assets/images/IjJbAwaA1ZLyEKeoY7Rt34gi8_10c7.svg",
    "/assets/images/kx7i9t6VjfxyzohOBwWoVkPs_d503.svg",
    "/assets/images/37G2nkRQW6auGI2Hd79xjRiKWfc_84e3.svg",
    // Featured projects (homepage & /projects)
    "/assets/images/w08JBQPFYIq2vr4OfcD9W6vxEug_cb89.jpeg",
    "/assets/images/2nWXrWvPxxMHSpsOkNYf8KjzP7Q_6091.jpeg",
    "/assets/images/z3w3mzmmWHurhiPeiQFkXc5XPgU_acaf.jpeg",
    // More projects
    "/assets/images/RzBOpbFyAywEXNkFbMTKVhq44_5998.jpg",
    "/assets/images/NbFTTP3LTcQw2s8139xTJnscc_190a.jpeg",
    "/assets/images/PF25XS5yYHguqGbVYQvOMwsfKj8_93f6.jpg",
    "/assets/images/ulKDNEgiDhhUyFNYTa4R0eyWjdE_4879.jpeg",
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
}: {
    onLoaded: () => void;
}) {
    const [progress, setProgress] = useState(0);
    const [textIndex, setTextIndex] = useState(0);
    const [ready, setReady] = useState(false);
    const [showSite, setShowSite] = useState(false);
    const mounted = useRef(true);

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
        const total = ASSETS_TO_PRELOAD.length;

        async function run() {
            for (let i = 0; i < total; i += BATCH) {
                const batch = ASSETS_TO_PRELOAD.slice(i, i + BATCH);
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
    }, [preloadAsset]);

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
                    {/* Brand mark */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex items-center gap-3 mb-4"
                    >
                        {/* <svg
                            width="28"
                            height="28"
                            viewBox="0 0 34 34"
                            className="flex-shrink-0"
                        >
                            <path
                                d="M 18.214 0 L 15.786 0 L 15.786 14.068 L 5.838 4.121 L 4.121 5.838 L 14.068 15.786 L 0 15.786 L 0 18.214 L 14.068 18.214 L 4.121 28.162 L 5.838 29.879 L 15.786 19.931 L 15.786 34 L 18.214 34 L 18.214 19.931 L 28.162 29.879 L 29.879 28.162 L 19.931 18.214 L 34 18.214 L 34 15.786 L 19.931 15.786 L 29.879 5.838 L 28.162 4.121 L 18.214 14.068 Z"
                                fill="#f55733"
                            />
                        </svg> */}
                        <span
                            className="text-xl font-black tracking-tight text-white"
                            style={{
                                fontFamily: '"Archivo", "Inter", sans-serif',
                            }}
                        >
                            melquidez
                            <span className="font-[family-name:var(--font-sans)] text-accent">.</span>
                        </span>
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
