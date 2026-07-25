"use client";

import { motion } from "framer-motion";

export default function Contact() {
    return (
        <section id="contact" className="py-28 md:py-36 bg-white relative overflow-hidden">
            <div className="deco-blob w-[400px] h-[400px] bottom-[-100px] left-[-100px] bg-[#f55733]" />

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
                        Get in touch
                        <span className="section-braces">{`}`}</span>
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="mb-14"
                >
                    <h2 className="section-heading">
                        Let&apos;s Start Your Project Today
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Left - Quote */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="bg-gradient-to-br from-[#fcfcfc] to-[#f8f8f8] rounded-2xl p-8 border border-[#eee] h-full">
                            <div className="flex items-center gap-4 mb-5">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#f55733] to-[#d94a2b] flex items-center justify-center shadow-lg shadow-[#f55733]/20">
                                    <span className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                                        MB
                                    </span>
                                </div>
                                <div>
                                    <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#333]">
                                        Michael Bridges
                                    </p>
                                    <p className="text-sm text-[#757575]">CEO, MELQUIDEZ</p>
                                </div>
                            </div>
                            <div className="relative">
                                <span className="absolute -top-2 -left-1 text-4xl text-[#f55733] opacity-10 font-serif leading-none">
                                    &ldquo;
                                </span>
                                <p className="text-[#545454] text-sm leading-relaxed italic relative z-10 pl-4 border-l-2 border-[#f55733]/30">
                                    At MELQUIDEZ, we believe in building meaningful digital experiences.
                                    If you ever have questions or need guidance, I&apos;m always here to
                                    support you. Your success is our mission &mdash; let&apos;s create
                                    something incredible together.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right - Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <form
                            onSubmit={(e) => e.preventDefault()}
                            className="space-y-5"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-[#757575] uppercase tracking-wider mb-2">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="John Smith"
                                        className="w-full px-4 py-3 bg-[#fcfcfc] border border-[#eee] rounded-xl text-sm text-[#333] placeholder:text-[#cfcfcf] focus:outline-none focus:border-[#f55733] focus:ring-2 focus:ring-[#f55733]/10 transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[#757575] uppercase tracking-wider mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="johnsmith@gmail.com"
                                        className="w-full px-4 py-3 bg-[#fcfcfc] border border-[#eee] rounded-xl text-sm text-[#333] placeholder:text-[#cfcfcf] focus:outline-none focus:border-[#f55733] focus:ring-2 focus:ring-[#f55733]/10 transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-[#757575] uppercase tracking-wider mb-2">
                                    Service Needed ?
                                </label>
                                <select className="w-full px-4 py-3 bg-[#fcfcfc] border border-[#eee] rounded-xl text-sm text-[#333] focus:outline-none focus:border-[#f55733] focus:ring-2 focus:ring-[#f55733]/10 transition-all appearance-none">
                                    <option>Branding</option>
                                    <option>Web design</option>
                                    <option>Marketing</option>
                                    <option>Development</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-[#757575] uppercase tracking-wider mb-2">
                                    What Can I Help You...
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder="Hello, I'd like to enquire about..."
                                    className="w-full px-4 py-3 bg-[#fcfcfc] border border-[#eee] rounded-xl text-sm text-[#333] placeholder:text-[#cfcfcf] focus:outline-none focus:border-[#f55733] focus:ring-2 focus:ring-[#f55733]/10 transition-all resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-3.5 bg-gradient-to-r from-[#f55733] to-[#d94a2b] text-white text-sm font-bold rounded-xl hover:shadow-lg hover:shadow-[#f55733]/20 transition-all"
                            >
                                Submit
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
