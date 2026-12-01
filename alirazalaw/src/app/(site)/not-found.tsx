import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] items-center pt-36">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <div className="label text-accent">404</div>
        <h1 className="display mt-6 text-[clamp(3rem,8vw,7rem)]">
          That page is not here.
        </h1>
        <p className="mt-6 max-w-md text-lg text-ink-soft">
          It may have moved, or the link may be wrong.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/"
            className="rounded-full bg-accent px-7 py-3.5 text-[15px] font-medium text-paper transition-colors hover:bg-accent-deep"
          >
            Go to the home page
          </Link>
          <Link
            href="/contact"
            className="border border-ink/30 px-7 py-3.5 text-[15px] transition-colors hover:border-ink"
          >
            Contact
          </Link>
        </div>
      </div>
    </main>
  );
}
