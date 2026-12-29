import type { Metadata } from "next";
import Image from "next/image";
import { FooterReveal } from "@/components/animations/FooterReveal";
import { Reveal } from "@/components/animations/Reveal";
import {
  HandshakeIcon,
  MapPinAreaIcon,
  ProjectorScreenChartIcon,
  StarFourIcon,
} from "@/components/icons/IndomoIcons";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsappFloat } from "@/components/layout/WhatsappFloat";
import { RollingTextButton } from "@/components/ui/RollingTextButton";
import { NOSOTROS_STATS, NOSOTROS_VALUES, type ValueCardItem } from "@/data/nosotros";
import { MEDIA_ASSETS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Una empresa familiar con visión humana. Conoce la historia, valores y experiencia de Indomo Desarrollos.",
};

function renderValueIcon(icon: ValueCardItem["icon"]) {
  switch (icon) {
    case "handshake":
      return <HandshakeIcon className="h-8 w-8 text-brand-primary" />;
    case "star":
      return <StarFourIcon className="h-8 w-8 text-brand-primary" />;
    case "map":
      return <MapPinAreaIcon className="h-8 w-8 text-brand-primary" />;
    case "chart":
      return <ProjectorScreenChartIcon className="h-8 w-8 text-brand-primary" />;
  }
}

export default function NosotrosPage() {
  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        {/* 1. Hero */}
        <section
          aria-labelledby="nosotros-hero-heading"
          className="bg-surface-white py-6 lg:py-10"
        >
          <div className="indomo-container">
            <div className="relative flex min-h-[480px] w-full items-end overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-charcoal p-6 sm:p-10 lg:min-h-[640px] lg:p-12">
              <Image
                src={MEDIA_ASSETS.nosotros.heroImage}
                alt="Equipo y visión humana de INDOMO Desarrollos"
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1340px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-black/25"
              />
              <div
                aria-hidden="true"
                className="indomo-overlay-card pointer-events-none absolute inset-x-0 bottom-0 h-[417px]"
              />

              <div className="relative z-10 grid w-full grid-cols-1 items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h1
                    id="nosotros-hero-heading"
                    className="type-hero-h1 text-ink-inverse"
                  >
                    Una empresa familiar con visión humana.
                  </h1>
                </div>

                <div className="flex flex-col items-start gap-6 lg:col-span-5">
                  <p className="type-body text-ink-inverse">
                    Nacimos con la convicción de que invertir en tierra debe
                    sentirse tan bien como crecer en ella.
                  </p>
                  <RollingTextButton
                    label="Descubre tu próxima inversión"
                    variant="light"
                    href={null}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Presentación institucional */}
        <section
          aria-labelledby="nosotros-intro-heading"
          className="indomo-section bg-surface-white"
        >
          <div className="indomo-container">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="flex flex-col gap-6 lg:col-span-6">
                <h2
                  id="nosotros-intro-heading"
                  className="type-section-h3 text-ink-primary"
                >
                  Unimos experiencia en bienes raíces
                </h2>
                <div className="type-body-lg space-y-6 text-ink-muted">
                  <p>
                    En Indomo Desarrollos unimos experiencia en bienes raíces,
                    visión estratégica y trato humano para crear proyectos que
                    inspiren confianza y generen valor real.
                  </p>
                  <p>
                    <strong className="font-semibold text-ink-primary">
                      Nos importa más que tu inversión crezca:
                    </strong>{" "}
                    nos importa que te sientas parte de algo sólido, genuino y
                    con propósito.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <Reveal direction="up">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-tint">
                    <Image
                      src={MEDIA_ASSETS.nosotros.experienceImage}
                      alt="Experiencia inmobiliaria en el sureste de México"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Sección de Valores */}
        <section
          aria-labelledby="nosotros-values-heading"
          className="indomo-section bg-surface-tint"
        >
          <div className="indomo-container">
            <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="type-eyebrow mb-3">VALORES</p>
                <h2
                  id="nosotros-values-heading"
                  className="type-section-h3 text-ink-primary"
                >
                  Unimos experiencia en bienes raíces
                </h2>
              </div>
              <p className="type-body text-ink-muted lg:col-span-5">
                En Indomo Desarrollos creemos que una inversión sólida comienza
                con principios firmes. Cada decisión, proyecto y relación se
                guía por valores que reflejan quiénes somos.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {NOSOTROS_VALUES.map((item) => (
                <Reveal key={item.id} direction={item.revealDirection}>
                  <article className="flex min-h-[250px] flex-col justify-between rounded-[var(--indomo-radius-control)] bg-surface-white p-6 lg:h-[270px]">
                    <div>{renderValueIcon(item.icon)}</div>
                    <div>
                      <h3 className="text-xl font-medium text-ink-primary">
                        {item.title}
                      </h3>
                      <p className="type-body mt-2 text-ink-muted">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Imagen intermedia */}
        <section aria-label="Visión INDOMO" className="bg-surface-white py-12">
          <div className="indomo-container">
            <div className="relative aspect-square max-h-[540px] w-full overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-tint">
              <Image
                src={MEDIA_ASSETS.nosotros.ctaImage}
                alt="Identidad y arquitectura de proyectos INDOMO"
                fill
                sizes="(max-width: 1440px) 100vw, 1340px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* 5. Sección de Cifras */}
        <section
          aria-labelledby="nosotros-stats-heading"
          className="indomo-section bg-surface-white"
        >
          <div className="indomo-container">
            <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="type-eyebrow mb-3">DATOS</p>
                <h2
                  id="nosotros-stats-heading"
                  className="type-section-h3 text-ink-primary"
                >
                  Nuestra experiencia en cifras
                </h2>
              </div>
              <p className="type-body text-ink-muted lg:col-span-5">
                Durante más de 10 años, hemos acompañado a nuestros clientes en
                el crecimiento de sus inversiones, creando proyectos
                inmobiliarios que reflejan confianza, visión y experiencia.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {NOSOTROS_STATS.map((stat) => (
                <article
                  key={stat.id}
                  className="flex min-h-[240px] flex-col justify-between rounded-[var(--indomo-radius-control)] border border-black/5 bg-surface-white p-6 lg:h-[270px]"
                >
                  <h3 className="text-lg font-medium text-ink-primary">
                    {stat.label}
                  </h3>
                  <div>
                    <p
                      className="type-counter text-ink-strong"
                      title={
                        stat.pendingValidation
                          ? "Cifra pendiente de validación respecto a la exportación original"
                          : undefined
                      }
                    >
                      {stat.value}
                    </p>
                    <p className="type-body mt-3 text-ink-muted">
                      {stat.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
