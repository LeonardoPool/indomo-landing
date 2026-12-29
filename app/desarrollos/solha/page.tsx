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
import { SOLHA_DEVELOPMENT } from "@/data/developments";

export const metadata: Metadata = {
  title: SOLHA_DEVELOPMENT.seo.title,
  description: SOLHA_DEVELOPMENT.seo.description,
};

export default function SolhaPage() {
  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        <DevelopmentHero hero={SOLHA_DEVELOPMENT.hero} />
        <DevelopmentFeatures
          identity={SOLHA_DEVELOPMENT.identity}
          featuresLayout={SOLHA_DEVELOPMENT.featuresLayout}
          features={SOLHA_DEVELOPMENT.features}
        />
        <DevelopmentGallery slides={SOLHA_DEVELOPMENT.gallery} />
        <DevelopmentPlusvalia plusvalia={SOLHA_DEVELOPMENT.plusvalia} />
        <DevelopmentRecommended projects={SOLHA_DEVELOPMENT.recommended} />
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
