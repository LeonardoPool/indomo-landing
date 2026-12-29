"use client";

import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { DevelopmentGallerySlide } from "@/data/developments";
import { REVEAL_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

export interface DevelopmentGalleryProps {
  slides: readonly DevelopmentGallerySlide[];
}

const SLIDE_TRANSITION = {
  duration: 0.45,
  ease: REVEAL_CONFIG.ease,
} as const;

export function DevelopmentGallery({ slides }: DevelopmentGalleryProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartX = useRef<number | null>(null);

  if (slides.length === 0) return null;

  const total = slides.length;
  const hasMultiple = total > 1;
  const current = slides[index] ?? slides[0];

  function goTo(nextIdx: number) {
    if (!hasMultiple) return;
    const normalized = (nextIdx + total) % total;
    setDirection(nextIdx >= index ? 1 : -1);
    setIndex(normalized);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (!hasMultiple) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    }
  }

  function handleTouchStart(e: TouchEvent<HTMLDivElement>) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: TouchEvent<HTMLDivElement>) {
    if (!hasMultiple || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      goTo(delta < 0 ? index + 1 : index - 1);
    }
  }

  return (
    <section
      aria-label="Galería del desarrollo"
      className="bg-surface-white py-6 lg:py-10"
    >
      <div className="indomo-container">
        <MotionConfig reducedMotion="user">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Galería de imágenes"
            tabIndex={hasMultiple ? 0 : undefined}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="indomo-focus-ring relative aspect-[16/9] max-h-[680px] w-full overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-charcoal"
          >
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.div
                key={current.url}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={SLIDE_TRANSITION}
                className="relative h-full w-full"
              >
                <Image
                  src={current.url}
                  alt={current.alt}
                  fill
                  sizes="(max-width: 1440px) 100vw, 1340px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {hasMultiple ? (
              <>
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => goTo(index - 1)}
                  className="indomo-focus-ring absolute top-1/2 left-4 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-ink-inverse backdrop-blur-sm transition-colors hover:bg-black/70 sm:left-6 sm:h-11 sm:w-11"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M15 18L9 12L15 6" />
                  </svg>
                </button>

                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => goTo(index + 1)}
                  className="indomo-focus-ring absolute top-1/2 right-4 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-ink-inverse backdrop-blur-sm transition-colors hover:bg-black/70 sm:right-6 sm:h-11 sm:w-11"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 18L15 12L9 6" />
                  </svg>
                </button>

                <div
                  role="tablist"
                  aria-label="Paginación de galería"
                  className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-2"
                >
                  {slides.map((slide, i) => {
                    const isActive = i === index;
                    return (
                      <button
                        key={slide.url}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Scroll to page ${i + 1}`}
                        onClick={() => goTo(i)}
                        className={cn(
                          "indomo-focus-ring h-2.5 rounded-full transition-all duration-200",
                          isActive
                            ? "w-6 bg-surface-white"
                            : "w-2.5 bg-white/50 hover:bg-white/80",
                        )}
                      />
                    );
                  })}
                </div>
              </>
            ) : null}
          </div>
        </MotionConfig>
      </div>
    </section>
  );
}
