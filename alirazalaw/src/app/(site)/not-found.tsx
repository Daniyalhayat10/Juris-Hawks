import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">404</div>
      <h1 className="mt-4 font-display text-5xl tracking-tight sm:text-6xl">
        This page isn&rsquo;t on the docket.
      </h1>
      <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved. Here&rsquo;s where
        you can go instead.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 font-sans text-sm font-medium text-ink"
        >
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full border border-panel-line px-6 py-3 font-sans text-sm text-white transition-colors hover:border-gold/50"
        >
          Contact Chambers <ArrowUpRight size={15} />
        </Link>
      </div>
    </main>
  );
}
