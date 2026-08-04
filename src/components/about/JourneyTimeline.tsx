"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { resolveImage } from "@/lib/image";
import type { Milestone } from "@/lib/types";

// ─── Active Year Badge ─────────────────────────────────────────
function ActiveYearBadge({ year, accent }: { year: string; accent: string }) {
    return (
        <motion.div
            key={year}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -10 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-[#eee] shadow-md text-sm font-[family-name:var(--font-display)] font-black tracking-wider"
        >
            <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: accent }}
            />
            <span className="text-[#333]">{year}</span>
        </motion.div>
    );
}

// ─── Journey Step ──────────────────────────────────────────────
function JourneyStep({
    m,
    i,
}: {
    m: Milestone;
    i: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                }
            },
            { threshold: 0.35 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const isReversed = i % 2 === 1;
    const accent = m.accent || "#f55733";

    return (
        <div ref={ref}>
            {/* Mobile active year badge */}
            {isInView && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden flex justify-center mb-6"
                >
                    <ActiveYearBadge year={m.date || ""} accent={accent} />
                </motion.div>
            )}

            {/* Step card */}
            <motion.div
                initial={{ opacity: 0, y: 80 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
                transition={{
                    duration: 0.7,
                    ease: [0.25, 0.46, 0.45, 0.94],
                    delay: 0.1,
                }}
                className={`relative flex flex-col ${isReversed ? "md:flex-row-reverse" : "md:flex-row"
                    } items-center gap-6 md:gap-12 lg:gap-16`}
            >
                {/* Image side */}
                <div className="w-full md:w-1/2">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={
                            isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }
                        }
                        transition={{ duration: 0.6, delay: 0.25 }}
                        className="relative overflow-hidden rounded-2xl bg-[#f5f5f5] aspect-[4/3] shadow-lg shadow-black/5 group"
                    >
                        {m.image ? (
                            <Image
                                src={resolveImage(m.image)}
                                alt={m.title || ""}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover transition-all duration-700 group-hover:scale-105"
                            />
                        ) : null}
                        <div
                            className="absolute inset-0 opacity-20 transition-opacity duration-500"
                            style={{
                                background: `linear-gradient(135deg, ${accent}88 0%, transparent 60%)`,
                            }}
                        />
                    </motion.div>
                </div>

                {/* Content side */}
                <div className="w-full md:w-1/2">
                    <motion.div
                        initial={{ opacity: 0, x: isReversed ? -30 : 30 }}
                        animate={
                            isInView
                                ? { opacity: 1, x: 0 }
                                : { opacity: 0, x: isReversed ? -30 : 30 }
                        }
                        transition={{ duration: 0.6, delay: 0.35 }}
                    >
                        <div className="flex items-start gap-4 mb-3">
                            <div className="hidden md:block mt-1 flex-shrink-0">
                                <span
                                    className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-black leading-none"
                                    style={{ color: accent }}
                                >
                                    {m.date}
                                </span>
                            </div>
                            <div>
                                <h3
                                    className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold leading-tight"
                                    style={{ color: accent }}
                                >
                                    {m.title}
                                </h3>
                            </div>
                        </div>

                        <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#545454] leading-relaxed mb-5">
                            {m.desc}
                        </p>

                        {/* Tags */}
                        {m.tags && m.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-5">
                                {m.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="px-3 py-1 text-[11px] font-semibold rounded-full"
                                        style={{
                                            backgroundColor: `${accent}12`,
                                            color: accent,
                                        }}
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        {/* Mini project links */}
                        {m.projects && m.projects.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                                transition={{ duration: 0.4, delay: 0.5 }}
                            >
                                <p
                                    className="text-[10px] font-bold uppercase tracking-[0.2em] mb-3"
                                    style={{ color: accent }}
                                >
                                    Featured Work
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {m.projects.map((p) => (
                                        <Link
                                            key={p.slug}
                                            href={`/projects/${p.slug}`}
                                            className="group relative w-[calc(50%-6px)] sm:w-[calc(50%-6px)] overflow-hidden rounded-xl bg-[#f5f5f5] aspect-[4/3] transition-all duration-300 hover:shadow-lg"
                                            style={{
                                                border: `1px solid ${accent}15`,
                                            }}
                                        >
                                            {p.heroImage ? (
                                                <Image
                                                    src={resolveImage(p.heroImage)}
                                                    alt={p.title}
                                                    fill
                                                    sizes="(max-width: 768px) 50vw, 25vw"
                                                    className="object-cover transition-all duration-500 group-hover:scale-105"
                                                />
                                            ) : null}
                                            <div
                                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                                                style={{
                                                    background: `linear-gradient(to top, ${accent}dd, transparent)`,
                                                }}
                                            >
                                                <span className="text-white text-xs font-bold tracking-wider uppercase">
                                                    {p.title}
                                                </span>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            </motion.div>

            {/* Desktop active year badge (below card, centered) */}
            {isInView && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="hidden md:flex justify-center mt-6"
                >
                    <ActiveYearBadge year={m.date || ""} accent={accent} />
                </motion.div>
            )}
        </div>
    );
}

// ─── Timeline (whole My Journey section) ───────────────────────
export default function JourneyTimeline({
    milestones,
}: {
    milestones: Milestone[];
}) {
    const timelineRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ["start end", "end start"],
    });

    const timelineScale = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

    return (
        <div ref={timelineRef} className="relative">
            <div className="hidden md:block absolute left-[calc(50%-1px)] top-0 bottom-0 w-0.5 bg-[#f2f2f2] z-0">
                <motion.div
                    className="w-full h-full bg-gradient-to-b from-[#f55733] via-[#15bf5f] via-[#5b7cfa] via-[#f5c433] to-[#a855f7]"
                    style={{ scaleY: timelineScale, transformOrigin: "top" }}
                />
            </div>

            <div className="relative z-10 space-y-20 md:space-y-28">
                {milestones.map((m, i) => (
                    <JourneyStep
                        key={m.date || i}
                        m={m}
                        i={i}
                    />
                ))}
            </div>
        </div>
    );
}
