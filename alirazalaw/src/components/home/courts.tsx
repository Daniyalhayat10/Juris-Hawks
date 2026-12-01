import Reveal from "@/components/ui/reveal";

export const COURTS = [
  { name: "Islamabad High Court", short: "IHC", href: "https://ihc.gov.pk/", host: "ihc.gov.pk" },
  { name: "Lahore High Court", short: "LHC", href: "https://lhc.gov.pk/", host: "lhc.gov.pk" },
  { name: "Peshawar High Court", short: "PHC", href: "https://peshawarhighcourt.gov.pk/", host: "peshawarhighcourt.gov.pk" },
  { name: "Sindh High Court, Karachi", short: "SHC", href: "https://sindhhighcourt.gov.pk/", host: "sindhhighcourt.gov.pk" },
];

export default function Courts() {
  return (
    <section className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <Reveal>
          <div className="label eyebrow">Quick access</div>
          <h2 className="display mt-5 text-[clamp(2rem,4vw,3.2rem)]">Court and institute links</h2>
        </Reveal>

        <ul className="mt-10 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {COURTS.map((c) => (
            <li key={c.name} className="border-b border-r border-line">
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-12 bg-white p-6 transition-colors hover:bg-paper-deep sm:p-7"
              >
                <span className="display text-[2.6rem] leading-none text-gold">{c.short}</span>
                <span>
                  <span className="display block text-[1.45rem] leading-snug text-ink">{c.name}</span>
                  <span className="mt-2 flex items-center justify-between text-[13.5px] text-muted">
                    {c.host}
                    <span aria-hidden className="text-accent transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </span>
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
