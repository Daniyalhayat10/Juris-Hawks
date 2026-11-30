import { db } from "@/db";
import { practiceAreas } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import PracticeAreaFormFields from "@/components/admin/practice-area-form";

export default async function EditPracticeAreaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [row] = await db.select().from(practiceAreas).where(eq(practiceAreas.id, Number(id)));
  if (!row) notFound();

  return (
    <div>
      <h1 className="font-display text-3xl">Edit {row.name}</h1>
      <div className="mt-8">
        <PracticeAreaFormFields
          initial={{
            id: row.id,
            slug: row.slug,
            name: row.name,
            eyebrow: row.eyebrow,
            shortDescription: row.shortDescription,
            overview: row.overview,
            order: row.order,
            published: row.published,
          }}
        />
      </div>
    </div>
  );
}
