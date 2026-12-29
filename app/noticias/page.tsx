import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FooterReveal } from "@/components/animations/FooterReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsappFloat } from "@/components/layout/WhatsappFloat";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { NOTICIAS_ARTICLES } from "@/data/noticias";

export const metadata: Metadata = {
  title: "Noticias",
  description:
    "Aquí compartimos noticias, tendencias y consejos sobre inversión en bienes raíces, crecimiento urbano y el futuro del sureste mexicano.",
};

export default function NoticiasPage() {
  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        {/* Encabezado editorial */}
        <section
          aria-labelledby="noticias-heading"
          className="bg-surface-white pb-12 pt-10 lg:pb-16 lg:pt-14"
        >
          <div className="indomo-container">
            <Reveal direction="up" className="mx-auto max-w-2xl text-center">
              <p className="type-eyebrow mb-3">INDOMO</p>
              <h1
                id="noticias-heading"
                className="type-section-h3 text-ink-primary"
              >
                Actualízate, inspírate, invierte con conocimiento.
              </h1>
              <p className="type-body-lg mt-5 text-ink-muted">
                Aquí compartimos noticias, tendencias y consejos sobre inversión
                en bienes raíces, crecimiento urbano y el futuro del sureste
                mexicano. Porque creemos que una inversión informada, es una
                inversión más sólida.
              </p>
            </Reveal>

            {/* Grid de 3 artículos */}
            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {NOTICIAS_ARTICLES.map((article, index) => (
                <Reveal
                  key={article.slug}
                  direction="up"
                  delay={index * 0.08}
                >
                  <Link
                    href={`/noticias/collection/${article.slug}`}
                    className="indomo-focus-ring group flex h-full flex-col overflow-hidden rounded-[var(--indomo-radius-card)] border border-black/10 bg-surface-white transition-shadow duration-300 hover:shadow-md"
                  >
                    <div className="relative h-[200px] w-full overflow-hidden bg-surface-tint-soft">
                      <Image
                        src={article.cardImageUrl}
                        alt={article.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 426px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h2 className="type-card-h5 text-ink-primary">
                          {article.title}
                        </h2>
                        <p className="mt-3 text-base font-medium leading-[1.6] text-ink-muted">
                          {article.excerpt}
                        </p>
                      </div>
                      <span className="mt-6 inline-flex items-center gap-2 text-base font-normal text-ink-primary transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none">
                        Leer artículo <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Banner CTA final */}
        <CtaBannerSection />
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
