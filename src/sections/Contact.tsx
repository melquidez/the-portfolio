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
                        Let&apos;s Build Something Together
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-1 gap-12 lg:gap-20">
                    {/* Left - Quote */}
                    {/* <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="bg-gradient-to-br from-[#fcfcfc] to-[#f8f8f8] rounded-2xl p-8 border border-[#eee] h-full">
                            <div className="flex items-center gap-4 mb-5">
                                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#f55733] to-[#d94a2b] flex items-center justify-center shadow-lg shadow-[#f55733]/20">
                                    <span className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                                        ML
                                    </span>
                                </div>
                                <div>
                                    <p className="font-[family-name:var(--font-display)] text-base font-bold text-[#333]">
                                        Melquidez Lazaro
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
                    </motion.div> */}

                    {/* Contact details + Form */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                        {/* Left - Direct info */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-[2px] bg-[#f55733]" />
                                <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] uppercase tracking-wider">
                                    Get in touch
                                </span>
                            </div>

                            <p className="font-[family-name:var(--font-display)] text-base md:text-lg font-light text-[#545454] leading-relaxed mb-10 max-w-md">
                                Whether you need a brand identity, a full website, or a growth 
                                strategy — I&apos;d love to hear about what you&apos;re building.
                            </p>

                            {/* Contact info cards */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-4 rounded-xl bg-[#fcfcfc] border border-[#eee]">
                                    <div className="w-10 h-10 rounded-full bg-[#f55733]/10 flex items-center justify-center flex-shrink-0">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f55733" strokeWidth="2" strokeLinecap="round">
                                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#999] uppercase tracking-wider font-semibold mb-0.5">
                                            Phone
                                        </p>
                                        <a
                                            href="tel:+639761294411"
                                            className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] hover:text-[#f55733] transition-colors"
                                        >
                                            +63 (0976) 1294411
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 p-4 rounded-xl bg-[#fcfcfc] border border-[#eee]">
                                    <div className="w-10 h-10 rounded-full bg-[#15bf5f]/10 flex items-center justify-center flex-shrink-0">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#15bf5f" strokeWidth="2" strokeLinecap="round">
                                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                            <polyline points="22,6 12,13 2,6" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#999] uppercase tracking-wider font-semibold mb-0.5">
                                            Email
                                        </p>
                                        <a
                                            href="mailto:hello@melquidez.com"
                                            className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#333] hover:text-[#f55733] transition-colors"
                                        >
                                            hello@melquidez.com
                                        </a>
                                    </div>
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
                                            placeholder="Your name"
                                            className="w-full px-4 py-3 bg-[#fcfcfc] border border-[#eee] rounded-xl text-sm text-[#333] placeholder:text-[#cfcfcf] focus:outline-none focus:border-[#f55733] focus:ring-2 focus:ring-[#f55733]/10 transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-[#757575] uppercase tracking-wider mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            placeholder="you@example.com"
                                            className="w-full px-4 py-3 bg-[#fcfcfc] border border-[#eee] rounded-xl text-sm text-[#333] placeholder:text-[#cfcfcf] focus:outline-none focus:border-[#f55733] focus:ring-2 focus:ring-[#f55733]/10 transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-[#757575] uppercase tracking-wider mb-2">
                                        Service Needed?
                                    </label>
                                    <select className="w-full px-4 py-3 bg-[#fcfcfc] border border-[#eee] rounded-xl text-sm text-[#333] focus:outline-none focus:border-[#f55733] focus:ring-2 focus:ring-[#f55733]/10 transition-all appearance-none">
                                        <option>Branding & Print</option>
                                        <option>Web Design</option>
                                        <option>Development</option>
                                        <option>Growth Marketing</option>
                                        <option>AI / Automation</option>
                                        <option>Something else</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-[#757575] uppercase tracking-wider mb-2">
                                        Tell me about your project
                                    </label>
                                    <textarea
                                        rows={4}
                                        placeholder="What are you building? What's the goal? I'd love to hear the full story."
                                        className="w-full px-4 py-3 bg-[#fcfcfc] border border-[#eee] rounded-xl text-sm text-[#333] placeholder:text-[#cfcfcf] focus:outline-none focus:border-[#f55733] focus:ring-2 focus:ring-[#f55733]/10 transition-all resize-none"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full py-3.5 bg-gradient-to-r from-[#f55733] to-[#d94a2b] text-white text-sm font-bold rounded-xl hover:shadow-lg hover:shadow-[#f55733]/20 transition-all"
                                >
                                    Send Message
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
