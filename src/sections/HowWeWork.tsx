"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const steps = [
    {
        number: "01",
        title: "Listening to Your Vision",
        description:
            "Every great project starts with a conversation. We sit down with you to understand your goals, audience, and expectations — ensuring our creative direction aligns perfectly with your vision before any design work begins.",
        details: ["In-depth discovery session", "Goal alignment workshop", "Audience & market analysis"],
        accent: "#f55733",
        image: "GIMRdH8dZSD3uPWu3xwSWnyRJY.jpg",
    },
    {
        number: "02",
        title: "Planning with Purpose",
        description:
            "Strategy comes before creativity. We analyze market trends, study competitors, and identify opportunities to craft a roadmap that gives your project the strongest possible foundation.",
        details: ["Competitive landscape review", "Strategic roadmap drafting", "Milestone & timeline planning"],
        accent: "#15bf5f",
        image: "PQ0CdHcvW9qzllrrn2lyBWphgQ.jpg",
    },
    {
        number: "03",
        title: "Visualizing Your Ideas",
        description:
            "Concepts become tangible. Our design team transforms strategic insights into user-friendly, visually compelling solutions — iterating on wireframes, mockups, and prototypes until every pixel tells your story.",
        details: ["Wireframing & prototyping", "Visual identity exploration", "Iterative feedback loops"],
        accent: "#5b7cfa",
        image: "TpZ2CrtmA37AVPZojolRnAczbQ8.jpg",
    },
    {
        number: "04",
        title: "Bringing It to Life",
        description:
            "Design meets engineering. Using cutting-edge technologies, we build and implement your project with precision — clean code, responsive layouts, and performance optimizations baked in from day one.",
        details: ["Front-end & back-end development", "Performance optimization", "Cross-platform testing"],
        accent: "#f5c433",
        image: "MlufJeWUmaLTDOPjyglgkEbHdQ.jpg",
    },
    {
        number: "05",
        title: "Delivering Success",
        description:
            "Launch is just the beginning. We ensure a seamless deployment, provide thorough documentation, and offer ongoing support — because your long-term success is our true measure of a job well done.",
        details: ["Seamless deployment & launch", "Staff training & documentation", "Ongoing support & optimization"],
        accent: "#a855f7",
        image: "xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg",
    },
];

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
function ProgressBadge({ current }: { current: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#eee] shadow-sm text-xs font-[family-name:var(--font-display)] font-bold tracking-wider uppercase"
        >
            <span className="w-2 h-2 rounded-full bg-[#f55733] animate-pulse" />
            <span className="text-[#333]">Step {current}</span>
            <span className="text-[#cfcfcf]">of {steps.length}</span>
        </motion.div>
    );
}

// ─── Single Step (self-contained observer) ─────────────────────
function ProcessStep({
    step,
    index,
    onActive,
}: {
    step: (typeof steps)[0];
    index: number;
    onActive: (stepNum: number) => void;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [isInView, setIsInView] = useState(false);

    // IntersectionObserver to trigger animation + update progress
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    onActive(index + 1);
                }
            },
            { threshold: 0.35 }
        );

        observer.observe(el);
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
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
                    <ProgressBadge current={index + 1} />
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
                        <Image
                            src={`/assets/images/${step.image}`}
                            alt={step.title}
                            fill
                            className="object-cover transition-all duration-700 group-hover:scale-105"
                        />
                        {/* Gradient overlay */}
                        <div
                            className="absolute inset-0 opacity-20 transition-opacity duration-500"
                            style={{
                                background: `linear-gradient(135deg, ${step.accent}88 0%, transparent 60%)`,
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
                                <StepNumber num={step.number} accent={step.accent} progress={isInView ? 1 : 0} />
                            </div>
                            <div>
                                <h3
                                    className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold leading-tight"
                                    style={{ color: step.accent }}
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
                                        stroke={step.accent}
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
                    <ProgressBadge current={index + 1} />
                </motion.div>
            )}
        </div>
    );
}

// ─── Main Section ──────────────────────────────────────────────
export default function HowWeWork() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const timelineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const imgY = useTransform(scrollYProgress, [0, 1], [0, -60]);

    const handleActive = (_stepNum: number) => {
        // Could be used with a parent-level active step if needed
    };

    return (
        <section
            ref={sectionRef}
            id="process"
            className="py-28 md:py-36 bg-white relative overflow-hidden"
        >
            {/* Decorative SVG */}
            <motion.div
                className="absolute right-8 top-20 opacity-[0.04] pointer-events-none hidden lg:block"
                style={{ y: imgY }}
            >
                <Image
                    src="/assets/images/nndxp7GpWoddHJ8n6U24blncI.svg"
                    alt=""
                    width={48}
                    height={48}
                />
            </motion.div>

            {/* Floating decor blobs */}
            <div className="deco-blob w-[300px] h-[300px] left-[-100px] bottom-1/3 bg-[#f55733]" />
            <div className="deco-blob w-[200px] h-[200px] right-[-50px] top-1/4 bg-[#5b7cfa]" />

            <div className="relative max-w-6xl mx-auto px-6 md:px-16">
                {/* Header */}
                <ScrollReveal>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="font-[family-name:var(--font-display)] text-xs font-extrabold text-[#cfcfcf]">
                            {`{`}
                        </span>
                        <span className="font-[family-name:var(--font-display)] text-xs font-extrabold tracking-[0.1em] uppercase text-[#545454]">
                            How We Work
                        </span>
                        <span className="font-[family-name:var(--font-display)] text-xs font-extrabold text-[#cfcfcf]">
                            {`}`}
                        </span>
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.1}>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl lg:text-6xl font-light text-[#333] leading-[1.1] mb-4">
                        Strategic Steps to Impactful Results
                    </h2>
                </ScrollReveal>

                <ScrollReveal delay={0.15}>
                    <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757575] leading-relaxed max-w-2xl mb-16 md:mb-20">
                        From initial conversation to long-term success — our proven process
                        ensures every project is built on strategy, creativity, and
                        precision.
                    </p>
                </ScrollReveal>

                {/* Process Steps with Timeline */}
                <div className="relative">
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
                            <ProcessStep key={step.number} step={step} index={i} onActive={handleActive} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
