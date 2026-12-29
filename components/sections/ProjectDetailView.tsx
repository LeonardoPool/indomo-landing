import Image from "next/image";
import Link from "next/link";
import { FooterReveal } from "@/components/animations/FooterReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsappFloat } from "@/components/layout/WhatsappFloat";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { RollingTextButton } from "@/components/ui/RollingTextButton";
import type { ProjectItem } from "@/data/projects";

export interface ProjectDetailViewProps {
  project: ProjectItem;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        <section
          aria-labelledby="project-detail-heading"
          className="bg-surface-white py-6 lg:py-10"
        >
          <div className="indomo-container">
            <div className="mb-6">
              <Link
                href="/desarrollos"
                className="indomo-focus-ring inline-flex items-center gap-2 rounded-sm text-sm font-medium text-ink-muted transition-colors hover:text-ink-primary"
              >
                <span aria-hidden="true">←</span>
                <span>Volver a desarrollos</span>
              </Link>
            </div>

            <div className="relative flex min-h-[460px] w-full items-end overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-charcoal p-6 sm:p-10 lg:min-h-[600px] lg:p-12">
              <Image
                src={project.imageUrl}
                alt={project.imageAlt}
                fill
                priority
                sizes="(max-width: 1440px) 100vw, 1340px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="indomo-overlay-card pointer-events-none absolute inset-x-0 bottom-0 h-[320px]"
              />

              <div className="relative z-10 flex w-full flex-col justify-between gap-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <span className="mb-4 inline-flex items-center rounded-[var(--indomo-radius-pill)] bg-surface-white px-4 py-1.5 text-sm font-medium text-ink-primary">
                    {project.badge}
                  </span>
                  <h1
                    id="project-detail-heading"
                    className="type-hero-h1 text-ink-inverse"
                  >
                    {project.title}
                  </h1>
                  {project.description ? (
                    <p className="type-body-lg mt-4 text-ink-inverse/90">
                      {project.description}
                    </p>
                  ) : null}
                </div>

                {project.lotsCount ? (
                  <div className="shrink-0 text-left lg:text-right">
                    <p className="text-base font-medium text-ink-inverse/90">
                      {project.lotsLabel ?? "Lotes"}
                    </p>
                    <p className="type-hero-h1 text-ink-inverse">
                      {project.lotsCount}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <section className="indomo-section bg-surface-tint-soft">
          <div className="indomo-container">
            <Reveal direction="up">
              <div className="flex flex-col items-start justify-between gap-6 rounded-[var(--indomo-radius-card)] bg-surface-white p-8 sm:p-10 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="type-eyebrow mb-2">INFORMACIÓN DEL PROYECTO</p>
                  <h2 className="type-section-h3 text-ink-primary">
                    {project.title}
                  </h2>
                  {project.description ? (
                    <p className="type-body-lg mt-3 text-ink-muted">
                      {project.description}
                    </p>
                  ) : null}
                </div>

                <div className="shrink-0">
                  <RollingTextButton
                    label="Cotizar"
                    variant="dark"
                    href={null}
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <CtaBannerSection />
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
