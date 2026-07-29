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
    { label: "Years Creating", target: 10, suffix: "+" },
    { label: "Graphics Done", target: 100, suffix: "+" },
    { label: "Web Projects", target: 10, suffix: "+" },
    { label: "Marketing Focus", target: 3, suffix: "yr" },
];

// ===== Journey milestones (real timeline) =====
const milestones = [
    {
        date: "2019",
        title: "Graphic Design Roots",
        desc: "Started as a graphic designer focusing on product development. Built a deep understanding of printing rules, production workflows, and how design translates from screen to physical product.",
        image: "GIMRdH8dZSD3uPWu3xwSWnyRJY.jpg",
        accent: "#f55733",
        tags: ["Print Design", "Product Development", "Production Workflows"],
    },
    {
        date: "2020",
        title: "Freelance Development",
        desc: "Transitioned into freelance web development — learning full-stack from UI/UX design through frontend and backend. This phase bridged my design instincts with technical execution, delivering end-to-end digital products.",
        image: "PQ0CdHcvW9qzllrrn2lyBWphgQ.jpg",
        accent: "#15bf5f",
        tags: ["UI/UX", "Frontend", "Backend", "Full-Stack"],
    },
    {
        date: "2021",
        title: "Building Digital Products",
        desc: "Deepened development expertise, taking on increasingly complex projects — responsive web apps, custom integrations, and performance-optimized builds that merged clean design with solid engineering.",
        image: "TpZ2CrtmA37AVPZojolRnAczbQ8.jpg",
        accent: "#5b7cfa",
        tags: ["React", "Next.js", "Custom Solutions", "Integrations"],
    },
    {
        date: "2023",
        title: "Pivot to Marketing & Growth",
        desc: "Transitioned into a full-time marketing role focused on growth strategy. Applied analytical thinking and creative problem-solving to brand growth — proving that a builder's mindset is a marketer's superpower.",
        image: "MlufJeWUmaLTDOPjyglgkEbHdQ.jpg",
        accent: "#f5c433",
        tags: ["Growth Strategy", "Brand Marketing", "Data-Driven"],
    },
    {
        date: "2024+",
        title: "Bridging AI, Tech & Marketing",
        desc: "Deep dive into AI integration workflows — exploring how machine learning, automation, and intelligent systems can transform marketing execution. Passionate about staying at the bleeding edge where technology meets brand strategy.",
        image: "xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg",
        accent: "#a855f7",
        tags: ["AI Integration", "Marketing Automation", "Tech Bridge"],
    },
];

// ===== Skills / Specialties =====
const specialties = [
    {
        title: "Print & Product Design",
        desc: "Deep knowledge of printing rules, production standards, and design-for-manufacturing. I don't just design — I design things that can actually be made.",
        icon: (
            <path d="M17.5 12a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0zM4 4l5.5 5.5M20 20l-5.5-5.5" />
        ),
        color: "#f55733",
    },
    {
        title: "Full-Stack Development",
        desc: "End-to-end web development from wireframes to deployment. UI/UX design, responsive frontends, robust backends — I build things that work, look good, and scale.",
        icon: (
            <path d="M10 6L6 12l4 6M14 6l4 6-4 6" />
        ),
        color: "#5b7cfa",
    },
    {
        title: "Growth Marketing",
        desc: "Data-informed brand growth strategy. I combine creative execution with analytical rigor — running campaigns, optimizing funnels, and measuring what actually moves the needle.",
        icon: (
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        ),
        color: "#f5c433",
    },
    {
        title: "AI Integration",
        desc: "Exploring how AI transforms creative and marketing workflows. From prompt engineering to automation pipelines — I'm learning, building, and applying the latest in machine learning to real marketing problems.",
        icon: (
            <path d="M12 3v18M3 12h18M3 3l18 18M21 3l-18 18" />
        ),
        color: "#a855f7",
    },
];

