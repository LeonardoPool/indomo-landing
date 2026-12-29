"use client";

import { useEffect, useRef } from "react";
import { RollingTextButton } from "@/components/ui/RollingTextButton";
import { MEDIA_ASSETS } from "@/lib/constants";

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches && videoRef.current) {
      videoRef.current.pause();
    }
  }, []);

  return (
    <section
      aria-label="Presentación principal"
      className="relative flex h-[100svh] min-h-[620px] max-h-[900px] w-full items-end overflow-hidden bg-surface-black pt-24 pb-12 sm:pb-14 lg:pt-28 lg:pb-16"
    >
      <video
        ref={videoRef}
        src={MEDIA_ASSETS.home.heroVideo}
        poster={MEDIA_ASSETS.home.heroPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Subtle readability scrim + Framer bottom gradient (.overlay-3) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/25"
      />
      <div
        aria-hidden="true"
        className="indomo-overlay-hero pointer-events-none absolute inset-x-0 bottom-0 h-[417px]"
      />

      <div className="indomo-container relative z-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="type-hero-h1 text-ink-inverse">
              Invierte en tierra, invierte con certeza.
            </h1>
          </div>

          <div className="flex flex-col items-start gap-6 lg:col-span-5">
            <p className="type-hero-h5 text-ink-inverse">
              En Indomo Desarrollos creemos que invertir no es solo adquirir un
              terreno, es sembrar las raíces de tu futuro.
            </p>
            <RollingTextButton
              label="Descubre tu próxima inversión"
              variant="light"
              href={null}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
