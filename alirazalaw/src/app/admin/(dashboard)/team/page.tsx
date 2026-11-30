import { db } from "@/db";
import { teamMembers } from "@/db/schema";
import { asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export default async function AdminTeamPage() {
  const rows = await db.select().from(teamMembers).orderBy(asc(teamMembers.order));
  return (
    <div>
      <h1 className="font-display text-3xl">Team</h1>
      <p className="mt-1 text-sm text-muted">
        {rows.length} member(s). Full create/edit forms follow the same pattern as Practice Areas.
      </p>
      <div className="mt-8 space-y-3">
        {rows.map((r) => (
          <div key={r.id} className="rounded-xl border border-line bg-paper-deep p-5">
            <div className="font-medium">{r.name}</div>
            <div className="text-xs text-muted">{r.designation}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
