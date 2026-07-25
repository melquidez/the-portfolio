"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollJackHero from "@/components/ScrollJackHero";

// ===== Animated counter =====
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

// ===== Stats =====
const stats = [
  { label: "Years Experience", target: 8 },
  { label: "Projects Done", target: 500 },
  { label: "Happy Clients", target: 150 },
  { label: "Satisfied Clients", target: 99, suffix: "%" },
];

// ===== Partner logos =====
const logoRow1 = [
  "UsU6TSwGi1GYzawTJkBdu5BNeqg.svg", "GPSxJ7zrNG4isyTYg1gr1HjRTA.svg",
  "nqpiPJ0ZgUpGPFfNDKzd0n8eOo.svg", "RsaJCL4Sj4fVM9spQ7bKyrgyngo.svg",
  "6QEz8kJbwqWFzbNDcgcMwaBk7Jk.svg", "3Y1x3Iz9CnzoCeLjfRflZMOiF0.svg",
  "mGAxAGDBjt0JHg8MI0F9P9FkW0g.svg", "DRmXHpCYBybKANjsypghwN6FGCY.svg",
];
const logoRow2 = [
  "duZwjP73YzY6931zuqasWWfWDZY.svg", "CwjfV6kgrUasvAU4TBPAKVEdqM.svg",
  "mrbkelb0EHMsZhT9eOgiSpeVIgo.svg", "pYqN0LamU3K96ZRpqwVFEuXCzqg.svg",
  "uTkuLOi3ZjuJHBQNS9i0C4T7A.svg", "8LtSXMmNjpVaruiiqMNkdJXfkg.svg",
  "kurrL4pv84sniLEt0JYjzeBZq58.svg", "CISV8ApwN2fGRlGTstlNHxJ5tw.svg",
];
const doubledRow1 = [...logoRow1, ...logoRow1];
const doubledRow2 = [...logoRow2, ...logoRow2];

// ===== Journey milestones =====
const milestones = [
  { date: "January 2019", title: "Inception of MELQUIDEZ Studio", desc: "Founded with a vision to revolutionize digital marketing through innovative strategies and cutting-edge technology." },
  { date: "July 2020", title: "Launch of Comprehensive Branding Services", desc: "Expanded our offerings to include holistic branding solutions, helping clients establish strong and memorable brand identities." },
  { date: "May 2021", title: "Introduction of Advanced Web Development", desc: "Enhanced our service portfolio with state-of-the-art web development capabilities, delivering dynamic and responsive websites." },
  { date: "February 2023", title: "Expansion into Digital Marketing", desc: "Broadened our expertise to encompass comprehensive digital marketing services, driving online growth and engagement for our clients." },
  { date: "November 2024", title: "Achievement of 500+ Successful Projects", desc: "Celebrated the completion of over 500 projects, reflecting our commitment to excellence and client satisfaction." },
];

// ===== Awards =====
const awards = [
  { name: "Awwwards", award: "Site of the Month", year: "2025", color: "#f55733", image: "37G2nkRQW6auGI2Hd79xjRiKWfc_84e3.svg" },
  { name: "CSS Design Awards", award: "Innovation Award", year: "2024", color: "#15bf5f", image: "CWCPDfg166Jzi3s28EmKJXDSRY8_36d2.svg" },
  { name: "Webby Awards", award: "Best User Experience", year: "2024", color: "#5b7cfa", image: "IjJbAwaA1ZLyEKeoY7Rt34gi8_10c7.svg" },
  { name: "Web Excellence Awards", award: "Digital Marketing", year: "2023", color: "#f5c433", image: "kx7i9t6VjfxyzohOBwWoVkPs_d503.svg" },
];

// ===== Team =====
const team = [
  { name: "Michael Rivera", role: "Brand Strategist", image: "GIMRdH8dZSD3uPWu3xwSWnyRJY.jpg", color: "#f55733" },
  { name: "Emily Carter", role: "Creative Director", image: "PQ0CdHcvW9qzllrrn2lyBWphgQ.jpg", color: "#15bf5f" },
  { name: "Sarah Johnson", role: "Web Designer", image: "TpZ2CrtmA37AVPZojolRnAczbQ8.jpg", color: "#5b7cfa" },
  { name: "Jason Lee", role: "Front-End Developer", image: "MlufJeWUmaLTDOPjyglgkEbHdQ.jpg", color: "#f5c433" },
  { name: "Anna Martinez", role: "Digital Marketing Specialist", image: "xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg", color: "#a855f7" },
  { name: "David Brown", role: "Project Manager", image: "8pko4g12TPx6mCqPn9HmJmu8CzA_eb53.jpg", color: "#333" },
];

