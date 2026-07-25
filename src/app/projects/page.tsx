"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollJackHero from "@/components/ScrollJackHero";

const featuredProjects = [
    {
        category: "Marketing",
        title: "VeloCity",
        slug: "velocity",
        color: "#f55733",
        image: "8pko4g12TPx6mCqPn9HmJmu8CzA_eb53.jpg",
        description: "Product launch strategy and campaign for an urban e-bike startup.",
    },
    {
        category: "Web design",
        title: "The Perfect Frame",
        slug: "the-perfect-frame",
        color: "#15bf5f",
        image: "w08JBQPFYIq2vr4OfcD9W6vxEug_cb89.jpeg",
        description: "A sleek, responsive website for a mobile app development company.",
    },
    {
        category: "Marketing",
        title: "Spreading the Word",
        slug: "spreading-the-word",
        color: "#f5c433",
        image: "2nWXrWvPxxMHSpsOkNYf8KjzP7Q_6091.jpeg",
        description: "Comprehensive digital platform for a modern shopping mall.",
    },
    {
        category: "Branding",
        title: "Fresh Beginnings",
        slug: "fresh-beginnings",
        color: "#333",
        image: "z3w3mzmmWHurhiPeiQFkXc5XPgU_acaf.jpeg",
        description: "Contemporary brand identity for a forward-thinking art gallery.",
    },
];

const moreProjects = [
    {
        year: "2025",
        category: "Web design",
        title: "VistaHaven",
        slug: "vistahaven",
        image: "RzBOpbFyAywEXNkFbMTKVhq44_5998.jpg",
    },
    {
        year: "2025",
        category: "Development",
        title: "Kindred Space",
        slug: "kindred-space",
        image: "NbFTTP3LTcQw2s8139xTJnscc_190a.jpeg",
    },
    {
        year: "2025",
        category: "Branding",
        title: "Glow Theory",
        slug: "glow-theory",
        image: "PF25XS5yYHguqGbVYQvOMwsfKj8_93f6.jpg",
    },
    {
        year: "2025",
        category: "Development",
        title: "Built to Last",
        slug: "built-to-last",
        image: "ulKDNEgiDhhUyFNYTa4R0eyWjdE_4879.jpeg",
    },
];

export default function ProjectsPage() {
    return (
        <>
            {/* ===== Hero — ScrollJack doors ===== */}
            <ScrollJackHero
                bgImage="/assets/images/8pko4g12TPx6mCqPn9HmJmu8CzA_eb53.jpg"
                heading="projects"
                tagline="Innovation begins with curiosity — and we never stop asking better questions."
            />

            {/* ===== Featured Projects ===== */}
            <section className="py-20 md:py-28 bg-[#fcfcfc] relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 md:px-16">
                    <ScrollReveal>
                        <p className="section-label flex items-center gap-2 mb-3">
                            <span className="section-braces">{`{`}</span>
                            Featured Projects
                            <span className="section-braces">{`}`}</span>
                        </p>
                    </ScrollReveal>

                    <ScrollReveal delay={0.1}>
                        <div className="mb-14">
                            <h2 className="section-heading">
                                Showcasing Our Most Impactful Work
                            </h2>
                        </div>
                    </ScrollReveal>

                    {/* Featured cards grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        {featuredProjects.map((project, i) => (
                            <motion.div
                                key={project.slug}
                                initial={{ opacity: 0, y: 60 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-60px" }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                            >
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="group block relative overflow-hidden rounded-[40px] bg-white border border-[#eee] transition-all duration-500 hover:shadow-2xl hover:shadow-black/5"
                                >
                                    {/* Image */}
                                    <div className="relative w-full aspect-[16/11] overflow-hidden bg-[#f5f5f5]">
                                        <Image
                                            src={`/assets/images/${project.image}`}
                                            alt={project.title}
                                            fill
                                            className="object-cover transition-all duration-700 group-hover:scale-105"
                                        />
                                        <div
                                            className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-500"
                                            style={{ background: `linear-gradient(135deg, ${project.color} 0%, transparent 60%)` }}
                                        />

                                        {/* Hover arrow */}
                                        <div className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                                            <svg
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                style={{ color: project.color }}
                                            >
                                                <path d="M7 17L17 7M7 7h10v10" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6 md:p-7">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span
                                                className="w-2 h-2 rounded-full flex-shrink-0"
                                                style={{ background: project.color }}
                                            />
                                            <p
                                                className="text-[11px] font-bold uppercase tracking-[0.2em]"
                                                style={{ color: project.color }}
                                            >
                                                {project.category}
                                            </p>
                                        </div>
                                        <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-[28px] font-bold text-[#333] group-hover:text-[#f55733] transition-colors duration-300">
                                            {project.title}
                                        </h3>
                                        <p className="mt-2 text-sm text-[#757575] leading-relaxed line-clamp-2">
                                            {project.description}
                                        </p>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== More Projects ===== */}
            <section className="py-20 md:py-28 bg-[#f5f5f5] relative">
                <div className="max-w-7xl mx-auto px-6 md:px-16">
                    <ScrollReveal>
                        <div className="mb-12">
                            <h2 className="section-heading text-2xl md:text-3xl">More Projects</h2>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        {moreProjects.map((project, i) => (
                            <motion.div
                                key={project.slug}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.4, delay: i * 0.08 }}
                            >
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="group flex items-center gap-5 p-5 rounded-2xl bg-white border border-[#eee] transition-all duration-400 hover:shadow-lg hover:shadow-black/[0.03] hover:border-[#ddd]"
                                >
                                    {/* Thumbnail */}
                                    <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-[#f5f5f5] flex-shrink-0">
                                        <Image
                                            src={`/assets/images/${project.image}`}
                                            alt={project.title}
                                            fill
                                            className="object-cover transition-all duration-500 group-hover:scale-110"
                                        />
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#999] mb-1">
                                            {project.year} <span className="text-[#bbb]">/</span> {project.category}
                                        </p>
                                        <h4 className="font-[family-name:var(--font-display)] text-lg md:text-xl font-bold text-[#333] group-hover:text-[#f55733] transition-colors duration-300 truncate">
                                            {project.title}
                                        </h4>
                                    </div>

                                    {/* Arrow */}
                                    <div className="w-9 h-9 rounded-full border border-[#ddd] flex items-center justify-center flex-shrink-0 group-hover:border-[#f55733] group-hover:bg-[#f55733] transition-all duration-300">
                                        <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="#999"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            className="group-hover:stroke-white transition-colors duration-300"
                                        >
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>


                </div>
            </section>
        </>
    );
}
