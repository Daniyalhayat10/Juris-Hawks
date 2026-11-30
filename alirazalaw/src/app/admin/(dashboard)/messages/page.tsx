import { db } from "@/db";
import { contactSubmissions } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const rows = await db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt));

  return (
    <div>
      <h1 className="font-display text-3xl">Contact Messages</h1>
      <p className="mt-1 text-sm text-stone">{rows.length} total submissions</p>

      <div className="mt-8 space-y-3">
        {rows.length === 0 && (
          <div className="rounded-xl border border-panel-line bg-panel p-8 text-center text-sm text-stone">
            No messages yet. Submissions from the Contact page will appear here.
          </div>
        )}
        {rows.map((r) => (
          <div key={r.id} className="rounded-xl border border-panel-line bg-panel p-5">
            <div className="flex items-center justify-between">
              <div className="font-medium">{r.name}</div>
              <span className="rounded-full bg-emerald/20 px-2 py-0.5 text-xs text-emerald-bright">
                {r.status}
              </span>
            </div>
            <div className="mt-0.5 text-xs text-stone">
              {r.email} {r.phone ? `\u00b7 ${r.phone}` : ""} {r.practiceArea ? `\u00b7 ${r.practiceArea}` : ""}
            </div>
            <p className="mt-3 text-sm text-white/80">{r.message}</p>
            <div className="mt-3 text-xs text-stone/60">{r.createdAt}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
