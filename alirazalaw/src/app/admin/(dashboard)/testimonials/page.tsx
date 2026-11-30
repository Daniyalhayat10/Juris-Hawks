import { db } from "@/db";
import { testimonials } from "@/db/schema";
import { asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const rows = await db.select().from(testimonials).orderBy(asc(testimonials.order));
  return (
    <div>
      <h1 className="font-display text-3xl">Testimonials</h1>
      <p className="mt-1 text-sm text-stone">
        {rows.length} testimonial(s). Full create/edit forms follow the same pattern as Practice Areas.
      </p>
      <div className="mt-8 space-y-3">
        {rows.map((r) => (
          <div key={r.id} className="rounded-xl border border-panel-line bg-panel p-5">
            <div className="font-medium">{r.name}</div>
            <div className="text-xs text-stone">{r.role} &middot; {r.caseType}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
