import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/lib/auth";
import { ArticleForm } from "../ArticleForm";

export default function NewArticlePage() {
  if (!isAdminAuthed()) redirect("/admin");

  return (
    <section className="min-h-[70vh] bg-parchment-200 px-5 py-12 dark:bg-ink-900 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 font-display text-2xl font-semibold">New Article</h1>
        <ArticleForm />
      </div>
    </section>
  );
}
