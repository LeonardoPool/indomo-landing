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
import { MONARCA_DEVELOPMENT } from "@/data/developments";

export const metadata: Metadata = {
  title: MONARCA_DEVELOPMENT.seo.title,
  description: MONARCA_DEVELOPMENT.seo.description,
};

export default function MonarcaPage() {
  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        <DevelopmentHero hero={MONARCA_DEVELOPMENT.hero} />
        <DevelopmentFeatures
          identity={MONARCA_DEVELOPMENT.identity}
          featuresLayout={MONARCA_DEVELOPMENT.featuresLayout}
          features={MONARCA_DEVELOPMENT.features}
        />
        <DevelopmentGallery slides={MONARCA_DEVELOPMENT.gallery} />
        <DevelopmentPlusvalia plusvalia={MONARCA_DEVELOPMENT.plusvalia} />
        <DevelopmentRecommended projects={MONARCA_DEVELOPMENT.recommended} />
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
