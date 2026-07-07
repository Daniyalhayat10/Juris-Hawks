"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Article } from "@/lib/articles";

const categories = [
  "Criminal Law",
  "Cyber Crime",
  "Constitutional Law",
  "Federal Investigation",
  "Customs & Corporate",
  "Taxation & Banking",
  "Family Law",
  "Civil Law",
  "Arbitration & Mediation",
  "Firm News",
];

const coverOptions = [
  "/images/courtroom-art.jpg",
  "/images/press-clip-ihc.jpg",
  "/images/lecture-photo.jpg",
  "/images/office-desk.jpg",
  "/images/stock-consult.jpg",
];

export function ArticleForm({ existing }: { existing?: Article }) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: existing?.title || "",
    category: existing?.category || categories[0],
    excerpt: existing?.excerpt || "",
    body: existing?.body || "",
    coverImage: existing?.coverImage || coverOptions[0],
    author: existing?.author || "Ali Raza Rao",
    publishedAt: existing?.publishedAt || new Date().toISOString().slice(0, 10),
    readMinutes: existing?.readMinutes || 5,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const url = existing ? `/api/articles/${existing.id}` : "/api/articles";
    const method = existing ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setSaving(false);

    if (res.ok) {
      router.push("/admin/dashboard");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Could not save this article.");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-ink-900/15 bg-parchment-200 px-4 py-2.5 text-sm outline-none focus:border-brass dark:border-parchment-200/15 dark:bg-ink-900";
  const labelClass =
    "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-900/50 dark:text-parchment-200/50";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={labelClass}>Title</label>
        <input
          required
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
          className={inputClass}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Category</label>
          <select
            value={form.category}
            onChange={(e) => update("category", e.target.value)}
            className={inputClass}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Cover image</label>
          <select
            value={form.coverImage}
            onChange={(e) => update("coverImage", e.target.value)}
            className={inputClass}
          >
            {coverOptions.map((c) => (
              <option key={c} value={c}>
                {c.replace("/images/", "")}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass}>Excerpt (shown on the Insights list)</label>
        <textarea
          required
          rows={2}
          value={form.excerpt}
          onChange={(e) => update("excerpt", e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>Article body</label>
        <textarea
          required
          rows={12}
          value={form.body}
          onChange={(e) => update("body", e.target.value)}
          className={inputClass}
          placeholder="Separate paragraphs with a blank line."
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className={labelClass}>Author</label>
          <input
            value={form.author}
            onChange={(e) => update("author", e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Published date</label>
          <input
            type="date"
            value={form.publishedAt}
            onChange={(e) => update("publishedAt", e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Read minutes</label>
          <input
            type="number"
            min={1}
            value={form.readMinutes}
            onChange={(e) => update("readMinutes", Number(e.target.value))}
            className={inputClass}
          />
        </div>
      </div>

      {error && <p className="text-sm text-maroon dark:text-red-400">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="rounded-xl bg-ink-900 px-6 py-3 text-sm font-semibold text-parchment-100 transition hover:bg-maroon disabled:opacity-60 dark:bg-brass dark:text-ink-900 dark:hover:bg-brass-light"
      >
        {saving ? "Saving…" : existing ? "Save changes" : "Publish article"}
      </button>
    </form>
  );
}
