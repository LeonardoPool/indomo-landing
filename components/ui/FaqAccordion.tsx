"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { FaqItem } from "@/data/faqs";
import { REVEAL_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface FaqAccordionProps {
  items: readonly FaqItem[];
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
}

const ACCORDION_TRANSITION = {
  duration: 0.32,
  ease: REVEAL_CONFIG.ease,
} as const;

export function FaqAccordion({
  items,
  allowMultiple = false,
  defaultOpenIds = [],
  className,
}: FaqAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  function toggleItem(id: string) {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const total = items.length;
    if (total === 0) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % total;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      buttonRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <div className={cn("divide-y divide-black/10", className)}>
      {items.map((item, index) => {
        const isOpen = openIds.includes(item.id);
        const buttonId = `${item.id}-trigger`;
        const panelId = `${item.id}-panel`;

        return (
          <div key={item.id} className="py-5 md:py-6">
            <button
              ref={(el) => {
                buttonRefs.current[index] = el;
              }}
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="indomo-focus-ring flex w-full items-start justify-between gap-4 rounded-sm py-2 text-left"
            >
              <span className="flex flex-1 items-baseline gap-4 md:gap-8">
                <span className="type-faq-h4 shrink-0 text-brand-primary">
                  {item.number}
                </span>
                <span className="type-faq-h4 text-ink-primary">
                  {item.question}
                </span>
              </span>

              <motion.span
                aria-hidden="true"
                className="mt-2 inline-flex h-6 w-6 shrink-0 items-center justify-center text-ink-primary"
                animate={
                  shouldReduceMotion
                    ? { rotate: isOpen ? 45 : 0 }
                    : { rotate: isOpen ? 45 : 0 }
                }
                transition={
                  shouldReduceMotion ? { duration: 0 } : ACCORDION_TRANSITION
                }
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15 7H9V1C9 0.735 8.895 0.48 8.707 0.293C8.52 0.105 8.265 0 8 0C7.735 0 7.48 0.105 7.293 0.293C7.105 0.48 7 0.735 7 1V7H1C0.735 7 0.48 7.105 0.293 7.293C0.105 7.48 0 7.735 0 8C0 8.265 0.105 8.52 0.293 8.707C0.48 8.895 0.735 9 1 9H7V15C7 15.265 7.105 15.52 7.293 15.707C7.48 15.895 7.735 16 8 16C8.265 16 8.52 15.895 8.707 15.707C8.895 15.52 9 15.265 9 15V9H15C15.265 9 15.52 8.895 15.707 8.707C15.895 8.52 16 8.265 16 8C16 7.735 15.895 7.48 15.707 7.293C15.52 7.105 15.265 7 15 7Z"
                    fill="currentColor"
                  />
                </svg>
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={
                    shouldReduceMotion
                      ? { height: "auto", opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { height: 0, opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : ACCORDION_TRANSITION
                  }
                  className="overflow-hidden"
                >
                  <p className="type-body-lg pt-3 pb-2 pl-10 text-ink-muted md:pl-16">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
