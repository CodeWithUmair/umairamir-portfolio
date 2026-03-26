"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
      css-custom="bg-accent"
      aria-hidden="true"
    >
      <div
        style={{
          height: "100%",
          background:
            "linear-gradient(90deg, var(--color-accent) 0%, #8FB82A 100%)",
          width: "100%",
        }}
      />
    </motion.div>
  );
}
