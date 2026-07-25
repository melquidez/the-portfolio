"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollJackHero from "@/components/ScrollJackHero";
import StatsRow from "@/components/StatsRow";
import LogoMarquee, {
    companyLogosRow1,
    companyLogosRow2,
} from "@/components/LogoMarquee";

// ===== Stats =====
const stats = [
    { label: "Years Experience", target: 8 },
    { label: "Projects Done", target: 500 },
    { label: "Happy Clients", target: 150 },
    { label: "Satisfied Clients", target: 99, suffix: "%" },
];

// ===== Journey milestones =====
const milestones = [
    {
        date: "2019",
        title: "Inception of MELQUIDEZ Studio",
        desc: "Founded with a vision to revolutionize digital marketing through innovative strategies and cutting-edge technology.",
        image: "5yyiq2tkZSescxjDzYMQnk1n8E_d2c3.jpg",
        accent: "#f55733",
    },
    {
        date: "2020",
        title: "Launch of Comprehensive Branding Services",
        desc: "Expanded our offerings to include holistic branding solutions, helping clients establish strong and memorable brand identities.",
        image: "63bZ92C1IACgwkpUtZ6XhJIjGLo_22b4.jpg",
        accent: "#15bf5f",
    },
    {
        date: "2021",
        title: "Introduction of Advanced Web Development",
        desc: "Enhanced our service portfolio with state-of-the-art web development capabilities, delivering dynamic and responsive websites.",
        image: "CbmkqNbxGqLIF6f8HhhLjAtITV8.jpg",
        accent: "#5b7cfa",
    },
    {
        date: "2023",
        title: "Expansion into Digital Marketing",
        desc: "Broadened our expertise to encompass comprehensive digital marketing services, driving online growth and engagement for our clients.",
        image: "Z7xKN4BD6bpZC5SYsPjilDl2J8_db69.jpeg",
        accent: "#f5c433",
    },
    {
        date: "2024",
        title: "Achievement of 500+ Successful Projects",
        desc: "Celebrated the completion of over 500 projects, reflecting our commitment to excellence and client satisfaction.",
        image: "DRmXHpCYBybKANjsypghwN6FGCY.svg",
        accent: "#a855f7",
    },
];

// ===== Awards =====
const awards = [
    {
        name: "Awwwards",
        award: "Site of the Month",
        year: "2025",
        color: "#f55733",
        image: "37G2nkRQW6auGI2Hd79xjRiKWfc_84e3.svg",
    },
    {
        name: "CSS Design Awards",
        award: "Innovation Award",
        year: "2024",
        color: "#15bf5f",
        image: "CWCPDfg166Jzi3s28EmKJXDSRY8_36d2.svg",
    },
    {
        name: "Webby Awards",
        award: "Best User Experience",
        year: "2024",
        color: "#5b7cfa",
        image: "IjJbAwaA1ZLyEKeoY7Rt34gi8_10c7.svg",
    },
    {
        name: "Web Excellence Awards",
        award: "Digital Marketing",
        year: "2023",
        color: "#f5c433",
        image: "kx7i9t6VjfxyzohOBwWoVkPs_d503.svg",
    },
];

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
    onActive,
}: {
    m: (typeof milestones)[0];
    i: number;
    onActive: (index: number) => void;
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
                    onActive(i);
                }
            },
            { threshold: 0.35 }
        );
        observer.observe(el);
        return () => observer.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const isReversed = i % 2 === 1;

    return (
        <div ref={ref}>
            {/* Mobile active year badge */}
            {isInView && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden flex justify-center mb-6"
                >
                    <ActiveYearBadge year={m.date} accent={m.accent} />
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
                        <Image
                            src={`/assets/images/${m.image}`}
                            alt={m.title}
                            fill
                            className="object-cover transition-all duration-700 group-hover:scale-105"
                        />
                        <div
                            className="absolute inset-0 opacity-20 transition-opacity duration-500"
                            style={{
                                background: `linear-gradient(135deg, ${m.accent}88 0%, transparent 60%)`,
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
                                    style={{ color: m.accent }}
                                >
                                    {m.date}
                                </span>
                            </div>
                            <div>
                                <h3
                                    className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold leading-tight"
                                    style={{ color: m.accent }}
                                >
                                    {m.title}
                                </h3>
                            </div>
                        </div>

                        <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#545454] leading-relaxed">
                            {m.desc}
                        </p>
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
                    <ActiveYearBadge year={m.date} accent={m.accent} />
                </motion.div>
            )}
        </div>
    );
}

