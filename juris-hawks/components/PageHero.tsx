import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="grain relative border-b border-ink-900/10 bg-parchment-200 py-16 dark:border-parchment-200/10 dark:bg-ink-900 lg:py-20">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <Reveal>
          <p className="case-caption mb-4 font-mono text-xs uppercase text-brass-dark dark:text-brass-light">
            {eyebrow}
          </p>
          <h1 className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-900/70 dark:text-parchment-200/70">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
