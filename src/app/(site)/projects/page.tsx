import ScrollJackHero from "@/components/ScrollJackHero";
import Projects from "@/sections/Projects";
import type { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "A selection of work spanning branding, web design, development, and marketing — from launch campaigns and e-commerce builds to product identities and full platforms.",
};

export default function ProjectsPage() {
    return (
        <>
            {/* ===== Hero — ScrollJack doors ===== */}
            <ScrollJackHero
                bgImage="https://cdn.sanity.io/images/rtvrncn0/production/f29928e20d764cfc7a982a8f9fd1e6266bbc0b30-1920x1298.jpg?auto=format"
                heading="projects"
                tagline="Innovation begins with curiosity — and we never stop asking better questions."
            />

            {/* ===== Featured Projects ===== */}
            <Projects />
        </>
    );
}
