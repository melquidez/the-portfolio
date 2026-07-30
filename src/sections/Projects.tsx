"use client";

import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard, { ProjectStack } from "@/components/ProjectCard";


const featuredProjects = [
    {
        category: "Marketing",
        title: "VeloCity",
        slug: "velocity",
        color: "#f55733",
        image: "8pko4g12TPx6mCqPn9HmJmu8CzA_eb53.jpg",
    },
    {
        category: "Web design",
        title: "The Perfect Frame",
        slug: "the-perfect-frame",
        color: "#15bf5f",
        image: "w08JBQPFYIq2vr4OfcD9W6vxEug_cb89.jpeg",
    },
    {
        category: "Marketing",
        title: "Spreading the Word",
        slug: "spreading-the-word",
        color: "#f5c433",
        image: "2nWXrWvPxxMHSpsOkNYf8KjzP7Q_6091.jpeg",
    },
    {
        category: "Branding",
        title: "Fresh Beginnings",
        slug: "fresh-beginnings",
        color: "#333",
        image: "z3w3mzmmWHurhiPeiQFkXc5XPgU_acaf.jpeg",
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

export default function Projects() {
    return (
        <section id="projects" className="py-28 md:py-36 bg-[#fcfcfc] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-16">
                {/* Header */}
                <ScrollReveal>
                    <SectionHeading
                        label="Featured Projects"
                        heading="Showcasing Most Impactful Work"
                        headingSize="lg"
                        className="mb-16"
                    />
                </ScrollReveal>

                {/* Featured Project Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-24">
                    {featuredProjects.map((project, i) => (
                        <ProjectCard
                            index={i}
                            key={project.slug}
                            category={project.category}
                            title={project.title}
                            slug={project.slug}
                            color={project.color}
                            image={project.image} />
                    ))}
                </div>


                {/* More Projects */}
                <ScrollReveal>
                    <div className="mb-10">
                        <h2 className="section-heading text-2xl md:text-3xl">More Projects</h2>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    {moreProjects.map((project, i) => (
                        <ProjectStack
                            index={i}
                            key={project.slug}
                            category={project.category}
                            title={project.title}
                            slug={project.slug}
                            image={project.image}
                            year={project.year} />
                    ))}
                </div>
            </div>
        </section>
    );
}
