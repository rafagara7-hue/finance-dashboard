"use client";

import { motion } from "framer-motion";

/**
 * App Router template — remounts on every navigation, so each page gets a clean
 * enter animation (no exit/AnimatePresence, which glitches when children swap).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
