"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { MotionConfig, motion } from "motion/react";
import { REVEAL_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export type RollingTextButtonVariant = "light" | "dark";

export interface RollingTextButtonProps {
  label: string;
  variant?: RollingTextButtonVariant;
  /**
   * - string: renders a Link (internal) or anchor (external).
   * - null:   pending destination — preserves visual appearance and rolling
   *           hover/focus animation without navigating.
   * - undefined: renders a standard button.
   */
  href?: string | null;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
}

const ROLL_TRANSITION = {
  duration: 0.28,
  ease: REVEAL_CONFIG.ease,
} as const;

export function RollingTextButton({
  label,
  variant = "light",
  href,
  onClick,
  type = "button",
  disabled = false,
  icon,
  className,
  ariaLabel,
}: RollingTextButtonProps) {
  const [isActive, setIsActive] = useState(false);

  const variantClass =
    variant === "dark" ? "indomo-btn-dark" : "indomo-btn-light";

  const isPendingDestination = href === null;
  const shouldAnimate = isActive && !disabled;

  const content = (
    <MotionConfig reducedMotion="user">
      {icon ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="sr-only">{ariaLabel ?? label}</span>
      <span
        aria-hidden="true"
        className="relative inline-flex h-[1.25em] max-w-full items-center overflow-hidden leading-[1.25em]"
      >
        <motion.span
          className="block whitespace-nowrap"
          animate={{ y: shouldAnimate ? "-100%" : "0%" }}
          transition={ROLL_TRANSITION}
        >
          {label}
        </motion.span>
        <motion.span
          className="absolute inset-x-0 top-0 block whitespace-nowrap"
          initial={{ y: "100%" }}
          animate={{ y: shouldAnimate ? "0%" : "100%" }}
          transition={ROLL_TRANSITION}
        >
          {label}
        </motion.span>
      </span>
    </MotionConfig>
  );

  const sharedClasses = cn(
    variantClass,
    "max-w-full px-4 text-[13px] min-[360px]:px-5 min-[360px]:text-sm sm:px-6 sm:text-base",
    disabled && "cursor-not-allowed opacity-60",
    className,
  );

  const interactiveHandlers = {
    onMouseEnter: () => setIsActive(true),
    onMouseLeave: () => setIsActive(false),
    onFocus: () => setIsActive(true),
    onBlur: () => setIsActive(false),
  };

  if (typeof href === "string" && href.length > 0) {
    const isExternal =
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:");

    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={sharedClasses}
          aria-label={ariaLabel ?? label}
          {...interactiveHandlers}
        >
          {content}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={sharedClasses}
        aria-label={ariaLabel ?? label}
        {...interactiveHandlers}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={isPendingDestination ? undefined : onClick}
      disabled={disabled}
      aria-disabled={isPendingDestination || disabled ? true : undefined}
      className={sharedClasses}
      aria-label={ariaLabel ?? label}
      {...interactiveHandlers}
    >
      {content}
    </button>
  );
}
