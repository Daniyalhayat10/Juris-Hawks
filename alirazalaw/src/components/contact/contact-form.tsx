"use client";

import { useState } from "react";

const FIELD =
  "w-full border-0 border-b border-ink/30 bg-transparent px-0 py-3 text-[17px] text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-accent";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", practiceArea: "", message: "" });
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");

  function set<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("saving");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="border-t border-ink/80 pt-10">
        <h2 className="display text-4xl">Message received.</h2>
        <p className="mt-4 max-w-md text-lg text-ink-soft">
          Thank you. It has been sent to the office. If it is urgent, call 0342
          1000004.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border-t border-ink/80 pt-10">
      <h2 className="display text-3xl sm:text-4xl">Send a message</h2>
      <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <label className="block">
          <span className="label text-muted">Full name</span>
          <input
            required
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className={FIELD}
          />
        </label>
        <label className="block">
          <span className="label text-muted">Email</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            className={FIELD}
          />
        </label>
        <label className="block">
          <span className="label text-muted">Phone (optional)</span>
          <input
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={FIELD}
          />
        </label>
        <label className="block">
          <span className="label text-muted">Area of law (optional)</span>
          <input
            value={form.practiceArea}
            onChange={(e) => set("practiceArea", e.target.value)}
            placeholder="Criminal, corporate, cyber crime..."
            className={FIELD}
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="label text-muted">What happened</span>
          <textarea
            required
            rows={5}
            minLength={10}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            className={FIELD}
          />
        </label>
      </div>
      {status === "error" && (
        <p className="mt-6 text-[15px] text-accent">
          That did not go through. Check the form and try again, or call the office.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "saving"}
        className="mt-10 rounded-full bg-accent px-8 py-3.5 text-[15px] font-medium text-paper transition-colors hover:bg-accent-deep disabled:opacity-60"
      >
        {status === "saving" ? "Sending..." : "Send message"}
      </button>
      <p className="mt-5 max-w-md text-[13px] leading-relaxed text-muted">
        Do not send passwords or sensitive documents through this form. Sending a
        message does not make you a client.
      </p>
    </form>
  );
}
