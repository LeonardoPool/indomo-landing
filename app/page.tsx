import { FooterReveal } from "@/components/animations/FooterReveal";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { WhatsappFloat } from "@/components/layout/WhatsappFloat";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroSection } from "@/components/sections/IntroSection";

export default function HomePage() {
  return (
    <>
      <Navbar variant="transparent" />
      <main className="relative z-10 bg-surface-white">
        <HeroSection />
        <IntroSection />
        <FeaturedProjectsSection />
        <CtaBannerSection />
        <FaqSection />
      </main>
      <FooterReveal>
        <Footer />
      </FooterReveal>
      <WhatsappFloat />
    </>
  );
}
