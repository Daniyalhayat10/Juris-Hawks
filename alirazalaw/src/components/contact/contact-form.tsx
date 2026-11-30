"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", practiceArea: "", message: "" });
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setStatus(res.ok ? "done" : "error");
  }

  if (status === "done") {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald/40 bg-emerald/10 px-8 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald/30">
          <Check size={22} className="text-emerald-bright" />
        </div>
        <h3 className="mt-5 font-display text-2xl">Message received</h3>
        <p className="mt-2 max-w-sm text-sm text-stone">
          Thank you. Your message has been sent directly to chambers. Expect a
          response within one to two business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-panel-line bg-panel p-8">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs text-stone">Full Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className="w-full rounded-lg border border-panel-line bg-ink px-3.5 py-2.5 text-sm outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-stone">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className="w-full rounded-lg border border-panel-line bg-ink px-3.5 py-2.5 text-sm outline-none focus:border-gold"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs text-stone">Phone (optional)</label>
          <input
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            className="w-full rounded-lg border border-panel-line bg-ink px-3.5 py-2.5 text-sm outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-stone">Practice Area</label>
          <input
            value={form.practiceArea}
            onChange={(e) => set("practiceArea", e.target.value)}
            placeholder="e.g. Constitutional Law"
            className="w-full rounded-lg border border-panel-line bg-ink px-3.5 py-2.5 text-sm outline-none focus:border-gold placeholder:text-stone/40"
          />
        </div>
      </div>
      <div>
        <label className="mb-1.5 block text-xs text-stone">Message</label>
        <textarea
          required
          rows={5}
          minLength={10}
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          className="w-full rounded-lg border border-panel-line bg-ink px-3.5 py-2.5 text-sm outline-none focus:border-gold"
        />
      </div>
      {status === "error" && (
        <p className="text-xs text-red-400">Something went wrong. Please check the form and try again.</p>
      )}
      <button
        type="submit"
        disabled={status === "saving"}
        className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink disabled:opacity-60"
      >
        {status === "saving" ? "Sending..." : "Send Message"}
        {status !== "saving" && <ArrowUpRight size={15} />}
      </button>
    </form>
  );
}
