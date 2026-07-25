"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* DESKTOP: 80px sidebar */}
      <nav className="hidden md:flex fixed left-0 top-0 h-screen w-[80px] bg-white border-r border-[#f2f2f2] flex-col items-center z-50">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center justify-center h-14 w-full border-b border-[#f2f2f2] hover:bg-[#f2f2f2] transition-colors"
          aria-label="Toggle menu"
        >
          <motion.svg
            width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="#333" strokeWidth="2"
            animate={menuOpen ? { rotate: 90 } : { rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.path
              animate={menuOpen ? {
                d: "M18 6L6 18M6 6l12 12"
              } : {
                d: "M3 12h18M3 6h18M3 18h18"
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.svg>
        </button>

        <div className="flex-1 flex items-center justify-center">
          <span className="font-[family-name:var(--font-display)] text-xs font-black text-[#333] tracking-[0.2em] uppercase [writing-mode:vertical-rl]">
            MELQUIDEZ
          </span>
        </div>

        <a
          href="https://oldshen.lemonsqueezy.com/buy/8cab15b1-cb73-4dd3-be31-08bfa3dd7a26"
          target="_blank"
          rel="noopener noreferrer"
          className="mx-2 mb-3 px-2 py-2 text-[10px] font-bold text-white bg-[#f55733] rounded-md hover:bg-[#d94a2b] transition-all text-center leading-tight tracking-wider uppercase"
        >
          Buy<br />Template
        </a>

        <div className="flex flex-col items-center gap-2.5 pb-5">
          <a href="https://x.com/ShenDuncan" target="_blank" rel="noopener noreferrer" className="text-[#999] hover:text-[#f55733] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="#" className="text-[#999] hover:text-[#f55733] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
          <a href="#" className="text-[#999] hover:text-[#f55733] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
          </a>
          <a href="#" className="text-[#999] hover:text-[#f55733] transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          </a>
        </div>
      </nav>

      {/* DESKTOP OVERLAY */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="hidden md:block fixed inset-0 bg-black/50 z-30"
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* DESKTOP DRAWER - slides from left next to sidebar */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="hidden md:flex fixed top-0 bottom-0 z-40 w-72 bg-white flex-col shadow-2xl"
            style={{ left: "80px" }}
          >
            <div className="px-5 h-14 md:h-16 border-b border-[#f2f2f2] flex items-center">
              <span className="font-[family-name:var(--font-display)] text-xl font-black text-[#333] tracking-tight">MELQUIDEZ</span>
            </div>
            <div className="flex-1 flex flex-col py-4">
              {navItems.map((item, i) => (
                <motion.div key={item.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block px-6 py-3.5 text-base font-semibold text-[#333] hover:text-[#f55733] hover:bg-[#f2f2f2] transition-all duration-200 border-l-2 border-transparent hover:border-[#f55733]"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="p-4 border-t border-[#f2f2f2]">
              <a
                href="https://oldshen.lemonsqueezy.com/buy/8cab15b1-cb73-4dd3-be31-08bfa3dd7a26"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-4 py-3 text-center text-sm font-bold text-white bg-[#f55733] rounded-md hover:bg-[#d94a2b] transition-colors uppercase tracking-wider"
              >
                Buy Template
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* MOBILE: Top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-white border-b border-[#f2f2f2] flex items-center justify-between px-4 z-50">
        <motion.button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 text-[#333] hover:text-[#f55733] transition-colors"
          aria-label="Toggle menu"
        >
          <motion.svg
            width="22" height="22" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2"
            animate={menuOpen ? { rotate: 90 } : { rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.path
              animate={menuOpen ? {
                d: "M18 6L6 18M6 6l12 12"
              } : {
                d: "M3 12h18M3 6h18M3 18h18"
              }}
              transition={{ duration: 0.3 }}
            />
          </motion.svg>
        </motion.button>
        <Link href="/">
          <span className="font-[family-name:var(--font-display)] text-xl font-black text-[#333] tracking-tight">MELQUIDEZ</span>
        </Link>
        <a
          href="https://oldshen.lemonsqueezy.com/buy/8cab15b1-cb73-4dd3-be31-08bfa3dd7a26"
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 text-[10px] font-bold text-white bg-[#f55733] rounded-md uppercase tracking-wider"
        >
          Buy
        </a>
      </div>

      {/* MOBILE DROPDOWN - slides down from top bar */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden fixed top-14 left-0 right-0 z-40 bg-white border-b border-[#f2f2f2] shadow-lg overflow-hidden"
          >
            <div className="flex flex-col py-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-6 py-3 text-base font-medium text-[#333] hover:text-[#f55733] hover:bg-[#f2f2f2] transition-all"
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-6 pt-3 pb-4 border-t border-[#f2f2f2] mt-2">
                <a
                  href="https://oldshen.lemonsqueezy.com/buy/8cab15b1-cb73-4dd3-be31-08bfa3dd7a26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-2.5 text-center text-sm font-bold text-white bg-[#f55733] rounded-md uppercase tracking-wider"
                >
                  Buy Template
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop spacer */}
      <div className="hidden md:block w-[80px] flex-shrink-0" />

      {/* Mobile spacer */}
      <div className="md:hidden h-14" />
    </>
  );
}
