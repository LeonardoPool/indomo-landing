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
import { AsesoresForm } from "@/components/sections/AsesoresForm";
import { RollingTextButton } from "@/components/ui/RollingTextButton";

export const metadata: Metadata = {
  title: "Asesores",
  description:
    "Trabajamos con los mejores profesionales inmobiliarios de Mérida. Nuestros brokers son expertos comprometidos con encontrar el hogar perfecto.",
};

const ASESORES_VALUES = [
  {
    title: "Trato humano",
    description: "Cercanía y compromiso en cada paso.",
    Icon: HandshakeIcon,
  },
  {
    title: "Transparencia",
    description: "Decisiones claras, procesos honestos.",
    Icon: StarFourIcon,
  },
  {
    title: "Ubicaciones privilegiadas",
    description: "Crecemos donde México está creciendo.",
    Icon: MapPinAreaIcon,
  },
  {
    title: "Proyectos con ROI comprobable",
    description: "Cada desarrollo, una oportunidad tangible.",
    Icon: ProjectorScreenChartIcon,
  },
] as const;

export default function AsesoresPage() {
  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        {/* Hero */}
        <section aria-label="Brokers de confianza" className="pb-12 pt-2 lg:pb-16">
          <div className="indomo-container">
            <div className="relative flex h-[520px] flex-col justify-end overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-charcoal p-6 sm:h-[600px] sm:p-10 lg:h-[684px] lg:p-14">
              <Image
                src="https://framerusercontent.com/images/xFh6W9l14fiUS0D5iDUB1J4aWU.png?width=1408&height=768"
                alt="Equipo de asesores inmobiliarios INDOMO analizando inversiones"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1325px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="indomo-overlay-hero pointer-events-none absolute inset-0"
              />

              <div className="relative z-10 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h1 className="type-hero-h1 text-ink-inverse">
                    Brokers de confianza
                  </h1>
                </div>

                <div className="lg:col-span-5">
                  <p className="type-body-lg text-ink-inverse/95">
                    Trabajamos con los mejores profesionales inmobiliarios de
                    Mérida. Nuestros brokers son expertos comprometidos con
                    encontrar el hogar perfecto.
                  </p>
                  <div className="mt-6">
                    <RollingTextButton
                      label="Contactar"
                      href="#unete"
                      variant="light"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Beneficios para nuestros brokers asociados */}
        <section
          aria-labelledby="beneficios-heading"
          className="bg-surface-white py-12 lg:py-20"
        >
          <div className="indomo-container">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <Reveal direction="left" className="lg:col-span-5">
                <h2
                  id="beneficios-heading"
                  className="type-section-h3 text-ink-primary"
                >
                  Beneficios para nuestros brokers asociados
                </h2>
                <p className="type-body-lg mt-5 text-ink-muted">
                  Ofrecemos herramientas y recursos para potenciar tu trabajo
                  inmobiliario. Accede a material exclusivo y soporte
                  profesional.
                </p>
                <div className="mt-8">
                  <RollingTextButton
                    label="Envíanos un mensaje"
                    href="#unete"
                    variant="dark"
                  />
                </div>
              </Reveal>

              <Reveal direction="right" className="lg:col-span-7">
                <div className="relative h-[300px] overflow-hidden rounded-[var(--indomo-radius-card)] sm:h-[360px] lg:h-[400px]">
                  <Image
                    src="https://framerusercontent.com/images/RqmXISO3IpQjkZQOEsSAkbmZ4IQ.png?scale-down-to=1024&width=1408&height=768"
                    alt="Asesor inmobiliario asociado INDOMO"
                    fill
                    sizes="(max-width: 1024px) 100vw, 785px"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Valores */}
        <section
          aria-labelledby="asesores-valores-heading"
          className="indomo-section bg-surface-tint-soft"
        >
          <div className="indomo-container">
            <div className="mb-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <Reveal direction="left" className="lg:col-span-6">
                <p className="type-eyebrow mb-3">VALORES</p>
                <h2
                  id="asesores-valores-heading"
                  className="type-section-h3 text-ink-primary"
                >
                  Unimos experiencia en bienes raíces
                </h2>
              </Reveal>
              <Reveal direction="right" className="lg:col-span-6">
                <p className="type-body-lg text-ink-muted">
                  En Indomo Desarrollos creemos que una inversión sólida comienza
                  con principios firmes. Cada decisión, proyecto y relación se
                  guía por valores que reflejan quiénes somos.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ASESORES_VALUES.map((item, idx) => {
                const Icon = item.Icon;
                return (
                  <Reveal key={item.title} direction="up" delay={idx * 0.08}>
                    <article className="flex h-full min-h-[240px] flex-col justify-between rounded-[var(--indomo-radius-card)] border border-black/5 bg-surface-white p-8">
                      <Icon className="h-12 w-12 text-brand-primary" />
                      <div className="mt-10">
                        <h3 className="type-card-h5 text-ink-primary">
                          {item.title}
                        </h3>
                        <p className="type-body-lg mt-2 text-ink-muted">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Imagen intermedia de equipo */}
        <section aria-label="Equipo de brokers INDOMO" className="bg-surface-white py-12 lg:py-16">
          <div className="indomo-container">
            <Reveal direction="up">
              <div className="relative h-[280px] overflow-hidden rounded-[var(--indomo-radius-card)] sm:h-[380px] lg:h-[467px]">
                <Image
                  src="https://framerusercontent.com/images/iibx30zUTeRV7w6VdKmUGkYgM.webp?width=1024&height=1024"
                  alt="Equipo de profesionales inmobiliarios de INDOMO"
                  fill
                  sizes="(max-width: 1280px) 100vw, 1361px"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Únete y formulario */}
        <section
          id="unete"
          aria-labelledby="unete-heading"
          className="bg-surface-white pb-20 pt-8 lg:pb-28"
        >
          <div className="indomo-container">
            <Reveal direction="up" className="mx-auto mb-12 max-w-2xl text-center">
              <p className="type-eyebrow mb-3">ÚNETE</p>
              <h2 id="unete-heading" className="type-section-h3 text-ink-primary">
                Se parte de nuestro equipo
              </h2>
              <p className="type-body-lg mt-4 text-ink-muted">
                En Indomo nos importa el crecimiento de nuestra gente y de
                nuestro equipo, es por eso que nos gustaría escuchar más sobre ti.
                Aplica en la solicitud de abajo y nos pondremos en contacto
                contigo lo más pronto posible.
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.1}>
              <AsesoresForm />
            </Reveal>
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
