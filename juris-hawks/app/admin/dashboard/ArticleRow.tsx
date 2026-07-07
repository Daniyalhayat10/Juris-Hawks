"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import type { Article } from "@/lib/articles";

export function ArticleRow({ article }: { article: Article }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm(`Delete "${article.title}"? This cannot be undone.`)) return;
    setDeleting(true);
    const res = await fetch(`/api/articles/${article.id}`, { method: "DELETE" });
    setDeleting(false);
    if (res.ok) router.refresh();
    else alert("Could not delete this article.");
  }

  return (
    <tr className="border-t border-ink-900/10 bg-parchment-200 dark:border-parchment-200/10 dark:bg-ink-900">
      <td className="max-w-xs truncate px-5 py-3 font-medium">{article.title}</td>
      <td className="px-5 py-3 text-ink-900/60 dark:text-parchment-200/60">{article.category}</td>
      <td className="px-5 py-3 text-ink-900/60 dark:text-parchment-200/60">{article.publishedAt}</td>
      <td className="px-5 py-3">
        <div className="flex justify-end gap-2">
          <Link
            href={`/admin/dashboard/articles/${article.id}/edit`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-900/15 hover:border-brass dark:border-parchment-200/15"
            aria-label="Edit"
          >
            <Pencil size={14} />
          </Link>
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-900/15 text-maroon hover:border-maroon disabled:opacity-50 dark:border-parchment-200/15"
            aria-label="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </td>
    </tr>
  );
}
