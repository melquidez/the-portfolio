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
        title: "Branding & Print Design",
        subtitle: "Identity & Production",
        color: "#f55733",
        desc: "Brand identity built to work — from logo and visual systems to print-ready production. Deep knowledge of printing rules means what I design can actually be made.",
        skills: ["Logo Design", "Brand Strategy", "Visual Identity", "Print Production", "Product Design"],
        icon: (
            <path d="M17.5 12a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0zM4 4l5.5 5.5M20 20l-5.5-5.5" />
        ),
    },
    {
        id: "02",
        title: "Web Design & UI/UX",
        subtitle: "Interface & Experience",
        color: "#15bf5f",
        desc: "Human-centered interfaces that balance beauty with usability. Research, wireframes, prototypes — every pixel has a purpose and every interaction feels natural.",
        skills: ["UX Research", "Wireframing", "Prototyping", "Responsive Design", "Design Systems"],
        icon: (
            <path d="M12 3v18M3 12h18M3 3l18 18M21 3l-18 18" />
        ),
    },
    {
        id: "03",
        title: "Full-Stack Development",
        subtitle: "Build & Deploy",
        color: "#5b7cfa",
        desc: "From concept to deployed product. I build responsive frontends, robust backends, and everything in between — clean code optimized for performance, scale, and maintainability.",
        skills: ["React / Next.js", "Node.js", "REST APIs", "Database Design", "Performance"],
        icon: (
            <path d="M10 6L6 12l4 6M14 6l4 6-4 6" />
        ),
    },
    {
        id: "04",
        title: "Growth Marketing",
        subtitle: "Strategy & Execution",
        color: "#f5c433",
        desc: "Data-informed brand growth that connects creative execution with measurable results. SEO, social, email, and full-funnel strategy — optimized and iterated continuously.",
        skills: ["Growth Strategy", "SEO", "Social Media", "Email Campaigns", "Analytics"],
        icon: (
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        ),
    },
];
