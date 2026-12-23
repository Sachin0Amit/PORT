"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

/**
 * Fades each route in as it mounts, so moving between pages feels like
 * turning to a fresh sheet instead of an abrupt swap.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <motion.main
      id="main-content"
      tabIndex={-1}
      key={pathname}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex flex-1 flex-col outline-none"
    >
      {children}
    </motion.main>
  );
}
