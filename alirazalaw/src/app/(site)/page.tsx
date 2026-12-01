import { db } from "@/db";
import { practiceAreas } from "@/db/schema";
import { asc, eq } from "drizzle-orm";
import Hero from "@/components/home/hero";
import Intro from "@/components/home/intro";
import PracticeList from "@/components/home/practice-list";
import MediaWall from "@/components/home/media-wall";
import Lecture from "@/components/home/lecture";
import BringList from "@/components/home/bring-list";
import Courts from "@/components/home/courts";
import Ticker from "@/components/ui/ticker";
import Landscape from "@/components/home/landscape";
import Cyber from "@/components/home/cyber";
import Updates from "@/components/home/updates";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const areas = await db
    .select()
    .from(practiceAreas)
    .where(eq(practiceAreas.published, true))
    .orderBy(asc(practiceAreas.order));

  return (
    <main>
      <Hero />
      <Ticker />
      <Courts />
      <Landscape />
      <PracticeList areas={areas} />
      <Cyber />
      <Updates />
      <MediaWall />
      <Intro />
      <Lecture />
      <BringList />
    </main>
  );
}
