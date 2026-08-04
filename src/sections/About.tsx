"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import AboutBio, { AboutHeading } from "@/components/AboutBio";
// Marquee logos — temporarily not used (Mel: not using for now).
// import LogoMarquee, {
//     companyLogosRow1,
//     companyLogosRow2,
// } from "@/components/LogoMarquee";

export default function About() {
    return (
        <section id="about" className="py-28 md:py-36 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-16">
                {/* Section Label + Heading */}
                <ScrollReveal>
                    <AboutHeading />
                </ScrollReveal>

                {/* Content grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    {/* Left column - about image */}
                    <ScrollReveal direction="left">
                        <div className="relative">
                            <div className="relative w-full aspect-[1/1] rounded-3xl overflow-hidden shadow-xl shadow-black/5">
                                <Image
                                    src="/assets/images/xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg"
                                    alt="MELQUIDEZ Studio"
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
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
                        <AboutBio />

                        {/* Company logos — double-row scrolling marquee */}
                        {/* Temporarily removed — not using marquee logos for now. */}
                        {/* <div className="mt-10">
                            <LogoMarquee row1={companyLogosRow1} row2={companyLogosRow2} />
                        </div> */}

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
