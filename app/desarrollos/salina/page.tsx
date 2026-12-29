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
import { SALINA_DEVELOPMENT } from "@/data/developments";

export const metadata: Metadata = {
  title: SALINA_DEVELOPMENT.seo.title,
  description: SALINA_DEVELOPMENT.seo.description,
};

export default function SalinaPage() {
  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        <DevelopmentHero hero={SALINA_DEVELOPMENT.hero} />
        <DevelopmentFeatures
          identity={SALINA_DEVELOPMENT.identity}
          featuresLayout={SALINA_DEVELOPMENT.featuresLayout}
          features={SALINA_DEVELOPMENT.features}
        />
        <DevelopmentGallery slides={SALINA_DEVELOPMENT.gallery} />
        <DevelopmentPlusvalia plusvalia={SALINA_DEVELOPMENT.plusvalia} />
        <DevelopmentRecommended projects={SALINA_DEVELOPMENT.recommended} />
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
