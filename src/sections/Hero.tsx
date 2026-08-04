"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { HomePageData } from "@/lib/types";

interface HeroProps {
  /** Homepage hero content, fetched server-side from the Sanity CMS. */
  content: HomePageData;
}

export default function Hero({ content }: HeroProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const [isMobile, setIsMobile] = useState(
        typeof window !== "undefined" ? window.innerWidth < 768 : false
    );

    // Hero content from CMS, falling back to the original hardcoded copy.
    const kicker = content.heroKicker || "Creative · Developer · Growth Strategist";
    const heading = content.heroHeading || "melquidez";
    const subtitle =
        content.heroSubtitle ||
        "Bridging design, code, and brand strategy to build digital experiences that actually move businesses forward.";
    // Videos: mobile (vertical) on <768px, desktop (landscape) otherwise.
    const videoSrc = isMobile
        ? content.heroVideoMobile || "/assets/videos/hero-video-2.mp4"
        : content.heroVideoDesktop || "/assets/videos/hero-video-1.mp4";
    const poster = content.heroPoster || "/assets/images/video-poster-1.jpg";

    // Lock slide to initial viewport (svh — small viewport, stable on iOS)
    const slidePx =
        typeof window !== "undefined" ? window.innerHeight * -0.6 : 0;

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    // Desktop: slide left | Mobile: slide up (using locked pixel values)
    // Output range must use consistent units: "0vw" (string) for x-axis,
    // 0 (number) for y-axis — framer-motion can't interpolate between
    // "0vw" and a pixel number on the y-axis.
    const slideValue = isMobile ? slidePx : "-60vw";
    const outputStart = isMobile ? 0 : "0vw";
    const textX = useTransform(scrollYProgress, [0, 0.6, 1], [outputStart, slideValue, slideValue]);
    const textOpacity = useTransform(scrollYProgress, [0, 0.5, 0.65, 1], [1, 1, 0, 0]);

    return (
        <section
            ref={sectionRef}
            className="relative bg-[#fcfcfc]"
            style={{ height: "200svh" }}
        >
            {/* FULL BACKGROUND VIDEO - sticky */}
            {/* Needs to be 100vh */}
            <div className="sticky top-0 z-0 w-full h-[100vh] overflow-hidden">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    poster={poster}
                    className="w-full h-full object-cover"
                >
                    <source src={videoSrc} type="video/mp4" />
                </video>
            </div>

            {/* STICKY OVERLAY */}
            <div className="fixed inset-0 top-0 z-10 pointer-events-none overflow-hidden">
                {/* LEFT PANEL - slides left or up depending on screen */}
                <motion.div
                    className="absolute z-10 pointer-events-auto md:inset-y-0 md:left-0 md:flex md:items-center
                     top-0 left-0 right-0 h-1/2 md:h-full md:w-[50vw] w-full"
                    style={{
                        x: isMobile ? "0vw" : textX,
                        y: isMobile ? textX : "0vh",
                        opacity: textOpacity,
                    }}
                >
                    <div className="h-full w-full bg-[#fcfcfc] flex items-center pr-0 md:pr-16">
                        <div className="pl-6 md:pl-[80px] lg:pl-[120px] max-w-xl px-4 md:px-0">
                            {/* X + We are digital design */}
                            <div className="flex items-center gap-3 mb-4 md:mb-5">
                                <svg width="22" height="22" viewBox="0 0 34 34" className="flex-shrink-0 md:w-[26px] md:h-[26px]">
                                    <path d="M 18.214 0 L 15.786 0 L 15.786 14.068 L 5.838 4.121 L 4.121 5.838 L 14.068 15.786 L 0 15.786 L 0 18.214 L 14.068 18.214 L 4.121 28.162 L 5.838 29.879 L 15.786 19.931 L 15.786 34 L 18.214 34 L 18.214 19.931 L 28.162 29.879 L 29.879 28.162 L 19.931 18.214 L 34 18.214 L 34 15.786 L 19.931 15.786 L 29.879 5.838 L 28.162 4.121 L 18.214 14.068 Z" fill="#f55733" />
                                </svg>
                                <p className="font-[family-name:var(--font-display)] text-[10px] md:text-xs font-extrabold tracking-[0.2em] uppercase text-[#545454]">
                                    {kicker}
                                </p>
                            </div>

                            <h1 className="font-[family-name:var(--font-display)] text-5xl sm:text-7xl md:text-[150px] lg:text-[160px] font-extrabold leading-[0.8] text-[#333] tracking-tight">
                                {heading}
                                <span className="text-accent text-[50px] md:text-[94px] font-[family-name:var(--font-sans)]">.</span>
                            </h1>

                            <p className="mt-3 md:mt-5 max-w-md font-[family-name:var(--font-display)] text-sm md:text-lg font-light text-[#545454] leading-relaxed">
                                {subtitle}
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
