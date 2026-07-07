import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import { isAdminAuthed } from "@/lib/auth";
import { getArticles } from "@/lib/articles";
import { ArticleRow } from "./ArticleRow";
import { LogoutButton } from "./LogoutButton";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  if (!isAdminAuthed()) redirect("/admin");
  const articles = await getArticles();

  return (
    <section className="min-h-[70vh] bg-parchment-200 px-5 py-12 dark:bg-ink-900 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold">Insights — Admin</h1>
            <p className="text-sm text-ink-900/60 dark:text-parchment-200/60">
              Add, edit or remove published articles.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/admin/dashboard/articles/new"
              className="flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-parchment-100 hover:bg-maroon dark:bg-brass dark:text-ink-900 dark:hover:bg-brass-light"
            >
              <Plus size={16} /> New article
            </Link>
            <LogoutButton />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-ink-900/10 dark:border-parchment-200/10">
          {articles.length === 0 ? (
            <p className="bg-parchment-100 p-6 text-sm text-ink-900/60 dark:bg-ink-800 dark:text-parchment-200/60">
              No articles yet. Create your first one.
            </p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-parchment-100 text-xs uppercase tracking-wide text-ink-900/50 dark:bg-ink-800 dark:text-parchment-200/50">
                <tr>
                  <th className="px-5 py-3 font-semibold">Title</th>
                  <th className="px-5 py-3 font-semibold">Category</th>
                  <th className="px-5 py-3 font-semibold">Published</th>
                  <th className="px-5 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((a) => (
                  <ArticleRow key={a.id} article={a} />
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  );
}
