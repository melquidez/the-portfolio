"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

// Project data store
const projectData: Record<string, {
    category: string;
    title: string;
    subtitle: string;
    color: string;
    heroImage: string;
    client: string;
    industry: string;
    duration: string;
    description: string;
    objective: string;
    challenge: string;
    result: string;
    resultStat: string;
}> = {
    velocity: {
        category: "Marketing",
        title: "VeloCity",
        subtitle: "Product launch strategy and campaign for an urban e-bike startup.",
        color: "#f55733",
        heroImage: "8pko4g12TPx6mCqPn9HmJmu8CzA_eb53.jpg",
        client: "VeloCity",
        industry: "Urban Mobility / Tech",
        duration: "4 weeks",
        objective: "To develop a full-funnel digital marketing campaign including landing pages, launch video, email automation, and paid ad creative.",
        challenge: "The team had limited visual assets and only 6 weeks until product launch. We needed to move quickly while still telling a story that connected tech, design, and lifestyle.",
        result: "The launch campaign led to 1,200+ waitlist signups within the first 10 days. VeloCity exceeded their pre-order goal by 35% and gained coverage in two major mobility tech blogs.",
        description: "VeloCity is a fast-growing startup building lightweight electric bikes for city commuters. With their new model ready for market, they partnered with us to create a compelling launch strategy and marketing campaign.",
        resultStat: "1,200+ waitlist signups in 10 days",
    },
    "the-perfect-frame": {
        category: "Web design",
        title: "The Perfect Frame",
        subtitle: "A sleek, responsive website for a mobile app development company.",
        color: "#15bf5f",
        heroImage: "w08JBQPFYIq2vr4OfcD9W6vxEug_cb89.jpeg",
        client: "AppFlow, a mobile app development company",
        industry: "Mobile",
        duration: "5 weeks",
        objective: "To create a refined brand system and e-commerce platform that communicates quality, design sensibility, and trust — helping The Perfect Frame attract a growing base of design-conscious customers both online and in-store.",
        challenge: "The brand had strong offline roots but lacked a cohesive digital presence. Its visuals didn't reflect the premium quality of the products, and the website experience failed to engage or convert users.",
        result: "The new identity system brought clarity and polish to the brand. With a sleek, modern layout and a seamless user experience, the redesigned e-commerce site led to a 41% increase in online sales within 60 days.",
        description: "The Perfect Frame is a boutique eyewear brand specializing in handcrafted, design-forward glasses. They needed a visual identity and online experience that would reflect modern, minimalist ethos.",
        resultStat: "41% increase in online sales within 60 days",
    },
    "spreading-the-word": {
        category: "Marketing",
        title: "Spreading the Word",
        subtitle: "Comprehensive digital platform for a modern shopping mall.",
        color: "#f5c433",
        heroImage: "2nWXrWvPxxMHSpsOkNYf8KjzP7Q_6091.jpeg",
        client: "UrbanSquare, a modern shopping mall",
        industry: "Shopping Mall",
        duration: "3 weeks",
        objective: "To redesign the organization's visual identity and website to better reflect its mission, tell powerful stories, and make it easier for supporters to engage, donate, and get involved.",
        challenge: "The previous brand visuals felt dated and inconsistent, making it hard to connect with modern audiences. Their website had unclear navigation, scattered messaging, and no clear donation funnel.",
        result: "The rebrand brought renewed energy to the nonprofit's mission. Website traffic increased by 48% in the first three months, and monthly donations grew by 22%. The new identity also helped secure two new institutional partners.",
        description: "Spreading the Word is a mission-driven nonprofit dedicated to improving literacy access for underserved communities. With a growing reach and new funding opportunities, they needed a clearer digital presence.",
        resultStat: "48% web traffic increase, 22% donation growth",
    },
    "fresh-beginnings": {
        category: "Branding",
        title: "Fresh Beginnings",
        subtitle: "Contemporary brand identity for a forward-thinking art gallery.",
        color: "#333",
        heroImage: "z3w3mzmmWHurhiPeiQFkXc5XPgU_acaf.jpeg",
        client: "Canvas Collective, an emerging art gallery",
        industry: "Art & Culture",
        duration: "6 weeks",
        objective: "To reimagine the Fresh Beginnings brand from the ground up — including strategy, visual identity, packaging, and website — creating a cohesive experience that connects with conscious consumers.",
        challenge: "Their original branding lacked focus and failed to express the emotional and ethical values behind the product. The team needed to bridge the gap between healthy and approachable, while building a scalable visual system.",
        result: "Post-launch, the rebrand received glowing feedback from customers and retail buyers alike. Web traffic more than doubled in the first 30 days, and the packaging redesign led to a 27% increase in wholesale inquiries.",
        description: "Fresh Beginnings is a plant-based snack brand rooted in simplicity, wellness, and sustainability. As they prepared for a national launch, they needed a brand presence that would reflect their values.",
        resultStat: "2x web traffic, 27% wholesale inquiry increase",
    },
    vistahaven: {
        category: "Web design",
        title: "VistaHaven",
        subtitle: "A modern, responsive template for showcasing premium real estate listings.",
        color: "#15bf5f",
        heroImage: "RzBOpbFyAywEXNkFbMTKVhq44_5998.jpg",
        client: "VistaHaven",
        industry: "Real Estate",
        duration: "2 weeks",
        objective: "To create a high-end yet easy-to-edit website template that helps real estate professionals present listings effectively, drive inquiries, and reinforce trust through modern visual design.",
        challenge: "Many existing real estate templates are cluttered or outdated, lacking mobile optimization and visual appeal. VistaHaven needed to stand out with refined typography and smooth layout structure.",
        result: "VistaHaven became a top-performing template for real estate creatives. Its modular system allows users to remix and adapt layouts with ease, while the design system ensures consistent styling across property types.",
        description: "VistaHaven is a clean and conversion-focused real estate web template designed for agents, agencies, and developers looking to showcase properties online.",
        resultStat: "Top-performing real estate template",
    },
    "kindred-space": {
        category: "Development",
        title: "Kindred Space",
        subtitle: "Custom CMS-powered website for a boutique coworking space brand.",
        color: "#f55733",
        heroImage: "NbFTTP3LTcQw2s8139xTJnscc_190a.jpeg",
        client: "Kindred",
        industry: "Coworking / Real Estate",
        duration: "6 weeks",
        objective: "To build a responsive, CMS-powered website with booking integration, location pages, and community blog capabilities.",
        challenge: "Kindred wanted a highly visual layout to show off their interiors, but also needed smooth backend management for content and events — all without a large tech team.",
        result: "The site launch aligned with the opening of their second location, helping drive 85% of early memberships online. The team now manages updates independently through the CMS, saving hours per week.",
        description: "Kindred is a boutique coworking space designed for creatives, freelancers, and small teams. With new locations opening across the city, they needed a modern site to showcase spaces and manage bookings.",
        resultStat: "85% of memberships driven online",
    },
    "glow-theory": {
        category: "Branding",
        title: "Glow Theory",
        subtitle: "Brand identity for a wellness brand focused on skincare and inner glow.",
        color: "#f5c433",
        heroImage: "PF25XS5yYHguqGbVYQvOMwsfKj8_93f6.jpg",
        client: "Glow Theory",
        industry: "Beauty & Wellness",
        duration: "5 weeks",
        objective: "To build a complete brand identity — including logo, typography, packaging, and tone of voice — that communicates clarity, calm, and credibility across all channels.",
        challenge: "With a saturated beauty market, the challenge was to create a distinctive visual system that didn't rely on typical clean beauty clichés, while still evoking trust and purity.",
        result: "The new identity positioned Glow Theory as a standout in the emerging wellness category. Product pre-orders exceeded expectations by 45%, and the brand received organic press coverage from two leading lifestyle magazines.",
        description: "Glow Theory is a modern skincare and wellness brand blending science-backed formulas with a minimalist lifestyle. They needed a cohesive visual identity that resonated with a design-savvy audience.",
        resultStat: "45% above-target pre-orders",
    },
    "built-to-last": {
        category: "Development",
        title: "Built to Last",
        subtitle: "Robust scalable platform for a CRM company's user experience.",
        color: "#15bf5f",
        heroImage: "ulKDNEgiDhhUyFNYTa4R0eyWjdE_4879.jpeg",
        client: "FlowSync, a CRM software company",
        industry: "CRM / Enterprise",
        duration: "6 weeks",
        objective: "To elevate the brand's visual language and online store by modernizing its identity system, strengthening storytelling, and creating an intuitive shopping experience that highlights quality and heritage.",
        challenge: "The brand's previous identity lacked cohesion across digital and physical touchpoints. Their website felt outdated and didn't convey the story or value of their products.",
        result: "The refreshed identity and custom-built website helped reintroduce the brand to a new generation of consumers. Online sales increased by 35% within two months, and several stockists reached out for wholesale partnerships.",
        description: "Built to Last is a heritage-inspired apparel brand that celebrates craftsmanship, durability, and timeless style. They needed a refreshed identity and e-commerce experience.",
        resultStat: "35% online sales increase in 2 months",
    },
};

