import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import HowWeWork from "@/sections/HowWeWork";
import Insights from "@/sections/Insights";
import Contact from "@/sections/Contact";
import type { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Creative · Developer · Growth Strategist",
  description:
    "I'm Melquidez Lazaro — a self-taught designer, full-stack developer, and growth strategist. I built MELQUIDEZ to bridge design, code, and brand strategy into digital experiences that actually move businesses forward.",
};

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Projects />
            <Services />
            <HowWeWork />
            {/* <Testimonials /> */}
            <Insights />
            <Contact />
        </>
    );
}
