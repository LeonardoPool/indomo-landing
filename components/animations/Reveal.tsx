"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { REVEAL_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export type RevealDirection = "left" | "right" | "up" | "none";

export interface RevealProps {
  children: ReactNode;
  /**
   * Entry direction matching Framer export classes:
   * - "left":  `.rv-1` (initial x: -30px)
   * - "right": `.rv-3` (initial x: +30px)
   * - "up":    `.rv-4` (initial y: +30px)
   * - "none":  opacity-only fade
   */
  direction?: RevealDirection;
  delay?: number;
  className?: string;
}

function getOffset(direction: RevealDirection): { x: number; y: number } {
  const offset = REVEAL_CONFIG.offsetPx;
  switch (direction) {
    case "left":
      return { x: -offset, y: 0 };
    case "right":
      return { x: offset, y: 0 };
    case "up":
      return { x: 0, y: offset };
    case "none":
      return { x: 0, y: 0 };
  }
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  className,
}: RevealProps) {
  const { x, y } = getOffset(direction);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={cn("indomo-reveal", className)}
        initial={{ opacity: 0, x, y }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{
          once: true,
          margin: REVEAL_CONFIG.viewportMargin,
        }}
        transition={{
          duration: REVEAL_CONFIG.durationSeconds,
          ease: REVEAL_CONFIG.ease,
          delay,
        }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