// Navigation for "Latest Projects" section
const latestProjects = [
    { slug: "spreading-the-word", category: "Marketing", title: "Spreading the Word", image: "2nWXrWvPxxMHSpsOkNYf8KjzP7Q_6091.jpeg", color: "#f5c433" },
    { slug: "built-to-last", category: "Development", title: "Built to Last", image: "ulKDNEgiDhhUyFNYTa4R0eyWjdE_4879.jpeg", color: "#15bf5f" },
    { slug: "the-perfect-frame", category: "Web design", title: "The Perfect Frame", image: "w08JBQPFYIq2vr4OfcD9W6vxEug_cb89.jpeg", color: "#15bf5f" },
];

export default function ProjectDetailPage() {
    const params = useParams();
    const slug = params.slug as string;
    const project = projectData[slug];

    if (!project) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center px-6">
                <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold text-[#333] mb-4">
                    Project Not Found
                </h1>
                <p className="text-[#757575] max-w-md text-center mb-8">
                    The project you&apos;re looking for doesn&apos;t exist.
                </p>
                <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 text-[#f55733] hover:underline text-sm font-semibold"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                    Back to Projects
                </Link>
            </div>
        );
    }

    return (
        <>
            {/* ===== Hero ===== */}
            <section className="relative min-h-[70vh] flex flex-col justify-end pt-32 pb-12 md:pb-20 overflow-hidden">
                {/* Background image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src={`/assets/images/${project.heroImage}`}
                        alt={project.title}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="flex items-center gap-2 mb-3">
                            <span
                                className="w-2.5 h-2.5 rounded-full"
                                style={{ background: project.color }}
                            />
                            <p
                                className="text-xs font-bold uppercase tracking-[0.2em]"
                                style={{ color: project.color }}
                            >
                                {project.category}
                            </p>
                        </div>
                        <h1 className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-white mb-4">
                            {project.title}
                        </h1>
                        <p className="text-white/70 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
                            {project.subtitle}
                        </p>
                    </motion.div>

                    {/* Meta bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-8 flex flex-wrap gap-6 md:gap-10 text-sm"
                    >
                        {[
                            { label: "Year", value: "2025" },
                            { label: "Client", value: project.client },
                            { label: "Industry", value: project.industry },
                            { label: "Duration", value: project.duration },
                        ].map((item) => (
                            <div key={item.label}>
                                <p className="text-white/40 text-xs uppercase tracking-[0.15em] mb-1">{item.label}</p>
                                <p className="text-white/80 font-medium">{item.value}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ===== Content ===== */}
            <section className="py-20 md:py-28 bg-[#fcfcfc]">
                <div className="max-w-4xl mx-auto px-6 md:px-16">
                    {/* Description */}
                    <ScrollReveal>
                        <div className="mb-16">
                            <p className="text-body text-lg leading-relaxed">
                                {project.description}
                            </p>
                        </div>
                    </ScrollReveal>

                    {/* Divider */}
                    <div className="w-full h-px bg-[#eee] mb-16" />

                    {/* Sections */}
                    {[
                        { title: "Objective", content: project.objective, icon: "🎯" },
                        { title: "Challenge", content: project.challenge, icon: "⚡" },
                        { title: "Result", content: project.result, icon: "✨" },
                    ].map((section, i) => (
                        <ScrollReveal key={section.title} delay={i * 0.1}>
                            <div className="mb-16 last:mb-0">
                                <div className="flex items-start gap-4">
                                    <span className="text-2xl mt-0.5">{section.icon}</span>
                                    <div>
                                        <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#333] mb-3">
                                            {section.title}
                                        </h2>
                                        <p className="text-body text-base leading-relaxed">
                                            {section.content}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}

                    {/* Result stat highlight */}
                    <ScrollReveal delay={0.3}>
                        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-[#f55733]/5 to-[#333]/5 border border-[#eee] text-center">
                            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#999] mb-2">Key Result</p>
                            <p className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold text-[#333]">
                                {project.resultStat}
                            </p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>



            {/* ===== Latest Projects ===== */}
            <section className="py-20 md:py-28 bg-[#f5f5f5]">
                <div className="max-w-7xl mx-auto px-6 md:px-16">
                    <ScrollReveal>
                        <div className="mb-12">
                            <h2 className="section-heading text-2xl md:text-3xl">Latest Projects</h2>
                        </div>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {latestProjects.map((p, i) => (
                            <motion.div
                                key={p.slug}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                            >
                                <Link
                                    href={`/projects/${p.slug}`}
                                    className="group block overflow-hidden rounded-2xl bg-white border border-[#eee] transition-all duration-500 hover:shadow-xl hover:shadow-black/5"
                                >
                                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#f5f5f5]">
                                        <Image
                                            src={`/assets/images/${p.image}`}
                                            alt={p.title}
                                            fill
                                            className="object-cover transition-all duration-700 group-hover:scale-105"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-1" style={{ color: p.color }}>
                                            {p.category}
                                        </p>
                                        <h4 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#333] group-hover:text-[#f55733] transition-colors duration-300">
                                            {p.title}
                                        </h4>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>

                    {/* Back button */}
                    <div className="mt-12 text-center">
                        <Link
                            href="/projects"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#757575] hover:text-[#f55733] transition-colors duration-300"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                            Back to All Projects
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
