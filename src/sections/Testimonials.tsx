"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const testimonials = [
    {
        name: "Emma Johnson",
        role: "Customer",
        text: "The branding service transformed my small tutoring business into a professional and trusted brand. The logo and visual identity are exactly what I needed to attract more clients!",
        color: "#f55733",
        image: "GIMRdH8dZSD3uPWu3xwSWnyRJY.jpg",
    },
    {
        name: "Jason Turner",
        role: "Startup Founder",
        text: "They don't just design \u2013 they understand your business. The brand strategy workshop alone was worth the investment.",
        color: "#15bf5f",
        image: "PQ0CdHcvW9qzllrrn2lyBWphgQ.jpg",
    },
    {
        name: "Mia Reynolds",
        role: "Creative Director",
        text: "Working with MELQUIDEZ was smooth from day one. The designs were sharp, the communication was clear, and the delivery was on point.",
        color: "#5b7cfa",
        image: "TpZ2CrtmA37AVPZojolRnAczbQ8.jpg",
    },
    {
        name: "Daniel Cho",
        role: "Nonprofit Executive",
        text: "Our brand finally feels aligned with our mission. Their process helped us define what we stand for visually and strategically.",
        color: "#f5c433",
        image: "MlufJeWUmaLTDOPjyglgkEbHdQ.jpg",
    },
];

function StarRating() {
    return (
        <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="#f5c433"
                    className="drop-shadow-sm"
                >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            ))}
        </div>
    );
}

export default function Testimonials() {
    return (
        <section className="py-28 md:py-36 bg-[#fcfcfc]">
            <div className="max-w-7xl mx-auto px-6 md:px-16">
                {/* Header */}
                <ScrollReveal>
                    <div className="text-center mb-4">
                        <p className="section-label flex items-center justify-center gap-2 mb-3">
                            <span className="section-braces">{`{`}</span>
                            What Our Clients Are Saying
                            <span className="section-braces">{`}`}</span>
                        </p>
                        <h2 className="section-heading">
                            Testimonials That Inspire Confidence
                        </h2>
                    </div>
                </ScrollReveal>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="group bg-white rounded-2xl p-7 border border-[#eee] card-hover"
                        >
                            <StarRating />
                            <p className="mt-4 text-[#545454] text-sm leading-relaxed">
                                &ldquo;{t.text}&rdquo;
                            </p>
                            <div className="mt-6 flex items-center gap-3">
                                <div className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#f2f2f2]">
                                    <Image
                                        src={`/assets/images/${t.image}`}
                                        alt={t.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-[#333]">{t.name}</p>
                                    <p className="text-xs text-[#757575]">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
