import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { RollingTextButton } from "@/components/ui/RollingTextButton";
import { MEDIA_ASSETS } from "@/lib/constants";

export function IntroSection() {
  return (
    <section
      id="indomo-intro"
      aria-labelledby="indomo-intro-heading"
      className="indomo-section bg-surface-white"
    >
      <div className="indomo-container">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Eyebrow, Heading, Image */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div>
              <p className="type-eyebrow mb-3">INDOMO</p>
              <h2
                id="indomo-intro-heading"
                className="type-section-h3 text-ink-primary"
              >
                Transparencia, confianza y visión a largo plazo
              </h2>
            </div>

            <Reveal direction="up">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-tint">
                <Image
                  src={MEDIA_ASSETS.home.introSection}
                  alt="Proyecto arquitectónico y desarrollo inmobiliario de INDOMO"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Right column: Copy + Dark RollingTextButton */}
          <div className="flex flex-col items-start justify-center gap-8 lg:col-span-6 lg:pt-16">
            <div className="type-body-lg space-y-6 text-ink-muted">
              <p>
                Creamos proyectos con alma, ubicados estratégicamente en el
                sureste de México, una de las zonas con mayor crecimiento y
                plusvalía del país.
              </p>
              <p>
                Transparencia, confianza y visión a largo plazo nos definen.
                Queremos acompañarte a construir un legado que trascienda
                generaciones.
              </p>
            </div>

            <RollingTextButton
              label="Descubre tu próxima inversión"
              variant="dark"
              href={null}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