// ===== Sub-component: Journey Step =====
function JourneyStep({ m, i }: { m: typeof milestones[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsInView(true); },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isEven = i % 2 === 0;

  return (
    <div ref={ref} className="relative flex flex-col md:flex-row items-start gap-6 md:gap-12 pb-16 last:pb-0">
      {/* Date */}
      <div className="w-full md:w-[160px] flex-shrink-0">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-[family-name:var(--font-display)] text-sm font-bold text-[#f55733] uppercase tracking-wider"
        >
          {m.date}
        </motion.span>
      </div>

      {/* Timeline dot + line */}
      <div className="hidden md:flex flex-col items-center flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.4, type: "spring" }}
          className="w-5 h-5 rounded-full border-[3px] border-[#f55733] bg-white z-10"
        />
      </div>

      {/* Content */}
      <div className="flex-1">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-[#333] mb-2">{m.title}</h3>
          <p className="font-[family-name:var(--font-display)] text-base font-light text-[#545454] leading-relaxed">{m.desc}</p>
        </motion.div>
      </div>
    </div>
  );
}

// ===== Page =====
export default function AboutPage() {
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
              <span className="section-braces">{`{`}</span>Who We Are<span className="section-braces">{`}`}</span>
            </p>
            <h2 className="section-heading mb-16">We are leading digital marketing agency</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: image */}
            <ScrollReveal direction="left">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl shadow-black/5">
                <Image src="/assets/images/xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg" alt="MELQUIDEZ Studio" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>
            </ScrollReveal>

            {/* Right: text */}
            <ScrollReveal direction="right">
              {/* Our story */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-[#f55733]" />
                <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] uppercase tracking-wider">Our story</span>
              </div>
              <p className="text-body mb-8">
                At MELQUIDEZ Studio, we specialize in crafting custom web solutions, including branding, web design, development, and marketing, tailored to meet your business needs.
              </p>

              {/* Mission */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-[#15bf5f]" />
                <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] uppercase tracking-wider">Our Mission</span>
              </div>
              <p className="text-body mb-8">
                Our mission is to lead in digital marketing by delivering innovative solutions in branding, web design, development, and marketing. We aim to create impactful designs that resonate with audiences and drive success for our clients.
              </p>

              {/* Values */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-[2px] bg-[#5b7cfa]" />
                <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] uppercase tracking-wider">Our Values</span>
              </div>
              <p className="text-body">
                We value creativity, innovation, and client satisfaction. Our approach is centered on understanding client visions, strategic planning, and delivering high-quality, impactful results.
              </p>
            </ScrollReveal>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 mb-12">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <span className="font-[family-name:var(--font-display)] text-3xl lg:text-4xl font-black text-[#f55733] counter-number">
                  <AnimatedCounter target={s.target} suffix={s.suffix || ""} />
                </span>
                <p className="text-[11px] text-[#757575] font-medium mt-1 uppercase tracking-[0.1em]">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Partner logos — marquee */}
          <div>
            <p className="text-xs text-[#999] font-medium mb-5 uppercase tracking-[0.15em]">We work with the world&apos;s top companies</p>
            <div className="overflow-hidden mb-3">
              <motion.div className="flex gap-10 items-center" animate={{ x: [0, -50 * doubledRow1.length] }} transition={{ duration: 30, ease: "linear", repeat: Infinity }}>
                {doubledRow1.map((logo, i) => (
                  <div key={`r1-${logo}-${i}`} className="h-7 flex items-center flex-shrink-0 opacity-40 hover:opacity-70 transition-opacity">
                    <Image src={`/assets/images/${logo}`} alt="" width={70} height={28} className="h-5 w-auto object-contain" />
                  </div>
                ))}
              </motion.div>
            </div>
            <div className="overflow-hidden">
              <motion.div className="flex gap-10 items-center" animate={{ x: [-50 * doubledRow2.length, 0] }} transition={{ duration: 35, ease: "linear", repeat: Infinity }}>
                {doubledRow2.map((logo, i) => (
                  <div key={`r2-${logo}-${i}`} className="h-7 flex items-center flex-shrink-0 opacity-40 hover:opacity-70 transition-opacity">
                    <Image src={`/assets/images/${logo}`} alt="" width={70} height={28} className="h-5 w-auto object-contain" />
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== OUR JOURNEY ===== */}
      <section className="py-20 md:py-28 bg-[#fcfcfc]">
        <div className="max-w-5xl mx-auto px-6 md:px-16">
          <ScrollReveal>
            <p className="section-label flex items-center gap-2 mb-3">
              <span className="section-braces">{`{`}</span>Our Journey<span className="section-braces">{`}`}</span>
            </p>
            <h2 className="section-heading mb-16">Milestones in Our Growth</h2>
          </ScrollReveal>

          {/* Timeline line */}
          <div className="relative">
            <div className="hidden md:block absolute left-[160px] top-0 bottom-0 w-px bg-[#e5e5e5]" />

            {milestones.map((m, i) => (
              <JourneyStep key={m.date} m={m} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== MEET OUR TEAM ===== */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <ScrollReveal>
            <p className="section-label flex items-center gap-2 mb-3">
              <span className="section-braces">{`{`}</span>Meet Our Team<span className="section-braces">{`}`}</span>
            </p>
            <h2 className="section-heading mb-16">Creative Professionals at Your Service</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-10">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group text-center"
              >
                <div className="relative w-36 h-36 mx-auto mb-5">
                  <div className="w-full h-full rounded-full overflow-hidden ring-2 ring-[#f2f2f2] group-hover:ring-[#f55733]/30 transition-all duration-500">
                    <Image src={`/assets/images/${member.image}`} alt={member.name} fill className="object-cover transition-all duration-500 group-hover:scale-110" />
                  </div>
                  <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:opacity-100 opacity-0 transition-all duration-500 scale-105 group-hover:scale-100"
                    style={{ borderColor: `${member.color}30` }}
                  />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#333] mb-1 group-hover:text-[#f55733] transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="font-[family-name:var(--font-display)] text-sm font-light text-[#757575]">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== OUR RECOGNITIONS ===== */}
      <section className="py-20 md:py-28 bg-[#fcfcfc]">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <ScrollReveal>
            <p className="section-label flex items-center gap-2 mb-3">
              <span className="section-braces">{`{`}</span>Our Recognitions<span className="section-braces">{`}`}</span>
            </p>
            <h2 className="section-heading mb-16">Honors and Awards</h2>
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
                  <Image src={`/assets/images/${award.image}`} alt={award.name} width={56} height={56} className="object-contain" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#333] mb-1">{award.name}</h3>
                <p className="text-sm text-[#757575] mb-1">{award.award}</p>
                <span className="text-xs font-bold" style={{ color: award.color }}>{award.year}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
