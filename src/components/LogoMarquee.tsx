"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface LogoMarqueeProps {
    row1: string[];
    row2: string[];
    className?: string;
}

export default function LogoMarquee({
    row1,
    row2,
    className = "",
}: LogoMarqueeProps) {
    const doubledRow1 = [...row1, ...row1];
    const doubledRow2 = [...row2, ...row2];

    return (
        <div className={className}>
            <p className="text-xs text-[#999] font-medium mb-5 uppercase tracking-[0.15em]">
                We work with the world&apos;s top companies
            </p>
            {/* Row 1 — scrolls left */}
            <div className="overflow-hidden mb-3">
                <motion.div
                    className="flex gap-10 items-center"
                    animate={{ x: [0, -50 * doubledRow1.length] }}
                    transition={{
                        duration: 30,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                >
                    {doubledRow1.map((logo, i) => (
                        <div
                            key={`r1-${logo}-${i}`}
                            className="h-7 flex items-center flex-shrink-0 opacity-40 hover:opacity-70 transition-opacity"
                        >
                            <Image
                                src={`/assets/images/${logo}`}
                                alt="Company logo"
                                width={70}
                                height={28}
                                className="h-5 w-auto object-contain"
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
            {/* Row 2 — scrolls right */}
            <div className="overflow-hidden">
                <motion.div
                    className="flex gap-10 items-center"
                    animate={{ x: [-50 * doubledRow2.length, 0] }}
                    transition={{
                        duration: 35,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                >
                    {doubledRow2.map((logo, i) => (
                        <div
                            key={`r2-${logo}-${i}`}
                            className="h-7 flex items-center flex-shrink-0 opacity-40 hover:opacity-70 transition-opacity"
                        >
                            <Image
                                src={`/assets/images/${logo}`}
                                alt="Company logo"
                                width={70}
                                height={28}
                                className="h-5 w-auto object-contain"
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}

export const companyLogosRow1 = [
    "UsU6TSwGi1GYzawTJkBdu5BNeqg.svg",
    "GPSxJ7zrNG4isyTYg1gr1HjRTA.svg",
    "nqpiPJ0ZgUpGPFfNDKzd0n8eOo.svg",
    "RsaJCL4Sj4fVM9spQ7bKyrgyngo.svg",
    "6QEz8kJbwqWFzbNDcgcMwaBk7Jk.svg",
    "3Y1x3Iz9CnzoCeLjfRflZMOiF0.svg",
    "mGAxAGDBjt0JHg8MI0F9P9FkW0g.svg",
    "DRmXHpCYBybKANjsypghwN6FGCY.svg",
];

export const companyLogosRow2 = [
    "duZwjP73YzY6931zuqasWWfWDZY.svg",
    "CwjfV6kgrUasvAU4TBPAKVEdqM.svg",
    "mrbkelb0EHMsZhT9eOgiSpeVIgo.svg",
    "pYqN0LamU3K96ZRpqwVFEuXCzqg.svg",
    "uTkuLOi3ZjuJHBQNS9i0C4T7A.svg",
    "8LtSXMmNjpVaruiiqMNkdJXfkg.svg",
    "kurrL4pv84sniLEt0JYjzeBZq58.svg",
    "CISV8ApwN2fGRlGTstlNHxJ5tw.svg",
];
