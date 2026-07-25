"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true;
      const duration = 2000;
      const steps = 40;
      const increment = target / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
    }
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { label: "Years Experience", target: 8, suffix: "" },
  { label: "Projects Done", target: 200, suffix: "" },
  { label: "Happy Clients", target: 150, suffix: "" },
  { label: "Satisfied Clients", target: 99, suffix: "%" },
];

// Logos split into two rows for the double marquee
const companyLogosRow1 = [
  "UsU6TSwGi1GYzawTJkBdu5BNeqg.svg",
  "GPSxJ7zrNG4isyTYg1gr1HjRTA.svg",
  "nqpiPJ0ZgUpGPFfNDKzd0n8eOo.svg",
  "RsaJCL4Sj4fVM9spQ7bKyrgyngo.svg",
  "6QEz8kJbwqWFzbNDcgcMwaBk7Jk.svg",
  "3Y1x3Iz9CnzoCeLjfRflZMOiF0.svg",
  "mGAxAGDBjt0JHg8MI0F9P9FkW0g.svg",
  "DRmXHpCYBybKANjsypghwN6FGCY.svg",
];

const companyLogosRow2 = [
  "duZwjP73YzY6931zuqasWWfWDZY.svg",
  "CwjfV6kgrUasvAU4TBPAKVEdqM.svg",
  "mrbkelb0EHMsZhT9eOgiSpeVIgo.svg",
  "pYqN0LamU3K96ZRpqwVFEuXCzqg.svg",
  "uTkuLOi3ZjuJHBQNS9i0C4T7A.svg",
  "8LtSXMmNjpVaruiiqMNkdJXfkg.svg",
  "kurrL4pv84sniLEt0JYjzeBZq58.svg",
  "CISV8ApwN2fGRlGTstlNHxJ5tw.svg",
];

// Double the arrays so the marquee never has empty space
const doubledRow1 = [...companyLogosRow1, ...companyLogosRow1];
const doubledRow2 = [...companyLogosRow2, ...companyLogosRow2];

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
      <motion.div
        className="hidden lg:block absolute left-0 top-[15%] z-10"
        style={{
          borderTopRightRadius: 40,
          backgroundColor: "#fcfcfc",
        }}
      >
        <div className="flex items-center gap-3 px-4 py-3 border border-[#424242] rounded-full ml-[-1px]">
          <div className="w-8 h-8 rounded-full bg-[#f55733] flex items-center justify-center flex-shrink-0">
            <Image
              src="/assets/images/nndxp7GpWoddHJ8n6U24blncI.svg"
              alt=""
              width={16}
              height={16}
            />
          </div>
          <div className="relative">
            <svg viewBox="0 0 150 16" className="h-4 w-[150px]">
              <path d="M 10 8 L 140 8" fill="none" id="sticky-arc" />
              <text className="fill-[#545454] text-[7px] font-[family-name:var(--font-display)] tracking-[0.3em]">
                <textPath href="#sticky-arc" startOffset="5%">
                  CREATE · IDEA · INSIGHT · SOLUTION ·
                </textPath>
              </text>
            </svg>
          </div>
        </div>
      </motion.div>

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
            We are leading digital marketing agency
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
            {/* Circular arc text */}
            <div className="mb-8">
              <div className="relative w-[90px] h-[90px]">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path d="M 50 15 A 35 35 0 1 1 49.99 15" fill="none" id="arc-about" />
                  <text className="text-[7px]">
                    <textPath href="#arc-about" startOffset="0" className="fill-[#545454] font-[family-name:var(--font-display)] tracking-[0.3em]">
                      CREATE · IDEA · INSIGHT · SOLUTION ·
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>

            {/* Our story */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-[2px] bg-[#f55733]" />
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] uppercase tracking-wider">
                Our story
              </span>
            </div>

            <p className="text-body mb-10">
              At MELQUIDEZ Studio, we specialize in crafting custom web solutions,
              including branding, web design, development, and marketing, tailored to
              meet your business needs.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="inline-flex items-baseline gap-0.5">
                    <span className="font-[family-name:var(--font-display)] text-3xl lg:text-4xl font-black text-[#f55733] counter-number">
                      <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                    </span>
                  </div>
                  <p className="text-[11px] text-[#757575] font-medium mt-1 uppercase tracking-[0.1em]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Company logos — double-row scrolling marquee */}
            <div>
              <p className="text-xs text-[#999] font-medium mb-5 uppercase tracking-[0.15em]">
                We work with the world&apos;s top companies
              </p>
              {/* Row 1 — scrolls left */}
              <div className="overflow-hidden mb-3">
                <motion.div
                  className="flex gap-10 items-center"
                  animate={{ x: [0, -50 * doubledRow1.length] }}
                  transition={{
                    duration: 30,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                >
                  {doubledRow1.map((logo, i) => (
                    <div key={`r1-${logo}-${i}`} className="h-7 flex items-center flex-shrink-0 opacity-40 hover:opacity-70 transition-opacity">
                      <Image
                        src={`/assets/images/${logo}`}
                        alt="Company logo"
                        width={70}
                        height={28}
                        className="h-5 w-auto object-contain"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
              {/* Row 2 — scrolls right */}
              <div className="overflow-hidden">
                <motion.div
                  className="flex gap-10 items-center"
                  animate={{ x: [-50 * doubledRow2.length, 0] }}
                  transition={{
                    duration: 35,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                >
                  {doubledRow2.map((logo, i) => (
                    <div key={`r2-${logo}-${i}`} className="h-7 flex items-center flex-shrink-0 opacity-40 hover:opacity-70 transition-opacity">
                      <Image
                        src={`/assets/images/${logo}`}
                        alt="Company logo"
                        width={70}
                        height={28}
                        className="h-5 w-auto object-contain"
                      />
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
