"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const services = [
  {
    id: "01", title: "Branding", subtitle: "Brain Storm", color: "#f55733",
    desc: "Strategic brand identity that tells your story. Logos, visuals, voice — the whole package.",
    skills: ["Logo Design", "Brand Strategy", "Visual Identity", "Guidelines"],
    icon: <path d="M17.5 12a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0zM4 4l5.5 5.5M20 20l-5.5-5.5" />,
  },
  {
    id: "02", title: "Web Design", subtitle: "UI / UX", color: "#15bf5f",
    desc: "Beautiful, intuitive interfaces crafted for humans. Every pixel has a purpose.",
    skills: ["UX Research", "Wireframing", "Prototyping", "Visual Design"],
    icon: <path d="M12 3v18M3 12h18M3 3l18 18M21 3l-18 18" />,
  },
  {
    id: "03", title: "Development", subtitle: "Coding", color: "#5b7cfa",
    desc: "Clean, performant code that brings designs to life. React, Next.js, and beyond.",
    skills: ["Frontend", "Backend", "Responsive", "Performance"],
    icon: <path d="M10 6L6 12l4 6M14 6l4 6-4 6" />,
  },
  {
    id: "04", title: "Marketing", subtitle: "Integrations", color: "#f5c433",
    desc: "Data-driven campaigns that connect. SEO, social, email — full funnel strategy.",
    skills: ["SEO", "Social Media", "Email Campaigns", "Analytics"],
    icon: <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />,
  },
];

function ServiceCard({ s, i }: { s: typeof services[number]; i: number }) {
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
            <span className="font-[family-name:var(--font-display)] text-xs font-extrabold tracking-[0.1em] uppercase" style={{color: '#f55733'}}>Our Services</span>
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
