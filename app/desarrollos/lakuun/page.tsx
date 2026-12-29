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
import { LAKUUN_DEVELOPMENT } from "@/data/developments";

export const metadata: Metadata = {
  title: LAKUUN_DEVELOPMENT.seo.title,
  description: LAKUUN_DEVELOPMENT.seo.description,
};

export default function LakuunPage() {
  return (
    <>
      <Navbar variant="solid" />
      <main className="relative z-10 bg-surface-white pt-20 lg:pt-[118px]">
        <DevelopmentHero hero={LAKUUN_DEVELOPMENT.hero} />
        <DevelopmentFeatures
          identity={LAKUUN_DEVELOPMENT.identity}
          featuresLayout={LAKUUN_DEVELOPMENT.featuresLayout}
          features={LAKUUN_DEVELOPMENT.features}
        />
        <DevelopmentGallery slides={LAKUUN_DEVELOPMENT.gallery} />
        <DevelopmentPlusvalia plusvalia={LAKUUN_DEVELOPMENT.plusvalia} />
        <DevelopmentRecommended projects={LAKUUN_DEVELOPMENT.recommended} />
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
