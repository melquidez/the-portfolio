"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ScrollJackHero from "@/components/ScrollJackHero";
import SectionHeading from "@/components/SectionHeading";
import Contact from "@/sections/Contact";

export default function ContactPage() {
    return (
        <div className="bg-[#fcfcfc]">
            <ScrollJackHero
                bgImage="/assets/images/6GwrKzXzNodjRpfhql82bLNul1E_c015.jpeg"
                tagline="Every great project starts with a conversation. Let&apos;s start yours."
                heading="contact"
            />

            {/* ===== Contact ===== */}
            <Contact />
        </div>
    );
}
