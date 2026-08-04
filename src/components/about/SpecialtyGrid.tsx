"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Specialty } from "@/lib/types";

// Icon paths per specialty type.
const ICONS: Record<string, React.ReactNode> = {
    print: (
        <path d="M17.5 12a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0zM4 4l5.5 5.5M20 20l-5.5-5.5" />
    ),
    code: (
        <path d="M10 6L6 12l4 6M14 6l4 6-4 6" />
    ),
    growth: (
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
    ),
    ai: (
        <path d="M12 3v18M3 12h18M3 3l18 18M21 3l-18 18" />
    ),
};

function SpecialtyCard({ s, i }: { s: Specialty; i: number }) {
    const [hovered, setHovered] = useState(false);
    const color = s.color || "#f55733";

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="bg-[#fcfcfc] rounded-2xl p-8 relative overflow-hidden transition-all duration-500"
            style={{
                border: `1px solid ${hovered ? color + "40" : "#eee"}`,
                boxShadow: hovered
                    ? `0 25px 50px -12px ${color}20`
                    : "0 1px 3px rgba(0,0,0,0.02)",
                transform: hovered ? "translateY(-4px)" : "translateY(0)",
            }}
        >
            <div
                className="absolute top-0 left-0 h-[4px] rounded-full"
                style={{
                    background: color,
                    width: hovered ? "100%" : "30%",
                    transition: "width 0.5s ease",
                }}
            />
            <div className="flex items-start gap-4 mb-4">
                <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                        backgroundColor: `${color}12`,
                        transform: hovered
                            ? "scale(1.1) rotate(6deg)"
                            : "scale(1) rotate(0deg)",
                        transition: "all 0.3s ease",
                    }}
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={color}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    >
                        {ICONS[s.iconName || "code"]}
                    </svg>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#333]">
                    {s.title}
                </h3>
            </div>
            <p className="font-[family-name:var(--font-display)] text-sm text-[#545454] leading-relaxed">
                {s.desc}
            </p>
        </motion.div>
    );
}

export default function SpecialtyGrid({
    specialties,
}: {
    specialties: Specialty[];
}) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {specialties.map((s, i) => (
                <SpecialtyCard key={s.title || i} s={s} i={i} />
            ))}
        </div>
    );
}
