import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FooterReveal } from "@/components/animations/FooterReveal";
import { Reveal } from "@/components/animations/Reveal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsappFloat } from "@/components/layout/WhatsappFloat";
import { NOTICIAS_ARTICLES } from "@/data/noticias";

export function generateStaticParams() {
  return NOTICIAS_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = NOTICIAS_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Artículo no encontrado" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function NoticiaArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = NOTICIAS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = NOTICIAS_ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        <article className="pb-16 pt-2 lg:pb-24">
          <div className="indomo-container">
            {/* Hero image */}
            <div className="relative h-[280px] w-full overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-charcoal sm:h-[420px] lg:h-[600px]">
              <Image
                src={article.heroImageUrl}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1325px"
                className="object-cover"
              />
            </div>

            {/* Breadcrumb & Title */}
            <div className="mx-auto mt-10 max-w-4xl">
              <nav
                aria-label="Ruta de navegación"
                className="flex flex-wrap items-center gap-2 text-base text-ink-muted"
              >
                <Link
                  href="/noticias"
                  className="indomo-focus-ring rounded transition-colors hover:text-ink-primary"
                >
                  Noticias
                </Link>
                <span aria-hidden="true">&gt;</span>
                <span className="text-ink-primary">{article.title}</span>
              </nav>

              <h1 className="type-section-h3 mt-4 text-ink-primary">
                {article.title}
              </h1>

              {/* Editorial content */}
              <div className="mt-8 space-y-6">
                {article.sections.map((section, idx) => (
                  <div key={idx} className="space-y-3">
                    {section.heading ? (
                      section.headingLevel === "h5" ? (
                        <h3 className="type-card-h5 pt-2 text-ink-primary">
                          {section.heading}
                        </h3>
                      ) : section.headingLevel === "h4" ? (
                        <h2 className="text-2xl font-semibold leading-[1.3] text-ink-primary pt-2">
                          {section.heading}
                        </h2>
                      ) : (
                        <h2 className="type-section-h3 pt-2 text-ink-primary">
                          {section.heading}
                        </h2>
                      )
                    ) : null}

                    {section.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="type-body-lg leading-[1.7] text-ink-muted"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              {/* Gallery */}
              {article.gallery.length > 0 ? (
                <section aria-label="Galería del artículo" className="mt-12">
                  <h2 className="type-card-h5 mb-5 text-ink-primary">Gallery</h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {article.gallery.slice(0, 2).map((imgUrl, gIdx) => (
                      <div
                        key={imgUrl}
                        className="relative h-[220px] overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-tint-soft sm:h-[242px]"
                      >
                        <Image
                          src={imgUrl}
                          alt={`${article.title} — imagen ${gIdx + 1}`}
                          fill
                          sizes="(max-width: 640px) 100vw, 524px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  {article.gallery[2] ? (
                    <div className="relative mt-4 h-[300px] overflow-hidden rounded-[var(--indomo-radius-card)] bg-surface-tint-soft sm:h-[420px] lg:h-[500px]">
                      <Image
                        src={article.gallery[2]}
                        alt={`${article.title} — imagen 3`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 785px"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </section>
              ) : null}
            </div>

            {/* Artículos relacionados */}
            <section
              aria-labelledby="relacionados-heading"
              className="mt-16 border-t border-black/10 pt-14 lg:mt-20"
            >
              <Reveal direction="up">
                <h2
                  id="relacionados-heading"
                  className="type-section-h3 mb-8 text-center text-ink-primary"
                >
                  Explora nuestros artículos relacionados
                </h2>
              </Reveal>

              <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/noticias/collection/${rel.slug}`}
                    className="indomo-focus-ring group flex flex-col overflow-hidden rounded-[var(--indomo-radius-card)] border border-black/10 bg-surface-white transition-shadow duration-300 hover:shadow-md"
                  >
                    <div className="relative h-[200px] w-full overflow-hidden bg-surface-tint-soft">
                      <Image
                        src={rel.cardImageUrl}
                        alt={rel.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 426px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="type-card-h5 text-ink-primary">
                          {rel.title}
                        </h3>
                        <p className="mt-3 text-base font-medium leading-[1.6] text-ink-muted">
                          {rel.excerpt}
                        </p>
                      </div>
                      <span className="mt-6 inline-flex items-center gap-2 text-base font-normal text-ink-primary transition-transform duration-300 group-hover:translate-x-1">
                        Leer artículo <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </article>
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
