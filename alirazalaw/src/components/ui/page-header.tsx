export default function PageHeader({
  number,
  label,
  title,
  intro,
}: {
  number: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <header className="border-b border-line pt-36 pb-14 sm:pt-44 sm:pb-20">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <div className="label flex items-center gap-4 text-muted">
          <span className="text-oxblood">{number}</span>
          <span className="h-px w-10 bg-line" />
          <span>{label}</span>
        </div>
        <h1 className="display mt-8 max-w-4xl text-[clamp(2.6rem,6.2vw,5.4rem)] text-ink">
          {title}
        </h1>
        {intro && (
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>
        )}
      </div>
    </header>
  );
}
