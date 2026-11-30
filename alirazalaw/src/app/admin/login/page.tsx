"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    setLoading(false);
    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Something went wrong.");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-6 pt-24">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <div className="font-display text-2xl">Ali Raza</div>
          <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
            Chambers Admin
          </div>
        </div>
        <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-panel-line bg-panel p-8">
          <div>
            <label className="mb-1.5 block text-xs text-stone">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-panel-line bg-ink px-3.5 py-2.5 text-sm text-white outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-stone">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-panel-line bg-ink px-3.5 py-2.5 text-sm text-white outline-none focus:border-gold"
            />
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gold px-4 py-2.5 text-sm font-medium text-ink transition-opacity disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
        <p className="mt-4 text-center text-xs text-stone/60">
          Seed credentials: admin@alirazalaw.pk / ChangeMe123!
        </p>
      </div>
    </main>
  );
}
