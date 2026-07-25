"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const plans = [
  {
    name: "Basic",
    monthly: "$499",
    annual: "$799",
    description: "Freelancers and small businesses",
    features: [
      "Brand design and development",
      "Premium website design and development",
      "20 hours of website maintenance per month",
      "8 blog posts per month",
      "4 email marketing campaigns per month",
      "Social media account management (20 posts per month)",
      "Search Engine Optimization (SEO) services",
      "Monthly marketing strategy consultation",
    ],
  },
  {
    name: "Growth",
    monthly: "$799",
    annual: "$999",
    description: "Agencies and startups",
    features: [
      "Brand design and development",
      "Premium website design and development",
      "20 hours of website maintenance per month",
      "8 blog posts per month",
      "4 email marketing campaigns per month",
      "Social media account management (20 posts per month)",
      "Search Engine Optimization (SEO) services",
      "Monthly marketing strategy consultation",
    ],
  },
  {
    name: "Professional",
    monthly: "$1599",
    annual: "$1999",
    description: "Established enterprises and corporations",
    features: [
      "Brand design and development",
      "Premium website design and development",
      "20 hours of website maintenance per month",
      "8 blog posts per month",
      "4 email marketing campaigns per month",
      "Social media account management (20 posts per month)",
      "Search Engine Optimization (SEO) services",
      "Monthly marketing strategy consultation",
    ],
  },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-28 md:py-36 bg-white relative overflow-hidden">
      <div className="deco-blob w-[400px] h-[400px] top-[-100px] left-[-100px] bg-[#f55733]" />
      <div className="deco-blob w-[300px] h-[300px] bottom-[-80px] right-[-80px] bg-[#15bf5f]" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <p className="section-label flex items-center justify-center gap-2 mb-3">
            <span className="section-braces">{`{`}</span>
            Our Pricing Plans
            <span className="section-braces">{`}`}</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">
            Choose the Perfect Plan for Your Business
          </h2>
        </motion.div>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mb-14"
        >
          <button
            onClick={() => setIsAnnual(false)}
            className={`px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 ${
              !isAnnual
                ? "bg-[#333] text-white shadow-md"
                : "bg-[#f2f2f2] text-[#757575] hover:bg-[#e5e5e5]"
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setIsAnnual(true)}
            className={`px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 ${
              isAnnual
                ? "bg-[#333] text-white shadow-md"
                : "bg-[#f2f2f2] text-[#757575] hover:bg-[#e5e5e5]"
            }`}
          >
            Annual
          </button>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className={`relative rounded-2xl p-8 border-2 transition-all duration-300 ${
                plan.name === "Growth"
                  ? "border-[#f55733] shadow-xl shadow-[#f55733]/10 scale-[1.02] md:scale-105"
                  : "border-[#eee] hover:border-[#f55733]/30 hover:shadow-lg"
              }`}
            >
              {/* Popular badge */}
              {plan.name === "Growth" && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-5 py-1 bg-gradient-to-r from-[#f55733] to-[#d94a2b] text-white text-[11px] font-bold rounded-full shadow-md uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              {/* Header */}
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#333] mb-1">
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mb-1">
                <span className="font-[family-name:var(--font-display)] text-4xl font-black text-[#333]">
                  {isAnnual ? plan.annual : plan.monthly}
                </span>
                <span className="text-sm text-[#757575] ml-1">/ month</span>
              </div>

              <p className="text-sm text-[#757575] mb-7">{plan.description}</p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 w-4 h-4 rounded-full bg-[#15bf5f]/10 flex items-center justify-center flex-shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#15bf5f" strokeWidth="3">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    <span className="text-[#545454]">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href="/contact"
                className={`block w-full py-3.5 text-center text-sm font-bold rounded-xl transition-all duration-300 ${
                  plan.name === "Growth"
                    ? "bg-[#f55733] text-white hover:bg-[#d94a2b] hover:shadow-lg hover:shadow-[#f55733]/20"
                    : "bg-[#f2f2f2] text-[#333] hover:bg-[#e5e5e5]"
                }`}
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
