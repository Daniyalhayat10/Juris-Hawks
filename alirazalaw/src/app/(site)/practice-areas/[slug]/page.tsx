import { db } from "@/db";
import { practiceAreas } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/ui/page-header";

export const dynamic = "force-dynamic";

async function getArea(slug: string) {
  const [row] = await db.select().from(practiceAreas).where(eq(practiceAreas.slug, slug));
  return row;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = await getArea(slug);
  if (!area) return {};
  return { title: area.name, description: area.shortDescription };
}

export default async function PracticeAreaDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = await getArea(slug);
  if (!area || !area.published) notFound();

  const steps: string[] = JSON.parse(area.processSteps || "[]");
  const faqs: { q: string; a: string }[] = JSON.parse(area.faqs || "[]");
  const matters: string[] = JSON.parse(area.notableMatters || "[]");

  return (
    <main>
      <PageHeader
        number="02"
        label={area.eyebrow}
        title={area.name}
        intro={area.shortDescription}
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1240px] gap-16 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <aside className="lg:sticky lg:top-36 lg:self-start">
            <div className="label text-muted">Talk to us</div>
            <a href="tel:+923421000004" className="display mt-4 block text-3xl hover:text-accent">
              0342 1000004
            </a>
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full bg-accent px-6 py-3 text-[15px] font-medium text-paper transition-colors hover:bg-accent-deep"
            >
              Book a consultation
            </Link>
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-muted">
              This page is general information about the area of law. It is not
              advice on your case.
            </p>
          </aside>

          <div>
            <h2 className="display text-3xl sm:text-4xl">Overview</h2>
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-ink-soft">
              {area.overview.split("\n\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {steps.length > 0 && (
              <div className="mt-16">
                <h2 className="display text-3xl sm:text-4xl">How a case usually runs</h2>
                <ol className="mt-6 border-t border-ink/80">
                  {steps.map((s, i) => (
                    <li key={i} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-5">
                      <span className="label pt-1.5 text-accent">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[17px] leading-snug text-ink">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {matters.length > 0 && (
              <div className="mt-16">
                <h2 className="display text-3xl sm:text-4xl">Matters</h2>
                <ul className="mt-6 space-y-3 text-[17px] text-ink-soft">
                  {matters.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            )}

            {faqs.length > 0 && (
              <div className="mt-16">
                <h2 className="display text-3xl sm:text-4xl">Common questions</h2>
                <div className="mt-6 border-t border-ink/80">
                  {faqs.map((f, i) => (
                    <div key={i} className="border-b border-line py-6">
                      <div className="display text-2xl">{f.q}</div>
                      <p className="mt-3 max-w-2xl text-[16px] leading-relaxed text-ink-soft">{f.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
