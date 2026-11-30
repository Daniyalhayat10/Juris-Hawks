import { db } from "@/db";
import { practiceAreas } from "@/db/schema";
import { asc } from "drizzle-orm";
import Link from "next/link";
import { Plus } from "lucide-react";
import DeleteButton from "./delete-button";

export const dynamic = "force-dynamic";

export default async function AdminPracticeAreasPage() {
  const rows = await db.select().from(practiceAreas).orderBy(asc(practiceAreas.order));

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl">Practice Areas</h1>
          <p className="mt-1 text-sm text-stone">{rows.length} total</p>
        </div>
        <Link
          href="/admin/practice-areas/new"
          className="flex items-center gap-1.5 rounded-lg bg-gold px-4 py-2 text-sm font-medium text-ink"
        >
          <Plus size={15} /> New
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-panel-line">
        <table className="w-full text-sm">
          <thead className="bg-panel text-left text-xs uppercase tracking-wider text-stone">
            <tr>
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Slug</th>
              <th className="px-5 py-3">Order</th>
              <th className="px-5 py-3">Published</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-panel-line">
            {rows.map((r) => (
              <tr key={r.id} className="bg-ink">
                <td className="px-5 py-3.5 font-medium">{r.name}</td>
                <td className="px-5 py-3.5 font-mono text-xs text-stone">{r.slug}</td>
                <td className="px-5 py-3.5 text-stone">{r.order}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      r.published ? "bg-emerald/20 text-emerald-bright" : "bg-stone/20 text-stone"
                    }`}
                  >
                    {r.published ? "Live" : "Draft"}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <div className="flex justify-end gap-3">
                    <Link href={`/admin/practice-areas/${r.id}/edit`} className="text-gold-bright hover:underline">
                      Edit
                    </Link>
                    <DeleteButton id={r.id} name={r.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
