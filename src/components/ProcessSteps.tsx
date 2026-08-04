"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { resolveImage } from "@/lib/image";
import type { ProcessStep as ProcessStepType } from "@/lib/types";

// ─── Step Number Ring ──────────────────────────────────────────
function StepNumber({ num, accent, progress }: { num: string; accent: string; progress: number }) {
    return (
        <div className="relative flex items-center justify-center">
            <svg className="absolute w-16 h-16 md:w-14 md:h-14" viewBox="0 0 84 84">
                {/* Background ring */}
                <circle cx="42" cy="42" r="34" fill="none" stroke="#f2f2f2" strokeWidth="4" />
                {/* Progress ring */}
                <motion.circle
                    cx="42"
                    cy="42"
                    r="34"
                    fill="none"
                    stroke={accent}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 34}
                    initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - progress) }}
                    style={{ transformOrigin: "center", rotate: "-90deg" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                />
            </svg>
            <span
                className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-black relative"
                style={{ color: accent }}
            >
                {num}
            </span>
        </div>
    );
}

// ─── Progress Badge ────────────────────────────────────────────
function ProgressBadge({ current, total }: { current: number; total: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#eee] shadow-sm text-xs font-[family-name:var(--font-display)] font-bold tracking-wider uppercase"
        >
            <span className="w-2 h-2 rounded-full bg-[#f55733] animate-pulse" />
            <span className="text-[#333]">Step {current}</span>
            <span className="text-[#cfcfcf]">of {total}</span>
        </motion.div>
    );
}

// ─── Single Step (self-contained observer) ─────────────────────
function ProcessStep({
    step,
    index,
    total,
}: {
    step: ProcessStepType;
    index: number;
    total: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [isInView, setIsInView] = useState(false);
    const accent = step.accent || "#f55733";

    // IntersectionObserver to trigger animation + update progress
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

    const isReversed = index % 2 === 1;

    return (
        <div ref={ref}>
            {/* Mobile progress badge */}
            {isInView && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden flex justify-center mb-6"
                >
                    <ProgressBadge current={index + 1} total={total} />
                </motion.div>
            )}

            {/* Step card */}
            <motion.div
                initial={{ opacity: 0, y: 80 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
                className={`relative flex flex-col ${isReversed ? "md:flex-row-reverse" : "md:flex-row"
                    } items-center gap-6 md:gap-12 lg:gap-16`}
            >
                {/* Image side */}
                <div className="w-full md:w-1/2">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.6, delay: 0.25 }}
                        className="relative overflow-hidden rounded-2xl bg-[#f5f5f5] aspect-[4/3] shadow-lg shadow-black/5 group"
                    >
                        {step.image ? (
                            <Image
                                src={resolveImage(step.image)}
                                alt={step.title || ""}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover transition-all duration-700 group-hover:scale-105"
                            />
                        ) : null}
                        {/* Gradient overlay */}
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
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isReversed ? -30 : 30 }}
                        transition={{ duration: 0.6, delay: 0.35 }}
                    >
                        {/* Step number ring + title */}
                        <div className="flex items-start gap-4 mb-3">
                            <div className="hidden md:block mt-1 flex-shrink-0">
                                <StepNumber num={step.number || ""} accent={accent} progress={isInView ? 1 : 0} />
                            </div>
                            <div>
                                <h3
                                    className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold leading-tight"
                                    style={{ color: accent }}
                                >
                                    {step.title}
                                </h3>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#545454] leading-relaxed mb-5">
                            {step.description}
                        </p>

                        {/* Detail tags */}
                        {step.details && step.details.length > 0 && (
                            <ul className="space-y-2">
                                {step.details.map((detail, detailIndex) => (
                                    <motion.li
                                        key={detail}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                                        transition={{ duration: 0.4, delay: 0.5 + 0.1 * detailIndex }}
                                        className="flex items-center gap-3 text-sm"
                                    >
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke={accent}
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="flex-shrink-0"
                                        >
                                            <path d="M20 6L9 17l-5-5" />
                                        </svg>
                                        <span className="text-[#545454]">{detail}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        )}
                    </motion.div>
                </div>
            </motion.div>

            {/* Desktop progress badge (below card, centered) */}
            {isInView && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="hidden md:flex justify-center mt-6"
                >
                    <ProgressBadge current={index + 1} total={total} />
                </motion.div>
            )}
        </div>
    );
}

// ─── Client wrapper: timeline animation + steps ────────────────
export default function ProcessSteps({ steps }: { steps: ProcessStepType[] }) {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const timelineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <div ref={sectionRef} className="relative">
            {/* Timeline line (desktop) */}
            <div className="hidden md:block absolute left-[calc(50%-1px)] top-0 bottom-0 w-0.5 bg-[#f2f2f2] z-0">
                <motion.div
                    className="w-full h-full bg-gradient-to-b from-[#f55733] via-[#15bf5f] via-[#5b7cfa] via-[#f5c433] to-[#a855f7]"
                    style={{ scaleY: timelineScale, transformOrigin: "top" }}
                />
            </div>

            {/* Steps */}
            <div className="relative z-10 space-y-20 md:space-y-28">
                {steps.map((step, i) => (
                    <ProcessStep key={step.number || i} step={step} index={i} total={steps.length} />
                ))}
            </div>
        </div>
    );
}
