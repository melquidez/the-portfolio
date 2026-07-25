"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const ctaAvatars = [
  "GIMRdH8dZSD3uPWu3xwSWnyRJY.jpg",
  "PQ0CdHcvW9qzllrrn2lyBWphgQ.jpg",
  "TpZ2CrtmA37AVPZojolRnAczbQ8.jpg",
  "MlufJeWUmaLTDOPjyglgkEbHdQ.jpg",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Lock to initial viewport (sync script set --rvh before hydration)
  const lockVh = (mult: number): string | number => {
    if (typeof document === "undefined") return `${mult}vh`;
    const rvh = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--rvh")
    );
    return rvh ? `${rvh * mult}px` : `${mult}vh`;
  };
  const scrollHeight = lockVh(200);
  const slidePx = (() => {
    if (typeof document === "undefined") return 0;
    const rvh = parseFloat(
      getComputedStyle(document.documentElement).getPropertyValue("--rvh")
    );
    return rvh ? rvh * -60 : window.innerHeight * -0.6;
  })();

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Desktop: slide left | Mobile: slide up (using locked pixel values)
  const slideValue = isMobile ? slidePx : "-60vw";
  const textX = useTransform(scrollYProgress, [0, 0.6, 1], ["0vw", slideValue, slideValue]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5, 0.65, 1], [1, 1, 0, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#fcfcfc]"
      style={{ height: scrollHeight }}
    >
      {/* FULL BACKGROUND VIDEO - sticky */}
      <div className="sticky top-0 z-0 w-full h-[100dvh] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/assets/images/video-poster-1.jpg"
          className="w-full h-full object-cover"
        >
          <source src="/assets/videos/hero-video-1.mp4" type="video/mp4" />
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
                  We are digital design
                </p>
              </div>

              <h1 className="font-[family-name:var(--font-display)] text-5xl sm:text-7xl md:text-[150px] lg:text-[180px] font-extrabold leading-[0.8] text-[#333] tracking-tight">
                creators
              </h1>

              <p className="mt-3 md:mt-5 max-w-md font-[family-name:var(--font-display)] text-sm md:text-lg font-light text-[#545454] leading-relaxed">
                From Concept to Creation &mdash; Beautiful design has the power to captivate audiences
              </p>

              <Link href="#team" className="inline-flex items-center gap-3 md:gap-4 mt-6 md:mt-10 group">
                <div className="flex -space-x-2 md:-space-x-3">
                  {ctaAvatars.map((img, i) => (
                    <div key={i} className="relative w-8 h-8 md:w-10 md:h-10 rounded-full ring-2 ring-white overflow-hidden" style={{ zIndex: 4 - i }}>
                      <Image src={`/assets/images/${img}`} alt="" fill className="object-cover" />
                    </div>
                  ))}
                </div>
                <span className="text-xs md:text-sm font-semibold text-[#333] group-hover:text-[#f55733] transition-colors">Meet Our Team</span>
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-full border border-[#cfcfcf] group-hover:border-[#f55733] group-hover:bg-[#f55733] flex items-center justify-center transition-all">
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#757575] group-hover:text-white transition-colors md:w-[14px] md:h-[14px]">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
