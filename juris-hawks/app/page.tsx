import { Hero } from "@/components/Hero";
import { QuickCourtAccess } from "@/components/QuickCourtAccess";
import { LegalLandscape } from "@/components/LegalLandscape";
import { PracticeAreasSection } from "@/components/PracticeAreasSection";
import { MediaUpdates } from "@/components/MediaUpdates";
import { NotableOutcomes } from "@/components/NotableOutcomes";
import { AboutTeaser } from "@/components/AboutTeaser";
import { TeamTeaser } from "@/components/TeamTeaser";
import { Testimonials } from "@/components/Testimonials";
import { CTASection } from "@/components/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickCourtAccess />
      <LegalLandscape />
      <PracticeAreasSection />
      <MediaUpdates />
      <NotableOutcomes />
      <AboutTeaser />
      <TeamTeaser />
      <Testimonials />
      <CTASection />
    </>
  );
}
