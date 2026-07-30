"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";


interface ProjectCardProps {
    index: number,
    category: string,
    title: string,
    slug: string,
    color?: string,
    image: string,
}


interface ProjectCardStackProps extends ProjectCardProps {
    year?: string
}

export function ProjectStack({
    index,
    category,
    title,
    slug,
    image,
    year
}: ProjectCardStackProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
        >
            <Link
                href={`/projects/${slug}`}
                className="group flex items-center gap-5 p-5 rounded-2xl bg-white border border-[#eee] transition-all duration-400 hover:shadow-lg hover:shadow-black/[0.03] hover:border-[#ddd]"
            >
                {/* Thumbnail */}
                <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-[#f5f5f5] flex-shrink-0">
                    <Image
                        src={`/assets/images/${image}`}
                        alt={title}
                        fill
                        className="object-cover transition-all duration-500 group-hover:scale-110"
                    />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#999] mb-1">
                        {year} <span className="text-[#bbb]">/</span> {category}
                    </p>
                    <h4 className="font-[family-name:var(--font-display)] text-lg md:text-xl font-bold text-[#333] group-hover:text-[#f55733] transition-colors duration-300 truncate">
                        {title}
                    </h4>
                </div>

                {/* Arrow */}
                <div className="w-9 h-9 rounded-full border border-[#ddd] flex items-center justify-center flex-shrink-0 group-hover:border-[#f55733] group-hover:bg-[#f55733] transition-all duration-300">
                    <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#999"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="group-hover:stroke-white transition-colors duration-300"
                    >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </div>
            </Link>
        </motion.div>
    )
}


export default function ProjectCard({
    index,
    category,
    title,
    slug,
    color,
    image
}: ProjectCardProps) {

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
        >
            <Link
                href={`/projects/${slug}`}
                className="group block relative overflow-hidden rounded-[40px] bg-white border border-[#eee] transition-all duration-500 hover:shadow-2xl hover:shadow-black/5"
            >
                {/* Image */}
                <div className="relative w-full aspect-[16/11] overflow-hidden bg-[#f5f5f5] rounded-t-[40px]">
                    <Image
                        src={`/assets/images/${image}`}
                        alt={title}
                        fill
                        className="object-cover transition-all duration-700 group-hover:scale-105"
                    />
                    {/* Color gradient overlay on hover */}
                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-500"
                        style={{ background: `linear-gradient(135deg, ${color} 0%, transparent 60%)` }}
                    />

                    {/* Hover arrow button */}
                    <div className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                        <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-5 h-5"
                            style={{ color: color }}
                        >
                            <path d="M7 17L17 7M7 7h10v10" />
                        </svg>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-7">
                    <div className="flex items-center gap-2 mb-2">
                        <span
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ background: color }}
                        />
                        <p
                            className="text-[11px] font-bold uppercase tracking-[0.2em]"
                            style={{ color: color }}
                        >
                            {category}
                        </p>
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-[28px] font-bold text-[#333] group-hover:text-[#f55733] transition-colors duration-300">
                        {title}
                    </h3>
                </div>
            </Link>
        </motion.div>
    )

}
