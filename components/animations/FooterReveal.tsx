"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const FOOTER_OFFSET_PX = -500;
const FOOTER_PERSPECTIVE_PX = 1200;

export interface FooterRevealProps {
  children: ReactNode;
}

/**
 * Replicates Framer's scroll-linked footer curtain reveal (`translateY(-500px)`
 * with `perspective(1200px)`) without altering document height or causing
 * layout shifts.
 *
 * Requires the preceding `<main>` element to sit above (`relative z-10`) with
 * an opaque background so the footer emerges cleanly from behind it.
 */
export function FooterReveal({ children }: FooterRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReducedMotion ? 0 : FOOTER_OFFSET_PX, 0],
  );

  function handleFocusCapture() {
    if (prefersReducedMotion) return;
    if (scrollYProgress.get() < 0.98) {
      containerRef.current?.scrollIntoView({
        block: "end",
        behavior: "smooth",
      });
    }
  }

  return (
    <div
      ref={containerRef}
      onFocusCapture={handleFocusCapture}
      className="relative z-0 overflow-clip bg-surface-black"
    >
      <motion.div
        className="motion-reduce:!transform-none"
        style={{
          y,
          transformPerspective: FOOTER_PERSPECTIVE_PX,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
