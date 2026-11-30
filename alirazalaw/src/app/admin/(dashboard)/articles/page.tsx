import { db } from "@/db";
import { articles } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const rows = await db.select().from(articles).orderBy(desc(articles.publishedAt));
  return (
    <div>
      <h1 className="font-display text-3xl">Insights</h1>
      <p className="mt-1 text-sm text-stone">
        {rows.length} article(s). Full create/edit forms follow the same pattern as Practice Areas.
      </p>
      <div className="mt-8 space-y-3">
        {rows.map((r) => (
          <div key={r.id} className="rounded-xl border border-panel-line bg-panel p-5">
            <div className="font-medium">{r.title}</div>
            <div className="text-xs text-stone">{r.publishedAt} &middot; {r.readingTime}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
