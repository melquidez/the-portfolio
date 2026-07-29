import Hero from "@/sections/Hero";
import Services from "@/sections/Services";
import About from "@/sections/About";
import Projects from "@/sections/Projects";
import HowWeWork from "@/sections/HowWeWork";
import Testimonials from "@/sections/Testimonials";
import Insights from "@/sections/Insights";
import Contact from "@/sections/Contact";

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