// ===== Page =====
export default function AboutPage() {
    const timelineRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: timelineRef,
        offset: ["start end", "end start"],
    });

    const timelineScale = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="bg-[#fcfcfc]">
            <ScrollJackHero
                bgImage="/assets/images/29amBkkRhwTMnqGwWbRkfjBNCI_fb9f.jpg"
                tagline="At the heart of every idea is a team that dares to ask, explore, and build together."
                heading="about"
                arcText="CREATE · IDEA · INSIGHT · SOLUTION ·"
            />

            {/* ===== WHO WE ARE ===== */}
            <section className="py-20 md:py-28 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-16">
                    <ScrollReveal>
                        <p className="section-label flex items-center gap-2 mb-3">
                            <span className="section-braces">{`{`}</span>Who We Are
                            <span className="section-braces">{`}`}</span>
                        </p>
                        <h2 className="section-heading mb-16">
                            We are leading digital marketing agency
                        </h2>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                        <ScrollReveal direction="left">
                            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl shadow-black/5">
                                <Image
                                    src="/assets/images/xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg"
                                    alt="MELQUIDEZ Studio"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                            </div>
                        </ScrollReveal>

                        <ScrollReveal direction="right">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-[2px] bg-[#f55733]" />
                                <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] uppercase tracking-wider">
                                    Our story
                                </span>
                            </div>
                            <p className="text-body mb-8">
                                At MELQUIDEZ Studio, we specialize in crafting custom web
                                solutions, including branding, web design, development, and
                                marketing, tailored to meet your business needs.
                            </p>

                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-[2px] bg-[#15bf5f]" />
                                <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] uppercase tracking-wider">
                                    Our Mission
                                </span>
                            </div>
                            <p className="text-body mb-8">
                                Our mission is to lead in digital marketing by delivering
                                innovative solutions in branding, web design, development, and
                                marketing. We aim to create impactful designs that resonate with
                                audiences and drive success for our clients.
                            </p>

                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-[2px] bg-[#5b7cfa]" />
                                <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] uppercase tracking-wider">
                                    Our Values
                                </span>
                            </div>
                            <p className="text-body">
                                We value creativity, innovation, and client satisfaction. Our
                                approach is centered on understanding client visions, strategic
                                planning, and delivering high-quality, impactful results.
                            </p>
                        </ScrollReveal>
                    </div>

                    <StatsRow stats={stats} className="mt-16 mb-12" />
                    <LogoMarquee row1={companyLogosRow1} row2={companyLogosRow2} />
                </div>
            </section>

            {/* ===== OUR JOURNEY ===== */}
            <section className="py-20 md:py-28 bg-[#fcfcfc] relative overflow-hidden">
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
                                Our Journey
                            </span>
                            <span className="font-[family-name:var(--font-display)] text-xs font-extrabold text-[#cfcfcf]">
                                {`}`}
                            </span>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl lg:text-6xl font-light text-[#333] leading-[1.1] mb-4">
                            Milestones in Our Growth
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.15}>
                        <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757575] leading-relaxed max-w-2xl mb-16 md:mb-20">
                            From inception to impact &mdash; each milestone marks a step
                            forward in our journey of creativity and innovation.
                        </p>
                    </ScrollReveal>

                    {/* Timeline Steps */}
                    <div ref={timelineRef} className="relative">
                        {/* Center line (desktop) */}
                        <div className="hidden md:block absolute left-[calc(50%-1px)] top-0 bottom-0 w-0.5 bg-[#f2f2f2] z-0">
                            <motion.div
                                className="w-full h-full bg-gradient-to-b from-[#f55733] via-[#15bf5f] via-[#5b7cfa] via-[#f5c433] to-[#a855f7]"
                                style={{ scaleY: timelineScale, transformOrigin: "top" }}
                            />
                        </div>

                        {/* Steps */}
                        <div className="relative z-10 space-y-20 md:space-y-28">
                            {milestones.map((m, i) => (
                                <JourneyStep
                                    key={m.date}
                                    m={m}
                                    i={i}
                                    onActive={setActiveIndex}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== OUR RECOGNITIONS ===== */}
            <section className="py-20 md:py-28 bg-[#fcfcfc]">
                <div className="max-w-7xl mx-auto px-6 md:px-16">
                    <ScrollReveal>
                        <p className="section-label flex items-center gap-2 mb-3">
                            <span className="section-braces">{`{`}</span>Our Recognitions
                            <span className="section-braces">{`}`}</span>
                        </p>
                        <h2 className="section-heading mb-16">
                            Honors and Awards
                        </h2>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {awards.map((award, i) => (
                            <motion.div
                                key={award.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="bg-white rounded-2xl border border-[#eee] p-8 text-center card-hover"
                            >
                                <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center">
                                    <Image
                                        src={`/assets/images/${award.image}`}
                                        alt={award.name}
                                        width={56}
                                        height={56}
                                        className="object-contain"
                                    />
                                </div>
                                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#333] mb-1">
                                    {award.name}
                                </h3>
                                <p className="text-sm text-[#757575] mb-1">{award.award}</p>
                                <span className="text-xs font-bold" style={{ color: award.color }}>
                                    {award.year}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
