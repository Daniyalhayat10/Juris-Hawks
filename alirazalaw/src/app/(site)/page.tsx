import { db } from "@/db";
import { practiceAreas, testimonials, trustMetrics } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import Hero from "@/components/home/hero";
import TrustMetrics from "@/components/home/trust-metrics";
import PracticeAreasGrid from "@/components/home/practice-areas-grid";
import AboutTeaser from "@/components/home/about-teaser";
import TestimonialsSection from "@/components/home/testimonials";
import { ContactCTA, QuickCourtAccess } from "@/components/home/cta-sections";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [areas, metrics, testimonialRows] = await Promise.all([
    db
      .select()
      .from(practiceAreas)
      .where(eq(practiceAreas.published, true))
      .orderBy(asc(practiceAreas.order))
      .limit(8),
    db.select().from(trustMetrics).orderBy(asc(trustMetrics.order)),
    db.select().from(testimonials).orderBy(asc(testimonials.order)),
  ]);

  return (
    <main>
      <Hero />
      <TrustMetrics metrics={metrics} />
      <PracticeAreasGrid areas={areas} />
      <AboutTeaser />
      <TestimonialsSection items={testimonialRows} />
      <QuickCourtAccess />
      <ContactCTA />
    </main>
  );
}
