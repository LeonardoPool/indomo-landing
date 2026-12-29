import { Reveal } from "@/components/animations/Reveal";
import { RollingTextButton } from "@/components/ui/RollingTextButton";
import type { DevelopmentData } from "@/data/developments";

export interface DevelopmentPlusvaliaProps {
  plusvalia: DevelopmentData["plusvalia"];
}

export function DevelopmentPlusvalia({ plusvalia }: DevelopmentPlusvaliaProps) {
  const hasMasterPlan = Boolean(plusvalia.masterPlan);

  return (
    <section
      aria-labelledby="plusvalia-heading"
      className="indomo-section bg-surface-tint"
    >
      <div className="indomo-container">
        <Reveal direction="up">
          <h2
            id="plusvalia-heading"
            className="type-section-h3 mb-10 text-ink-primary lg:mb-12"
          >
            {plusvalia.heading}
          </h2>
        </Reveal>

        <div
          className={
            hasMasterPlan
              ? "grid grid-cols-1 gap-5 md:grid-cols-2"
              : "grid grid-cols-1 gap-5"
          }
        >
          {/* Google Maps */}
          <Reveal direction="up">
            <article className="flex min-h-[200px] flex-col justify-between gap-8 rounded-[var(--indomo-radius-control)] bg-surface-white p-6 sm:p-8">
              <h3 className="text-2xl font-medium text-ink-primary">
                {plusvalia.googleMaps.title}
              </h3>
              <div>
                <RollingTextButton
                  label={plusvalia.googleMaps.ctaLabel}
                  variant="dark"
                  href={plusvalia.googleMaps.href}
                />
              </div>
            </article>
          </Reveal>

          {/* Master Plan (opcional) */}
          {plusvalia.masterPlan ? (
            <Reveal direction="up">
              <article className="flex min-h-[200px] flex-col justify-between gap-8 rounded-[var(--indomo-radius-control)] bg-surface-white p-6 sm:p-8">
                <h3 className="text-2xl font-medium text-ink-primary">
                  {plusvalia.masterPlan.title}
                </h3>
                {plusvalia.masterPlan.ctaLabel ? (
                  <div>
                    <RollingTextButton
                      label={plusvalia.masterPlan.ctaLabel}
                      variant="dark"
                      href={plusvalia.masterPlan.href}
                    />
                  </div>
                ) : null}
              </article>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}
