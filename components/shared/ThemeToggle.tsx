// components/shared/ThemeToggle.tsx
"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [ripplePos, setRipplePos] = useState({ x: 0, y: 0 });
  const [nextTheme, setNextTheme] = useState<"light" | "dark">("light");
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-9 h-9" />;

  const isDark = theme === "dark";

  const handleToggle = () => {
    if (transitioning) return;

    // Get button center position for ripple origin
    const btn = btnRef.current;
    if (btn) {
      const rect = btn.getBoundingClientRect();
      setRipplePos({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      });
    }

    const next = isDark ? "light" : "dark";
    setNextTheme(next);
    setTransitioning(true);

    // Switch theme at peak of the ripple (halfway through)
    setTimeout(() => {
      setTheme(next);
    }, 350);

    // Cleanup
    setTimeout(() => {
      setTransitioning(false);
    }, 100);
  };

  // Diagonal size needed to cover full viewport from any corner
  const maxRadius = Math.hypot(window.innerWidth, window.innerHeight) + 100;

  return (
    <>
      {/* Cinematic ripple overlay */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            key="ripple"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              scale: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              opacity: { duration: 0.25, delay: 0.5 },
            }}
            style={{
              position: "fixed",
              zIndex: 9998,
              top: ripplePos.y,
              left: ripplePos.x,
              width: maxRadius * 2,
              height: maxRadius * 2,
              borderRadius: "50%",
              marginLeft: -maxRadius,
              marginTop: -maxRadius,
              pointerEvents: "none",
              background: nextTheme === "light"
                ? "radial-gradient(circle, #F7F8FC 0%, #EFF1F8 100%)"
                : "radial-gradient(circle, #0B0F1A 0%, #07090F 100%)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <button
        ref={btnRef}
        onClick={handleToggle}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="relative w-9 h-9 flex items-center justify-center rounded-full border transition-all duration-200"
        style={{
          borderColor: "var(--color-border)",
          color: "var(--color-muted-foreground)",
          zIndex: 9999,
        }}
        onMouseEnter={e => {
          e.currentTarget.style.color = "var(--color-foreground)";
          e.currentTarget.style.borderColor = "var(--color-border-strong)";
          e.currentTarget.style.background = "var(--color-card)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.color = "var(--color-muted-foreground)";
          e.currentTarget.style.borderColor = "var(--color-border)";
          e.currentTarget.style.background = "transparent";
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ opacity: 0, rotate: -45, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute flex items-center justify-center"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </motion.span>
        </AnimatePresence>
      </button>
    </>
  );
}
