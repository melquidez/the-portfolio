"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#1a1a1a] text-white relative">
            {/* Subtle top accent line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#f55733]/40 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {/* Contact */}
                    <div>
                        <h3 className="text-xs font-bold text-[#cfcfcf] mb-5 tracking-[0.15em] uppercase">
                            Contact
                        </h3>
                        <div className="space-y-3">
                            <a
                                href="tel:+15559876543"
                                className="block text-white/60 hover:text-[#f55733] transition-colors text-sm font-light"
                            >
                                +1 (555) 987-6543
                            </a>
                            <a
                                href="mailto:support@melquidez.com"
                                className="block text-white/60 hover:text-[#f55733] transition-colors text-sm font-light"
                            >
                                support@melquidez.com
                            </a>
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="text-xs font-bold text-[#cfcfcf] mb-5 tracking-[0.15em] uppercase">
                            Navigation
                        </h3>
                        <nav className="grid grid-cols-2 gap-2">
                            {[
                                { label: "Home", href: "/" },
                                { label: "About", href: "/about" },
                                { label: "Services", href: "/services" },
                                { label: "Projects", href: "/projects" },
                                { label: "Blogs", href: "/blogs" },
                                { label: "Contact", href: "/contact" },
                            ].map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="block text-white/50 hover:text-[#f55733] transition-colors text-sm font-light"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Address */}
                    <div>
                        <h3 className="text-xs font-bold text-[#cfcfcf] mb-5 tracking-[0.15em] uppercase">
                            Address
                        </h3>
                        <p className="text-white/50 text-sm font-light leading-relaxed mb-4">
                            1600 Amphitheatre Parkway
                            <br />
                            Mountain View, CA 94043
                            <br />
                            USA
                        </p>
                        <div className="w-full h-36 rounded-xl overflow-hidden border border-white/10">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3172.3325395304414!2d-122.08384568469464!3d37.42206577981957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fba02425dad8f%3A0x6c296c82219334f2!2sGoogleplex!5e0!3m2!1sen!2sus!4v1"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Office location"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-white/[0.06]">
                <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p className="text-white/30 text-xs font-light">
                        &copy; Copyright 2025. All Rights Reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
