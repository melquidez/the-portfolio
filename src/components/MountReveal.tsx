"use client";

import { motion } from "framer-motion";

/**
 * Client wrapper that animates children in on mount (not on scroll).
 * Used to preserve hero entrance animations inside server components.
 */
export default function MountReveal({
  children,
  delay = 0,
  y = 20,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
