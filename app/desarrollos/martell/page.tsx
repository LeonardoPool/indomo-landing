import type { Metadata } from "next";
import { FooterReveal } from "@/components/animations/FooterReveal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsappFloat } from "@/components/layout/WhatsappFloat";
import { DevelopmentFeatures } from "@/components/sections/development/DevelopmentFeatures";
import { DevelopmentGallery } from "@/components/sections/development/DevelopmentGallery";
import { DevelopmentHero } from "@/components/sections/development/DevelopmentHero";
import { DevelopmentPlusvalia } from "@/components/sections/development/DevelopmentPlusvalia";
import { DevelopmentRecommended } from "@/components/sections/development/DevelopmentRecommended";
import { MARTELL_DEVELOPMENT } from "@/data/developments";

export const metadata: Metadata = {
  title: MARTELL_DEVELOPMENT.seo.title,
  description: MARTELL_DEVELOPMENT.seo.description,
};

export default function MartellPage() {
  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        <DevelopmentHero hero={MARTELL_DEVELOPMENT.hero} />
        <DevelopmentFeatures
          identity={MARTELL_DEVELOPMENT.identity}
          featuresLayout={MARTELL_DEVELOPMENT.featuresLayout}
          features={MARTELL_DEVELOPMENT.features}
        />
        <DevelopmentGallery slides={MARTELL_DEVELOPMENT.gallery} />
        <DevelopmentPlusvalia plusvalia={MARTELL_DEVELOPMENT.plusvalia} />
        <DevelopmentRecommended projects={MARTELL_DEVELOPMENT.recommended} />
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
