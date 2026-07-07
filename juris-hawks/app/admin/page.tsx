"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    setLoading(false);
    if (res.ok) {
      router.push("/admin/dashboard");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Something went wrong.");
    }
  }

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-parchment-200 px-5 py-16 dark:bg-ink-900">
      <div className="w-full max-w-sm rounded-2xl border border-ink-900/10 bg-parchment-100 p-8 dark:border-parchment-200/10 dark:bg-ink-800">
        <div className="mb-6 flex flex-col items-center text-center">
          <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-brass/15 text-brass-dark dark:text-brass-light">
            <Lock size={18} />
          </span>
          <h1 className="font-display text-xl font-semibold">Admin sign in</h1>
          <p className="mt-1 text-sm text-ink-900/60 dark:text-parchment-200/60">
            Manage Juris Hawks Insights articles.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="password" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-900/50 dark:text-parchment-200/50">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-ink-900/15 bg-parchment-200 px-4 py-2.5 text-sm outline-none focus:border-brass dark:border-parchment-200/15 dark:bg-ink-900"
            />
          </div>

          {error && <p className="text-sm text-maroon dark:text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-ink-900 px-4 py-3 text-sm font-semibold text-parchment-100 transition hover:bg-maroon disabled:opacity-60 dark:bg-brass dark:text-ink-900 dark:hover:bg-brass-light"
          >
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </section>
  );
}
