"use client";

import { useEffect, useRef } from "react";
import { RollingTextButton } from "@/components/ui/RollingTextButton";
import type { DevelopmentData } from "@/data/developments";

export interface DevelopmentHeroProps {
  hero: DevelopmentData["hero"];
}

export function DevelopmentHero({ hero }: DevelopmentHeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches && videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  return (
    <section
      aria-labelledby="dev-hero-heading"
      className="bg-surface-white py-4 sm:py-6 lg:py-8"
    >
      <div className="indomo-container">
        <div className="relative flex min-h-[520px] w-full items-end overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-charcoal p-6 sm:p-10 lg:h-[684px] lg:p-12">
          <video
            ref={videoRef}
            src={hero.videoUrl}
            poster={hero.posterUrl ?? undefined}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/20"
          />
          <div
            aria-hidden="true"
            className="indomo-overlay-hero pointer-events-none absolute inset-x-0 bottom-0 h-[360px]"
          />

          <div className="relative z-10 grid w-full grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1
                id="dev-hero-heading"
                className="type-hero-h1 text-ink-inverse"
              >
                {hero.title}
              </h1>
              <p className="type-hero-h5 mt-3 text-ink-inverse">
                {hero.subtitle}
              </p>
            </div>

            <div className="flex flex-col items-start gap-6 lg:col-span-5">
              <p className="type-body text-ink-inverse/95">{hero.description}</p>
              {hero.websiteCta ? (
                <RollingTextButton
                  label={hero.websiteCta.label}
                  variant="light"
                  href={hero.websiteCta.href}
                />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
