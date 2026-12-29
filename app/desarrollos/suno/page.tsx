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
import { SUNO_DEVELOPMENT } from "@/data/developments";

export const metadata: Metadata = {
  title: SUNO_DEVELOPMENT.seo.title,
  description: SUNO_DEVELOPMENT.seo.description,
};

export default function SunoPage() {
  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        <DevelopmentHero hero={SUNO_DEVELOPMENT.hero} />
        <DevelopmentFeatures
          identity={SUNO_DEVELOPMENT.identity}
          featuresLayout={SUNO_DEVELOPMENT.featuresLayout}
          features={SUNO_DEVELOPMENT.features}
        />
        <DevelopmentGallery slides={SUNO_DEVELOPMENT.gallery} />
        <DevelopmentPlusvalia plusvalia={SUNO_DEVELOPMENT.plusvalia} />
        <DevelopmentRecommended projects={SUNO_DEVELOPMENT.recommended} />
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
