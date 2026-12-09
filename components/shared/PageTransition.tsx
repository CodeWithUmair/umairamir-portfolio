// components/shared/PageTransition.tsx
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  // Skip the wrapper's own animation on first load only. AnimatePresence initial={false} would also
  // switch off the first-load animation of every motion component inside it (hero, section reveals).
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={mounted.current ? { opacity: 0, y: 24 } : false}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } }}
        exit={{ opacity: 0, y: 24, transition: { duration: 0.35, ease: EASE } }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
