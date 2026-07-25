"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollJackHero from "@/components/ScrollJackHero";
import { services, type Service } from "@/lib/services";
import HowWeWork from "@/sections/HowWeWork";

// ─── Service Detail Card ──────────────────────────────────────
function ServiceDetailCard({ s, i }: { s: Service; i: number }) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="relative bg-white rounded-[32px] p-8 md:p-10 overflow-hidden cursor-default transition-all duration-500 group"
            style={{
                border: `1px solid ${hovered ? s.color + "40" : "#eee"}`,
                boxShadow: hovered
                    ? `0 30px 60px -12px ${s.color}20`
                    : "0 1px 3px rgba(0,0,0,0.02)",
                transform: hovered ? "translateY(-6px)" : "translateY(0)",
            }}
        >
            {/* Accent bar */}
            <div
                className="absolute top-0 left-0 h-[5px] rounded-full"
                style={{
                    background: s.color,
                    width: hovered ? "100%" : "25%",
                    transition: "width 0.5s ease",
                }}
            />

            {/* Large background number */}
            <span
                className="absolute top-6 right-8 font-[family-name:var(--font-display)] text-[120px] md:text-[140px] font-black leading-none select-none pointer-events-none opacity-[0.03]"
                style={{ color: s.color }}
            >
                {s.id}
            </span>

            {/* Header */}
            <div className="flex items-start justify-between mb-6 relative">
                <div>
                    <p
                        className="font-[family-name:var(--font-display)] text-sm font-light text-[#757575] mb-1"
                    >
                        {s.subtitle}
                    </p>
                    <h3
                        className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold"
                        style={{ color: s.color }}
                    >
                        {s.title}
                    </h3>
                </div>

                {/* Icon */}
                <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500"
                    style={{
                        backgroundColor: hovered
                            ? s.color + "15"
                            : s.color + "08",
                        transform: hovered ? "scale(1.15) rotate(6deg)" : "scale(1) rotate(0deg)",
                    }}
                >
                    <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={s.color}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    >
                        {s.icon}
                    </svg>
                </div>
            </div>

            {/* Description */}
            <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#545454] leading-relaxed mb-6 max-w-lg">
                {s.desc}
            </p>

            {/* Skill tags */}
            <div className="flex flex-wrap gap-2.5">
                {s.skills.map((skill) => (
                    <span
                        key={skill}
                        className="px-4 py-2 text-xs font-semibold rounded-full transition-all duration-300"
                        style={{
                            backgroundColor: s.color + "10",
                            color: s.color,
                            transform: hovered ? "translateY(-1px)" : "translateY(0)",
                        }}
                    >
                        {skill}
                    </span>
                ))}
            </div>

            {/* Hover glow */}
            <div
                className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full pointer-events-none transition-opacity duration-500 blur-3xl"
                style={{
                    background: `radial-gradient(circle, ${s.color}20, transparent)`,
                    opacity: hovered ? 1 : 0,
                }}
            />
        </motion.div>
    );
}

// ─── Page ─────────────────────────────────────────────────────
export default function ServicesPage() {
    return (
        <div className="bg-[#fcfcfc]">
            {/* ===== Hero ===== */}
            <ScrollJackHero
                bgImage="/assets/images/6GwrKzXzNodjRpfhql82bLNul1E_c015.jpeg"
                tagline="Great work doesn't start with deliverables — it starts with shared purpose."
                heading="services"
                arcText="BRAND · DESIGN · BUILD · GROW ·"
            />

            {/* ===== What We Offer ===== */}
            <section className="py-20 md:py-28 bg-white">
                <div className="max-w-7xl mx-auto px-6 md:px-16">
                    <ScrollReveal>
                        <p className="section-label flex items-center gap-2 mb-3">
                            <span className="section-braces">{`{`}</span>What We Offer
                            <span className="section-braces">{`}`}</span>
                        </p>
                        <h2 className="section-heading mb-4">
                            Services Built Around Your Goals
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757575] leading-relaxed max-w-2xl mb-16">
                            From brand identity to full-scale digital marketing — every
                            service is designed to move your business forward with clarity and
                            impact.
                        </p>
                    </ScrollReveal>

                    {/* Service cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        {services.map((s, i) => (
                            <ServiceDetailCard key={s.id} s={s} i={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== How We Work ===== */}
            <HowWeWork />

            {/* ===== CTA ===== */}
            <section className="py-20 md:py-28 bg-white">
                <div className="max-w-4xl mx-auto px-6 md:px-16 text-center">
                    <ScrollReveal>
                        <p className="section-label flex items-center justify-center gap-2 mb-3">
                            <span className="section-braces">{`{`}</span>Let&apos;s Build
                            <span className="section-braces">{`}`}</span>
                        </p>
                        <h2 className="section-heading mb-6">
                            Ready to Bring Your Vision to Life?
                        </h2>
                        <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#757575] leading-relaxed max-w-xl mx-auto mb-10">
                            Every great project starts with a conversation. Tell us what
                            you&apos;re building — we&apos;ll show you how we can help.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-[#f55733] text-white rounded-full text-sm font-bold hover:bg-[#d94a2b] transition-all hover:shadow-lg hover:shadow-[#f55733]/20"
                        >
                            Start a Conversation
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                            >
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
}
