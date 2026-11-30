import Reveal from "@/components/ui/reveal";

const COURTS = [
  { name: "Islamabad High Court", href: "https://ihc.gov.pk/" },
  { name: "Lahore High Court", href: "https://lhc.gov.pk/" },
  { name: "Sindh High Court", href: "https://sindhhighcourt.gov.pk/" },
  { name: "Peshawar High Court", href: "https://peshawarhighcourt.gov.pk/" },
];

export default function Courts() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <Reveal>
          <div className="label flex items-center gap-4 text-muted">
            <span className="text-oxblood">06</span>
            <span className="h-px w-10 bg-line" />
            <span>Court websites</span>
          </div>
        </Reveal>
        <div className="mt-10 grid border-t border-ink/80 sm:grid-cols-2 lg:grid-cols-4">
          {COURTS.map((c) => (
            <a
              key={c.name}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 border-b border-line py-6 pr-6 transition-colors hover:text-oxblood lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
            >
              <span className="display text-2xl">{c.name}</span>
              <span aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
