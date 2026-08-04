"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";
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
}

export default function ScrollJackHero({
    bgImage,
    tagline,
    hashColor = "#f55733",
    heading,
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
    // const headingY = useTransform(headerScroll, [0, 0.1, 0.5, 0.55], [0, 0, headingVhPx, headingVhPx]);


    // 1. Map scroll to opaque height (100% → 0%)
    const opaqueHeight = useTransform(headerScroll, [0.0, 0.4], [100, 0]);

    // 2. Create soft fade zone (optional – if you want a smooth gradient instead of a hard edge)
    const fadeStart = useTransform(opaqueHeight, (v) => Math.max(0, v - 10));
    const fadeEnd = useTransform(opaqueHeight, (v) => Math.min(20, v + 10));

    // 3. Build the mask image string as a motion value
    const maskImage = useMotionTemplate`linear-gradient(
        to bottom,
        black ${fadeStart}%,
        transparent ${fadeEnd}%
    )`;





    // Tagline fades in tied to door progress
    const doorProgress = useTransform(headerScroll, [0, 0.7], [0, 1]);
    const taglineOpacity = useTransform(doorProgress, [0, 0.2, 0.5], [0, 0, 1]);

    return (
        <section ref={sectionRef} className="relative bg-[#333]" style={{ height: scrollHeight }}>
            {/* Sticky container — image + tagline */}
            <div className="sticky top-0 z-0 w-full h-[100vh] overflow-hidden">
                <Image
                    src={bgImage}
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover opacity-50"
                />

                {/* Tagline — on the image, behind doors */}
                <motion.div
                    className="absolute inset-0 z-[5] flex flex-col items-center justify-center text-center pointer-events-none"
                    style={{ opacity: taglineOpacity }}
                >
                    <p className="font-[family-name:var(--font-display)] text-xl md:text-3xl lg:text-4xl font-black text-white max-w-2xl leading-snug px-6">
                        {tagline}
                    </p>

                </motion.div>
            </div>

            {/* Fixed overlay: doors + heading */}
            <div className="fixed inset-0 top-0 z-10 pointer-events-none">
                {/* Left door */}
                <motion.div
                    className="absolute top-0 left-0 h-[100vh] bg-[#fcfcfc]"
                    style={{ width: "50vw", x: leftX }}
                />

                {/* Right door */}
                <motion.div
                    className="absolute top-0 right-0 h-[100vh] bg-[#fcfcfc]"
                    style={{ width: "50vw", x: rightX }}
                />

                {/* Heading on top of doors */}
                <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                        // y: headingY, 
                        maskImage,
                        WebkitMaskImage: maskImage
                    }}
                >
                    <div className="flex items-center gap-4">
                        <span
                            className="font-[family-name:var(--font-display)] text-[clamp(60px,20vw,100px)] md:text-[160px] font-black leading-none"
                            style={{ color: hashColor }}
                        >
                            #
                        </span>
                        <h1 className="font-[family-name:var(--font-display)] uppercase text-[clamp(36px,12vw,72px)] md:text-[160px] font-black text-[#333] leading-none">
                            {heading}
                        </h1>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
