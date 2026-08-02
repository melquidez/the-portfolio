import ScrollJackHero from "@/components/ScrollJackHero";
import Projects from "@/sections/Projects";

export const revalidate = 60;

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
