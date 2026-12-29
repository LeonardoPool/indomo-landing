import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FooterReveal } from "@/components/animations/FooterReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsappFloat } from "@/components/layout/WhatsappFloat";
import { CATALOG_PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Desarrollos",
  description:
    "Nuestros desarrollos están cuidadosamente seleccionados para ofrecerte una combinación perfecta entre naturaleza, conectividad y crecimiento.",
};

export default function DesarrollosPage() {
  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        {/* Encabezado editorial centrado fiel a Framer */}
        <section
          aria-labelledby="desarrollos-heading"
          className="bg-surface-white px-5 pb-14 pt-12 text-center sm:px-8 lg:pb-20 lg:pt-16"
        >
          <div className="mx-auto max-w-3xl">
            <Reveal direction="up">
              <h1
                id="desarrollos-heading"
                className="type-section-h3 text-ink-primary"
              >
                Transparencia, confianza y visión a largo plazo
              </h1>
            </Reveal>
            <Reveal direction="up" delay={0.08}>
              <p className="type-body-lg mx-auto mt-6 max-w-2xl text-ink-muted">
                Nuestros desarrollos están cuidadosamente seleccionados para
                ofrecerte una combinación perfecta entre naturaleza, conectividad y
                crecimiento. Cada terreno representa una oportunidad real de
                plusvalía, seguridad y expansión.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Catálogo de los 7 desarrollos en formato full-bleed apilado */}
        <section aria-label="Catálogo de desarrollos" className="flex flex-col">
          {CATALOG_PROJECTS.map((project) => {
            const inner = (
              <article className="group relative flex h-[540px] w-full flex-col items-center justify-center overflow-hidden bg-surface-charcoal px-6 text-center sm:h-[680px] lg:h-[900px]">
                <Image
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  fill
                  sizes="100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/25"
                />

                <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
                  <span className="inline-flex items-center rounded-[var(--indomo-radius-pill)] bg-surface-white px-4 py-1.5 text-sm font-medium leading-[1.4] text-ink-primary">
                    {project.badge}
                  </span>

                  <h2 className="type-hero-h1 mt-8 text-ink-inverse">
                    {project.title}
                  </h2>

                  {project.description ? (
                    <p className="mt-4 max-w-xl text-lg font-medium leading-[1.45] text-ink-inverse/95 sm:text-2xl">
                      {project.description}
                    </p>
                  ) : null}

                  {project.href && project.ctaLabel ? (
                    <span className="mt-10 inline-flex items-center gap-2 text-lg font-normal text-ink-inverse transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                      {project.ctaLabel}
                      <span aria-hidden="true">→</span>
                    </span>
                  ) : null}
                </div>
              </article>
            );

            if (project.href) {
              return (
                <Link
                  key={project.id}
                  href={project.href}
                  className="indomo-focus-ring block w-full"
                >
                  {inner}
                </Link>
              );
            }

            return (
              <div key={project.id} className="w-full">
                {inner}
              </div>
            );
          })}
        </section>
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
