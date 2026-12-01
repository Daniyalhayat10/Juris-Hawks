"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type PracticeAreaForm = {
  id?: number;
  slug: string;
  name: string;
  eyebrow: string;
  shortDescription: string;
  overview: string;
  order: number;
  published: boolean;
};

export default function PracticeAreaFormFields({
  initial,
}: {
  initial?: PracticeAreaForm;
}) {
  const router = useRouter();
  const [form, setForm] = useState<PracticeAreaForm>(
    initial || {
      slug: "",
      name: "",
      eyebrow: "Practice Area",
      shortDescription: "",
      overview: "",
      order: 0,
      published: true,
    }
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function set<K extends keyof PracticeAreaForm>(key: K, value: PracticeAreaForm[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const url = form.id ? `/api/admin/practice-areas/${form.id}` : "/api/admin/practice-areas";
    const method = form.id ? "PUT" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Failed to save.");
      return;
    }
    router.push("/admin/practice-areas");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-xs text-muted">Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className="w-full rounded-lg border border-line bg-paper-deep px-3.5 py-2.5 text-sm outline-none focus:border-accent"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-muted">Slug</label>
          <input
            required
            value={form.slug}
            onChange={(e) => set("slug", e.target.value)}
            className="w-full rounded-lg border border-line bg-paper-deep px-3.5 py-2.5 text-sm outline-none focus:border-accent"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs text-muted">Eyebrow</label>
        <input
          value={form.eyebrow}
          onChange={(e) => set("eyebrow", e.target.value)}
          className="w-full rounded-lg border border-line bg-paper-deep px-3.5 py-2.5 text-sm outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs text-muted">Short Description</label>
        <textarea
          required
          rows={2}
          value={form.shortDescription}
          onChange={(e) => set("shortDescription", e.target.value)}
          className="w-full rounded-lg border border-line bg-paper-deep px-3.5 py-2.5 text-sm outline-none focus:border-accent"
        />
      </div>

      <div>
        <label className="mb-1.5 block text-xs text-muted">Overview</label>
        <textarea
          required
          rows={6}
          value={form.overview}
          onChange={(e) => set("overview", e.target.value)}
          className="w-full rounded-lg border border-line bg-paper-deep px-3.5 py-2.5 text-sm outline-none focus:border-accent"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-xs text-muted">Order</label>
          <input
            type="number"
            value={form.order}
            onChange={(e) => set("order", Number(e.target.value))}
            className="w-full rounded-lg border border-line bg-paper-deep px-3.5 py-2.5 text-sm outline-none focus:border-accent"
          />
        </div>
        <div className="flex items-end gap-2 pb-2.5">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => set("published", e.target.checked)}
            className="h-4 w-4"
          />
          <label className="text-sm text-muted">Published</label>
        </div>
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-paper disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}
