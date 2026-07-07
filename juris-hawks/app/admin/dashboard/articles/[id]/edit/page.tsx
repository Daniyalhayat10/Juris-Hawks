import { redirect } from "next/navigation";
import { notFound } from "next/navigation";
import { isAdminAuthed } from "@/lib/auth";
import { getArticleById } from "@/lib/articles";
import { ArticleForm } from "../../ArticleForm";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({ params }: { params: { id: string } }) {
  if (!isAdminAuthed()) redirect("/admin");
  const article = await getArticleById(params.id);
  if (!article) return notFound();

  return (
    <section className="min-h-[70vh] bg-parchment-200 px-5 py-12 dark:bg-ink-900 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 font-display text-2xl font-semibold">Edit Article</h1>
        <ArticleForm existing={article} />
      </div>
    </section>
  );
}
