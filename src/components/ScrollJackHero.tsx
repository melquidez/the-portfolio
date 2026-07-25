"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

interface ScrollJackHeroProps {
    /** Background image path */
    bgImage: string;
    /** Tagline text that fades in as doors open */
    tagline: string;
    /** The "#" symbol color (optional, defaults to orange) */
    hashColor?: string;
    /** The heading text (e.g. "about") that sits on doors and slides up */
    heading: string;
    /** Arc/curved text shown below the tagline (optional) */
    arcText?: string;
}

export default function ScrollJackHero({
    bgImage,
    tagline,
    hashColor = "#f55733",
    heading,
    arcText,
}: ScrollJackHeroProps) {
    const sectionRef = useRef<HTMLDivElement>(null);

    // Lock to initial viewport (svh — small viewport, stable on iOS)
    const scrollHeight = "400svh";
    const headingVhPx =
        typeof window !== "undefined" ? window.innerHeight * -1 : 0;

    const { scrollYProgress: headerScroll } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    // Door sliding — fully open by scroll 0.7
    const leftX = useTransform(headerScroll, [0, 0.7, 1], ["0vw", "-50vw", "-50vw"]);
    const rightX = useTransform(headerScroll, [0, 0.7, 1], ["0vw", "50vw", "50vw"]);

    // Heading slides up off screen (locked to initial viewport)
    const headingY = useTransform(headerScroll, [0, 0.1, 0.5, 0.55], [0, 0, headingVhPx, headingVhPx]);

    // Tagline fades in tied to door progress
    const doorProgress = useTransform(headerScroll, [0, 0.7], [0, 1]);
    const taglineOpacity = useTransform(doorProgress, [0, 0.2, 0.5], [0, 0, 1]);

    return (
        <section ref={sectionRef} className="relative bg-[#fcfcfc]" style={{ height: scrollHeight }}>
            {/* Sticky container — image + tagline */}
            <div className="sticky top-0 z-0 w-full h-[100dvh] overflow-hidden">
                <Image
                    src={bgImage}
                    alt=""
                    fill
                    className="object-cover"
                />

                {/* Tagline — on the image, behind doors */}
                <motion.div
                    className="absolute inset-0 z-[5] flex flex-col items-center justify-center text-center pointer-events-none"
                    style={{ opacity: taglineOpacity }}
                >
                    <p className="font-[family-name:var(--font-display)] text-xl md:text-3xl lg:text-4xl font-bold text-[#333] max-w-2xl leading-snug px-6">
                        {tagline}
                    </p>
                    {arcText && (
                        <div className="mt-10">
                            <div className="relative w-[140px] h-[40px]">
                                <svg viewBox="0 0 200 25" className="w-full h-full">
                                    <path d="M 5 20 Q 100 -5 195 20" fill="none" id="hero-arc" />
                                    <text className="fill-[#545454] text-[7px] font-[family-name:var(--font-display)] tracking-[0.3em]">
                                        <textPath href="#hero-arc" startOffset="5%">{arcText}</textPath>
                                    </text>
                                </svg>
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>

            {/* Fixed overlay: doors + heading */}
            <div className="fixed inset-0 top-0 z-10 pointer-events-none">
                {/* Left door */}
                <motion.div
                    className="absolute top-0 left-0 h-full bg-[#fcfcfc]"
                    style={{ width: "50vw", x: leftX }}
                />

                {/* Right door */}
                <motion.div
                    className="absolute top-0 right-0 h-full bg-[#fcfcfc]"
                    style={{ width: "50vw", x: rightX }}
                />

                {/* Heading on top of doors */}
                <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ y: headingY }}
                >
                    <div className="flex items-center gap-4">
                        <span
                            className="font-[family-name:var(--font-display)] text-[clamp(60px,20vw,100px)] md:text-[160px] font-black leading-none"
                            style={{ color: hashColor }}
                        >
                            #
                        </span>
                        <h1 className="font-[family-name:var(--font-display)] text-[clamp(36px,12vw,72px)] md:text-[160px] font-bold text-[#333] leading-none">
                            {heading}
                        </h1>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
