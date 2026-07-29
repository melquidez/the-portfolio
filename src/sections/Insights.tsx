"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const posts = [
    {
        date: "May 5, 2025",
        category: "Insights",
        title: "How AI Is Reshaping Creative Workflows and What It Means for Marketers",
        slug: "the-future-of-ai-in-digital-marketing",
        color: "#f55733",
    },
    {
        date: "May 5, 2025",
        category: "Insights",
        title: "From Prompt to Pipeline: Building Real AI Workflows in Marketing",
        slug: "the-role-of-artificial-intelligence-in-modern-digital-marketing",
        color: "#5b7cfa",
    },
    {
        date: "May 3, 2025",
        category: "Marketing",
        title: "Bridging the Gap Between Creative Development and Growth Strategy",
        slug: "top-digital-marketing-trends-for-2025",
        color: "#15bf5f",
    },
];

export default function Insights() {
    return (
        <section id="insights" className="py-28 md:py-36 bg-[#fcfcfc] relative overflow-hidden">
            <div className="deco-blob w-[350px] h-[350px] right-[-150px] top-1/3 bg-[#5b7cfa]" />

            <div className="relative max-w-7xl mx-auto px-6 md:px-16">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-4"
                >
                    <p className="section-label flex items-center gap-2 mb-3">
                        <span className="section-braces">{`{`}</span>
                        Our Insights
                        <span className="section-braces">{`}`}</span>
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mb-16"
                >
                    <h2 className="section-heading">
                        Stay Ahead with the Latest in Digital Marketing
                    </h2>
                </motion.div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {posts.map((post, i) => (
                        <motion.div
                            key={post.slug}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <Link
                                href={`/blogs/${post.slug}`}
                                className="group block bg-white rounded-2xl border border-[#eee] p-8 card-hover"
                            >
                                {/* Meta */}
                                <div className="flex items-center gap-2 text-xs text-[#757575] mb-4">
                                    <span>{post.date}</span>
                                    <span className="text-[#cfcfcf]">/</span>
                                    <span
                                        className="font-semibold"
                                        style={{ color: post.color }}
                                    >
                                        {post.category}
                                    </span>
                                </div>

                                {/* Title */}
                                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#333] group-hover:text-[#f55733] transition-colors leading-snug">
                                    {post.title}
                                </h3>

                                {/* Read more */}
                                <div className="mt-8 flex items-center">
                                    <span className="text-sm font-medium text-[#f55733] group-hover:translate-x-1 transition-transform inline-flex items-center gap-2">
                                        Read More
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
