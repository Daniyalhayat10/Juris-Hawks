export default function PageHeader({
  label,
  title,
  intro,
}: {
  number?: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <header className="border-b border-line bg-paper-deep pt-32 pb-12 sm:pt-44 sm:pb-16 lg:pt-52">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <div className="label eyebrow">{label}</div>
        <h1 className="display mt-6 max-w-4xl text-[clamp(2.4rem,6vw,4.8rem)] text-ink">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-ink-soft sm:text-lg">{intro}</p>}
      </div>
    </header>
  );
}
