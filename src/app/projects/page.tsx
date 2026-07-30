"use client";

import ScrollJackHero from "@/components/ScrollJackHero";
import Projects from "@/sections/Projects";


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
            <Projects />
        </>
    );
}
