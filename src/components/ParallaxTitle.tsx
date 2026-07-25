"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxTitleProps {
    children: React.ReactNode;
    className?: string;
    speed?: number;
    direction?: "horizontal" | "vertical";
}

export default function ParallaxTitle({
    children,
    className = "",
    speed = 0.3,
    direction = "horizontal",
}: ParallaxTitleProps) {
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });

    const x = useTransform(scrollYProgress, [0, 1], [direction === "horizontal" ? speed * 100 : 0, direction === "horizontal" ? -speed * 100 : 0]);
    const y = useTransform(scrollYProgress, [0, 1], [direction === "vertical" ? speed * 100 : 0, direction === "vertical" ? -speed * 100 : 0]);

    return (
        <div ref={ref} className={className}>
            <motion.div style={{ x, y }}>
                {children}
            </motion.div>
        </div>
    );
}