// ─── Specialty Card ────────────────────────────────────────────
function SpecialtyCard({
    s,
    i,
}: {
    s: (typeof specialties)[0];
    i: number;
}) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="bg-[#fcfcfc] rounded-2xl p-8 relative overflow-hidden transition-all duration-500"
            style={{
                border: `1px solid ${hovered ? s.color + "40" : "#eee"}`,
                boxShadow: hovered
                    ? `0 25px 50px -12px ${s.color}20`
                    : "0 1px 3px rgba(0,0,0,0.02)",
                transform: hovered ? "translateY(-4px)" : "translateY(0)",
            }}
        >
            <div
                className="absolute top-0 left-0 h-[4px] rounded-full"
                style={{
                    background: s.color,
                    width: hovered ? "100%" : "30%",
                    transition: "width 0.5s ease",
                }}
            />
            <div className="flex items-start gap-4 mb-4">
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                        backgroundColor: `${s.color}12`,
                        transform: hovered
                            ? "scale(1.1) rotate(6deg)"
                            : "scale(1) rotate(0deg)",
                        transition: "all 0.3s ease",
                    }}
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={s.color}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    >
                        {s.icon}
                    </svg>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#333]">
                    {s.title}
                </h3>
            </div>
            <p className="font-[family-name:var(--font-display)] text-sm text-[#545454] leading-relaxed">
                {s.desc}
            </p>
        </motion.div>
    );
}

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

                        <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#545454] leading-relaxed mb-5">
                            {m.desc}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                            {m.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 text-[11px] font-semibold rounded-full"
                                    style={{
                                        backgroundColor: `${m.accent}12`,
                                        color: m.accent,
                                    }}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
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
                tagline="A designer who learned to code. A developer who learned to market. A builder at heart."
                heading="about"
            />

            {/* ===== WHO I AM ===== */}
            <section className="py-20 md:py-28 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 md:px-16">
                    <ScrollReveal>
                        <p className="section-label flex items-center gap-2 mb-3">
                            <span className="section-braces">{`{`}</span>Who I Am
                            <span className="section-braces">{`}`}</span>
                        </p>
                        <h2 className="section-heading mb-16">
                            Creative. Developer. Growth Strategist.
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
                                    My Background
                                </span>
                            </div>

                            <p className="text-body mb-6">
                                I&apos;m <strong>Melquidez Lazaro</strong> — and MELQUIDEZ is me. Not an 
                                agency, not a team. A single, multi-disciplinary professional who 
                                has spent over a decade working across the full spectrum of creative 
                                and technical disciplines.
                            </p>

                            <p className="text-body mb-6">
                                My career started in <strong>graphic design</strong>, where I learned the 
                                discipline of product development and the unforgiving rules of print 
                                production. That foundation taught me precision, process, and the 
                                importance of designing for real-world constraints — a lesson that 
                                still informs everything I build today.
                            </p>

                            <p className="text-body mb-6">
                                I then moved into <strong>freelance web development</strong>, teaching myself 
                                full-stack development and design systems. I learned to think in 
                                components, to optimize for performance, and to build user interfaces 
                                that didn&apos;t just look good — they actually worked.
                            </p>

                            <p className="text-body mb-6">
                                Today, I work full-time in <strong>marketing, focused on growth strategy</strong>. 
                                But I never stopped being a creator. I&apos;m deeply curious about how 
                                <strong> AI and emerging technology</strong> are reshaping marketing — and 
                                I spend my time building at that exact intersection.
                            </p>

                            <p className="text-body">
                                <strong>MELQUIDEZ</strong> exists because the most interesting work happens 
                                where disciplines collide. Where design meets code. Where marketing 
                                meets engineering. Where AI meets human creativity.
                            </p>

                            <StatsRow stats={stats} className="mt-12 mb-10" />
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* ===== MY JOURNEY ===== */}
            <section className="py-20 md:py-28 bg-[#fcfcfc] relative overflow-hidden">
                <div className="deco-blob w-[300px] h-[300px] left-[-100px] bottom-1/3 bg-[#f55733]" />
                <div className="deco-blob w-[200px] h-[200px] right-[-50px] top-1/4 bg-[#5b7cfa]" />

                <div className="relative max-w-6xl mx-auto px-6 md:px-16">
                    <ScrollReveal>
                        <div className="flex items-center gap-2 mb-2">
                            <span className="font-[family-name:var(--font-display)] text-xs font-extrabold text-[#cfcfcf]">
                                {`{`}
                            </span>
                            <span className="font-[family-name:var(--font-display)] text-xs font-extrabold tracking-[0.1em] uppercase text-[#545454]">
                                My Journey
                            </span>
                            <span className="font-[family-name:var(--font-display)] text-xs font-extrabold text-[#cfcfcf]">
                                {`}`}
                            </span>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl lg:text-6xl font-light text-[#333] leading-[1.1] mb-4">
                            A Decade of Making Things
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.15}>
                        <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757575] leading-relaxed max-w-2xl mb-16 md:mb-20">
                            My path wasn&apos;t linear. It was driven by curiosity — from print 
                            design to code, from code to marketing, always chasing the 
                            question: &ldquo;How does this work, and how can I use it?&rdquo;
                        </p>
                    </ScrollReveal>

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

            {/* ===== SKILLS & SPECIALTIES ===== */}
            <section className="py-20 md:py-28 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-16">
                    <ScrollReveal>
                        <p className="section-label flex items-center gap-2 mb-3">
                            <span className="section-braces">{`{`}</span>What I Do
                            <span className="section-braces">{`}`}</span>
                        </p>
                        <h2 className="section-heading mb-6">
                            Skills Across the Full Spectrum
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757575] leading-relaxed max-w-2xl mb-16">
                            I don&apos;t fit neatly into a single box. That&apos;s the point. These are 
                            the disciplines I move between — and the connections between them 
                            are where the real value lives.
                        </p>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        {specialties.map((s, i) => (
                            <SpecialtyCard key={s.title} s={s} i={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== PHILOSOPHY ===== */}
            <section className="py-20 md:py-28 bg-[#fcfcfc]">
                <div className="max-w-4xl mx-auto px-6 md:px-16 text-center">
                    <ScrollReveal>
                        <p className="section-label flex items-center justify-center gap-2 mb-3">
                            <span className="section-braces">{`{`}</span>My Philosophy
                            <span className="section-braces">{`}`}</span>
                        </p>
                        <h2 className="section-heading mb-8">
                            Design without strategy is decoration. <br />
                            Strategy without execution is theory.
                        </h2>
                        <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757575] leading-relaxed max-w-2xl mx-auto mb-8">
                            I believe the best work comes from understanding the full picture — 
                            not just one corner of it. That&apos;s why I never stopped learning. 
                            Every new skill I pick up makes the rest of my toolkit stronger.
                        </p>
                        <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757575] leading-relaxed max-w-2xl mx-auto">
                            Whether it&apos;s a brand identity, a web application, or a growth 
                            campaign — I bring the same curiosity, precision, and 
                            multi-disciplinary perspective to every project.
                        </p>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
}
