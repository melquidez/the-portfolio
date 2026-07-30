"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";

interface ProjectSticky {
    category: string;
    title: string;
    slug: string;
    color: string;
    image: string;
}

interface ProjectStickyStackProps {
    projects: ProjectSticky[];
}

function StickyCard({
    project,
    i,
    total,
    progress,
    range,
    targetScale,
}: {
    project: ProjectSticky;
    i: number;
    total: number;
    progress: any;
    range: [number, number];
    targetScale: number;
}) {
    const container = useRef<HTMLDivElement>(null);
    const scale = useTransform(progress, range, [1, targetScale]);

    return (
        <div
            ref={container}
            className="sticky top-0 flex items-center justify-center"
        >
            <motion.div
                style={{ scale, top: `calc(5vh + ${i * 30}px)` }}
                className="relative w-full origin-top"
            >
                <ProjectCard
                    index={i}
                    category={project.category}
                    title={project.title}
                    slug={project.slug}
                    color={project.color}
                    image={project.image}
                />
            </motion.div>
        </div>
    );
}

export default function ProjectStickyStack({
    projects,
}: ProjectStickyStackProps) {
    const container = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start start", "end end"],
    });

    return (
        <div
            ref={container}
            className="relative flex w-full flex-col items-center justify-center pb-[30vh]"
        >
            <div className="w-full px-6 md:px-16 max-w-7xl mx-auto">
                {projects.map((project, i) => {
                    const targetScale = Math.max(
                        0.5,
                        1 - (projects.length - i - 1) * 0.1
                    );
                    return (
                        <StickyCard
                            key={project.slug}
                            project={project}
                            i={i}
                            total={projects.length}
                            progress={scrollYProgress}
                            range={[i * 0.25, 1]}
                            targetScale={targetScale}
                        />
                    );
                })}
            </div>
        </div>
    );
}
