"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const colors = ["#f55733", "#15bf5f", "#5b7cfa", "#f5c433", "#a855f7", "#333"];

const team = [
  { name: "Michael Rivera", role: "Brand Strategist" },
  { name: "Emily Carter", role: "Creative Director" },
  { name: "Sarah Johnson", role: "Web Designer" },
  { name: "Jason Lee", role: "Front-End Developer" },
  { name: "Anna Martinez", role: "Digital Marketing Specialist" },
  { name: "David Brown", role: "Project Manager" },
];

// Real team images from the site
const teamImages = [
  "GIMRdH8dZSD3uPWu3xwSWnyRJY.jpg",
  "PQ0CdHcvW9qzllrrn2lyBWphgQ.jpg",
  "TpZ2CrtmA37AVPZojolRnAczbQ8.jpg",
  "MlufJeWUmaLTDOPjyglgkEbHdQ.jpg",
  "xmKml0E7v2iBI4zbbj0yVccaQwg_2463.jpeg",
  "8pko4g12TPx6mCqPn9HmJmu8CzA.jpg",
];

export default function Team() {
  return (
    <section id="team" className="py-28 md:py-36 bg-[#fcfcfc] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        {/* Header */}
        <ScrollReveal>
          <p className="section-label flex items-center gap-2 mb-3">
            <span className="section-braces">{`{`}</span>
            Meet Our Team
            <span className="section-braces">{`}`}</span>
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="mb-16">
            <h2 className="section-heading">
              Creative Professionals at Your Service
            </h2>
          </div>
        </ScrollReveal>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 lg:gap-10">
          {team.map((member, i) => (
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
                    src={`/assets/images/${teamImages[i]}`}
                    alt={member.name}
                    fill
                    className="object-cover transition-all duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Decorative ring */}
                <div
                  className="absolute inset-0 rounded-full border-2 border-transparent group-hover:opacity-100 opacity-0 transition-all duration-500 scale-105 group-hover:scale-100"
                  style={{ borderColor: `${colors[i]}30` }}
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
          ))}
        </div>
      </div>
    </section>
  );
}
