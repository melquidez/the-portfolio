import type { ReactNode } from "react";

export interface Service {
    id: string;
    title: string;
    subtitle: string;
    color: string;
    desc: string;
    skills: string[];
    icon: ReactNode;
}

export const services: Service[] = [
    {
        id: "01",
        title: "Branding",
        subtitle: "Brain Storm",
        color: "#f55733",
        desc: "Strategic brand identity that tells your story. Logos, visuals, voice — the whole package.",
        skills: ["Logo Design", "Brand Strategy", "Visual Identity", "Guidelines"],
        icon: (
            <path d="M17.5 12a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0zM4 4l5.5 5.5M20 20l-5.5-5.5" />
        ),
    },
    {
        id: "02",
        title: "Web Design",
        subtitle: "UI / UX",
        color: "#15bf5f",
        desc: "Beautiful, intuitive interfaces crafted for humans. Every pixel has a purpose.",
        skills: ["UX Research", "Wireframing", "Prototyping", "Visual Design"],
        icon: (
            <path d="M12 3v18M3 12h18M3 3l18 18M21 3l-18 18" />
        ),
    },
    {
        id: "03",
        title: "Development",
        subtitle: "Coding",
        color: "#5b7cfa",
        desc: "Clean, performant code that brings designs to life. React, Next.js, and beyond.",
        skills: ["Frontend", "Backend", "Responsive", "Performance"],
        icon: (
            <path d="M10 6L6 12l4 6M14 6l4 6-4 6" />
        ),
    },
    {
        id: "04",
        title: "Marketing",
        subtitle: "Integrations",
        color: "#f5c433",
        desc: "Data-driven campaigns that connect. SEO, social, email — full funnel strategy.",
        skills: ["SEO", "Social Media", "Email Campaigns", "Analytics"],
        icon: (
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        ),
    },
];
