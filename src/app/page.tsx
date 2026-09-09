import ContactSection from "@/components/ContactSection";
import DigitalTransformation from "@/components/DigitalTransformation";
import FaqSection from "@/components/FaqSection";
import FooterBanner from "@/components/FooterBanner";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IndustriesSection from "@/components/IndustriesSection";
import PhasesSection from "@/components/PhasesSection";
import ShowcaseGallery from "@/components/ShowcaseGallery";
import SpecialitiesSection from "@/components/SpecialitiesSection";

/**
 * Homepage section flow (retail path):
 * Entrance → Window → Proof → Offer → Process → Belief → Help → Soft CTA → Checkout
 *
 * Previous order backed up at:
 * backups/homepage-flow-2026-09-09/page.tsx
 */
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <div data-header-section>
          <Hero />
        </div>
        <div data-header-section>
          <ShowcaseGallery />
        </div>
        <div data-header-section id="case-studies">
          <IndustriesSection />
        </div>
        <div data-header-section>
          <SpecialitiesSection />
        </div>
        <div data-header-section>
          <PhasesSection />
        </div>
        <div data-header-section>
          <DigitalTransformation />
        </div>
        <div data-header-section>
          <FaqSection />
        </div>
        <div data-header-section>
          <FooterBanner />
        </div>
        <div data-header-section>
          <ContactSection />
        </div>
      </main>
    </>
  );
}
