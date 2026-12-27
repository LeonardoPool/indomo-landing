import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { HOME_FAQS } from "@/data/faqs";

export function FaqSection() {
  return (
    <section
      id="preguntas-frecuentes"
      aria-labelledby="faq-heading"
      className="indomo-section bg-surface-white"
    >
      <div className="indomo-container">
        <div className="mx-auto max-w-[var(--indomo-cta-max)]">
          <h2 id="faq-heading" className="type-section-h3 mb-10 text-ink-primary lg:mb-14">
            Preguntas frecuentes
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </div>
    </section>
  );
}
