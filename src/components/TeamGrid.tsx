"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface TeamMember {
    name: string;
    role: string;
    image: string;
    color?: string;
}

interface TeamGridProps {
    members: TeamMember[];
    className?: string;
}

const defaultColors = [
    "#f55733",
    "#15bf5f",
    "#5b7cfa",
    "#f5c433",
    "#a855f7",
    "#333",
];

export const defaultTeam: TeamMember[] = [
    { name: "Michael Rivera", role: "Brand Strategist", image: "GIMRdH8dZSD3uPWu3xwSWnyRJY.jpg" },
    { name: "Emily Carter", role: "Creative Director", image: "PQ0CdHcvW9qzllrrn2lyBWphgQ.jpg" },
    { name: "Sarah Johnson", role: "Web Designer", image: "TpZ2CrtmA37AVPZojolRnAczbQ8.jpg" },
    { name: "Jason Lee", role: "Front-End Developer", image: "MlufJeWUmaLTDOPjyglgkEbHdQ.jpg" },
    { name: "Anna Martinez", role: "Digital Marketing Specialist", image: "xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg" },
    { name: "David Brown", role: "Project Manager", image: "8pko4g12TPx6mCqPn9HmJmu8CzA_eb53.jpg" },
];

export default function TeamGrid({
    members,
    className = "",
}: TeamGridProps) {
    return (
        <div
            className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-10 ${className}`}
        >
            {members.map((member, i) => {
                const color = member.color || defaultColors[i % defaultColors.length];
                return (
                    <motion.div
                        key={member.name}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.08 }}
                        className="group text-center"
                    >
                        {/* Avatar */}
                        <div className="relative w-36 h-36 mx-auto mb-5">
                            <div className="w-full h-full rounded-full overflow-hidden ring-2 ring-[#f2f2f2] group-hover:ring-[#f55733]/30 transition-all duration-500">
                                <Image
                                    src={`/assets/images/${member.image}`}
                                    alt={member.name}
                                    fill
                                    className="object-cover transition-all duration-500 group-hover:scale-110"
                                />
                            </div>

                            {/* Decorative ring */}
                            <div
                                className="absolute inset-0 rounded-full border-2 border-transparent group-hover:opacity-100 opacity-0 transition-all duration-500 scale-105 group-hover:scale-100"
                                style={{ borderColor: `${color}30` }}
                            />
                        </div>

                        {/* Name */}
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#333] mb-1 group-hover:text-[#f55733] transition-colors duration-300">
                            {member.name}
                        </h3>
                        <p className="font-[family-name:var(--font-display)] text-sm font-light text-[#757575]">
                            {member.role}
                        </p>
                    </motion.div>
                );
            })}
        </div>
    );
}
