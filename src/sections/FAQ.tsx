"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { q: "What is included in your branding services?" },
  { q: "How long does it take to complete a branding project?" },
  { q: "Do you offer mobile-friendly designs?" },
  { q: "Can you redesign an existing website?" },
  { q: "Do you provide custom development solutions?" },
  { q: "Will I be able to update the website on my own?" },
  { q: "How do you approach digital marketing campaigns?" },
  { q: "Can you track the performance of marketing campaigns?" },
  { q: "Do you offer packages or customized services?" },
  { q: "What are the payment methods and plans for projects?" },
  { q: "Do you offer discounts for long-term collaborations?" },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-28 md:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-label flex items-center gap-2 mb-3">
              <span className="section-braces">{`{`}</span>
              FAQ
              <span className="section-braces">{`}`}</span>
            </p>
            <h2 className="section-heading mb-10">
              Clear Solutions to Your Concerns
            </h2>

            <div className="space-y-2.5">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className={`rounded-xl border overflow-hidden transition-all duration-300 ${
                    openIndex === i
                      ? "border-[#f55733] shadow-sm"
                      : "border-[#eee] hover:border-[#ddd]"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-[#fcfcfc] transition-colors"
                  >
                    <span className="font-[family-name:var(--font-display)] text-sm font-medium text-[#333] pr-4">
                      {faq.q}
                    </span>
                    <motion.svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className={`flex-shrink-0 transition-all duration-300 ${
                        openIndex === i ? "text-[#f55733] rotate-180" : "text-[#757575]"
                      }`}
                    >
                      <path d="M6 9l6 6 6-6" />
                    </motion.svg>
                  </button>
                  <AnimatePresence>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-4 pt-0 border-t border-[#f2f2f2]">
                          <p className="mt-3 text-sm text-[#757575] leading-relaxed">
                            We tailor our services to meet your specific needs. Please
                            reach out to our team for a detailed answer regarding your
                            particular situation. We&apos;re happy to provide all the
                            information you need.
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Decorative */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-sm">
              {/* Main card */}
              <div className="relative rounded-3xl bg-gradient-to-br from-[#fcfcfc] to-[#f2f2f2] border border-[#eee] p-12 text-center">
                <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-[#f55733] to-[#d94a2b] flex items-center justify-center shadow-lg shadow-[#f55733]/20">
                  <span className="font-[family-name:var(--font-display)] text-3xl font-black text-white">
                    ?
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#333] mb-2">
                  Got questions?
                </h3>
                <p className="text-sm text-[#757575]">
                  We have answers. Check our FAQ or reach out directly.
                </p>
              </div>

              {/* Decorative blobs */}
              <div className="absolute -top-4 -right-4 w-28 h-28 bg-[#f55733]/5 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-36 h-36 bg-[#15bf5f]/[0.03] rounded-full -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
