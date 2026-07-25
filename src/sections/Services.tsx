"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { services, type Service } from "@/lib/services";

function ServiceCard({ s, i }: { s: Service; i: number }) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="bg-white rounded-2xl p-6 md:p-8 overflow-hidden cursor-default relative transition-all duration-500"
            style={{
                border: `1px solid ${hovered ? s.color + '40' : '#eee'}`,
                boxShadow: hovered ? `0 25px 50px -12px ${s.color}20` : '0 1px 3px rgba(0,0,0,0.02)',
                transform: hovered ? "translateY(-4px)" : "translateY(0)",
            }}
        >
            {/* Accent bar */}
            <div
                className="absolute top-0 left-0 h-[4px] rounded-full"
                style={{
                    background: s.color,
                    width: hovered ? "100%" : "30%",
                    transition: "width 0.5s ease",
                }}
            />

            {/* Number + icon */}
            <div className="flex items-start justify-between mb-5">
                <span className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-black leading-none select-none" style={{ color: `${s.color}18` }}>
                    {s.id}
                </span>
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    style={{
                        backgroundColor: `${s.color}10`,
                        transform: hovered ? "scale(1.1) rotate(6deg)" : "scale(1) rotate(0deg)",
                    }}
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={s.color} strokeWidth="1.5" strokeLinecap="round">
                        {s.icon}
                    </svg>
                </div>
            </div>

            <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-bold text-[#333] mb-1">{s.title}</h3>
            <p className="font-[family-name:var(--font-display)] text-sm font-light text-[#757575] mb-4">{s.subtitle}</p>
            <p className="font-[family-name:var(--font-display)] text-sm text-[#545454] leading-relaxed mb-5">{s.desc}</p>

            <div className="flex flex-wrap gap-2">
                {s.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 text-[11px] font-semibold rounded-full" style={{ backgroundColor: `${s.color}12`, color: s.color }}>
                        {skill}
                    </span>
                ))}
            </div>
        </motion.div>
    );
}

export default function Services() {
    return (
        <section id="services" className="relative bg-[#fcfcfc] py-28 md:py-36">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] opacity-[0.04] rounded-full" style={{ background: 'radial-gradient(circle, #f55733, transparent)' }} />
                <div className="absolute -bottom-40 -right-40 w-[400px] h-[400px] opacity-[0.03] rounded-full" style={{ background: 'radial-gradient(circle, #5b7cfa, transparent)' }} />
            </div>

            <div className="relative max-w-7xl mx-auto px-6 md:px-16">
                <div className="mb-16 md:mb-20">
                    <div className="flex items-center gap-2 mb-3">
                        <span className="font-[family-name:var(--font-display)] text-xs font-extrabold text-[#cfcfcf]">{`{`}</span>
                        <span className="font-[family-name:var(--font-display)] text-xs font-extrabold tracking-[0.1em] uppercase" style={{ color: '#f55733' }}>Our Services</span>
                        <span className="font-[family-name:var(--font-display)] text-xs font-extrabold text-[#cfcfcf]">{`}`}</span>
                    </div>
                    <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-5xl lg:text-6xl font-light text-[#333] leading-[1.1] max-w-3xl">Explore what we can do for you</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                    {services.map((s, i) => (
                        <ServiceCard key={s.id} s={s} i={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
