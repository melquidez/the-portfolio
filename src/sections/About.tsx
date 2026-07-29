"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import StatsRow from "@/components/StatsRow";
import LogoMarquee, {
    companyLogosRow1,
    companyLogosRow2,
} from "@/components/LogoMarquee";

const stats = [
    { label: "Years Experience", target: 10 },
    { label: "Graphics Done", target: 100, suffix: "+" },
    { label: "Web Projects", target: 10, suffix: "+" },
    { label: "Marketing", target: 3, suffix: "yr" },
];

export default function About() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const headingX = useTransform(scrollYProgress, [0, 1], [0, -60]);

    return (
        <section ref={sectionRef} id="about" className="py-28 md:py-36 bg-white relative overflow-hidden">
            {/* Sticky corner decorative element */}


            <div className="max-w-7xl mx-auto px-6 md:px-16">
                {/* Section Label */}
                <ScrollReveal>
                    <p className="section-label flex items-center gap-2 mb-3">
                        <span className="section-braces">{`{`}</span>
                        Who We Are
                        <span className="section-braces">{`}`}</span>
                    </p>
                </ScrollReveal>

                {/* Heading with horizontal parallax */}
                <motion.div style={{ x: headingX }} className="mb-16">
                    <h2 className="section-heading">
                        From pixels to strategy — a one-person studio
                    </h2>
                </motion.div>

                {/* Content grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    {/* Left column - about image */}

                    <ScrollReveal direction="left">
                        <div className="relative">
                            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl shadow-black/5">
                                <Image
                                    src="/assets/images/xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg"
                                    alt="MELQUIDEZ Studio"
                                    fill
                                    className="object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                            </div>
                            <div className="absolute -bottom-5 -right-5 w-28 h-28 bg-[#f55733]/5 rounded-2xl -z-10 border border-[#f55733]/10" />
                            <div className="absolute -top-5 -left-5 w-20 h-20 bg-[#15bf5f]/5 rounded-xl -z-10" />
                        </div>
                    </ScrollReveal>

                    {/* Right column - content */}
                    <ScrollReveal direction="right">


                        {/* Our story */}
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-8 h-[2px] bg-[#f55733]" />
                            <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] uppercase tracking-wider">
                                My story
                            </span>
                        </div>

                        <p className="text-body mb-6">
                            I&apos;m <strong>Melquidez Lazaro</strong> — a multi-disciplinary creative and 
                            marketing professional with over a decade of experience spanning 
                            graphic design, web development, and brand growth strategy.
                        </p>

                        <p className="text-body mb-6">
                            I started in <strong>graphic design</strong>, learning the craft of product 
                            development with a deep understanding of printing rules and production. 
                            That foundation taught me how design translates from screen to shelf. 
                            From there, I moved into <strong>freelance development</strong> — building complete 
                            web experiences from UI/UX through frontend and backend.
                        </p>

                        <p className="text-body mb-10">
                            Today, I work full-time in <strong>marketing, focused on growth strategy</strong>. 
                            But I never stopped being a builder. I&apos;m endlessly curious about how 
                            <strong> AI and emerging technology</strong> can bridge the gap between creative 
                            execution and marketing intelligence — and that&apos;s exactly where MELQUIDEZ 
                            lives: at the intersection of <strong>craft, code, and strategy</strong>.
                        </p>

                        {/* Stats */}
                        <StatsRow stats={stats} className="mb-10" />

                        {/* Company logos — double-row scrolling marquee */}
                        <LogoMarquee row1={companyLogosRow1} row2={companyLogosRow2} />

                        <div className="mt-8 text-center">
                            <Link
                                href="/about"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-[#f55733] text-white rounded-full text-sm font-bold hover:bg-[#d94a2b] transition-all"
                            >
                                Read My Full Story
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
