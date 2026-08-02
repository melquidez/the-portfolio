"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { PostData } from "@/lib/types";

export default function InsightCard({ post, i }: { post: PostData; i: number }) {
  return (
    <motion.div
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
  );
}
