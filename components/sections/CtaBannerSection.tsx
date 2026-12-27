import Image from "next/image";
import { RollingTextButton } from "@/components/ui/RollingTextButton";
import { MEDIA_ASSETS } from "@/lib/constants";

export function CtaBannerSection() {
  return (
    <section
      aria-labelledby="cta-banner-heading"
      className="bg-surface-white py-12"
    >
      <div className="mx-auto w-full max-w-[var(--indomo-cta-max)] px-4 sm:px-8">
        <div className="relative flex min-h-[380px] flex-col items-start justify-center gap-6 overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-charcoal px-6 py-14 sm:px-12 lg:min-h-[466px] lg:py-[100px]">
          <Image
            src={MEDIA_ASSETS.home.ctaBanner}
            alt="Paisaje natural y oportunidad de inversión con INDOMO"
            fill
            sizes="(max-width: 1376px) 100vw, 1376px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/45"
          />

          <div className="relative z-10 flex max-w-4xl flex-col items-start gap-5">
            <h2
              id="cta-banner-heading"
              className="type-hero-h1 text-ink-inverse"
            >
              ¿Estás listo para invertir en tu futuro?
            </h2>
            <p className="type-body-lg text-ink-inverse/90">
              Descubre las oportunidades de inversión que tenemos para ti.
            </p>
            <div className="pt-2">
              <RollingTextButton label="Cotizar" variant="light" href={null} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
