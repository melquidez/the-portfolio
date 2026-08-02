"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { getServiceIcon } from "@/lib/services";
import type { ServiceData } from "@/lib/types";

export default function ServiceDetailCard({ s, i }: { s: ServiceData; i: number }) {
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
        {String(i + 1).padStart(2, "0")}
      </span>

      {/* Header */}
      <div className="flex items-start justify-between mb-6 relative">
        <div>
          <p className="font-[family-name:var(--font-display)] text-sm font-light text-[#757575] mb-1">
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
            backgroundColor: hovered ? s.color + "15" : s.color + "08",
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
            {getServiceIcon(s.iconName)}
          </svg>
        </div>
      </div>

      {/* Description */}
      <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#545454] leading-relaxed mb-6 max-w-lg">
        {s.desc}
      </p>

      {/* Skill tags */}
      <div className="flex flex-wrap gap-2.5">
        {(s.skills || []).map((skill) => (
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
