import Link from "next/link";

const COURTS = [
  { name: "Islamabad High Court (IHC)", href: "https://ihc.gov.pk/" },
  { name: "Lahore High Court", href: "https://lhc.gov.pk/" },
  { name: "Peshawar High Court", href: "https://peshawarhighcourt.gov.pk/" },
  { name: "Sindh High Court (Karachi)", href: "https://sindhhighcourt.gov.pk/" },
];

const PRACTICE = [
  { name: "Criminal law", href: "/practice-areas/criminal-law" },
  { name: "Constitutional law", href: "/practice-areas/constitutional-law" },
  { name: "Cyber crime", href: "/practice-areas/cyber-crime" },
  { name: "Corporate law", href: "/practice-areas/corporate-law" },
  { name: "All practice areas", href: "/practice-areas" },
];

const SITE = [
  { name: "Home", href: "/" },
  { name: "Practice Areas", href: "/practice-areas" },
  { name: "Insights", href: "/insights" },
  { name: "About Us", href: "/about" },
  { name: "Our Team", href: "/team" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="glow bg-night text-on-night">
      <div className="mx-auto max-w-[1240px] px-6 pt-20 sm:px-10">
        <div className="display max-w-3xl text-[clamp(2.4rem,5.4vw,4.6rem)]">
          Facing a case or a notice? Call before you reply to anyone.
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-white px-8 py-3.5 text-[15px] font-medium text-night transition-colors hover:bg-sky"
          >
            Book a consultation
          </Link>
          <a
            href="tel:+923421000004"
            className="rounded-full border border-white/30 px-8 py-3.5 text-[15px] transition-colors hover:border-white hover:bg-white/10"
          >
            0342 1000004
          </a>
        </div>

        <div className="mt-20 grid gap-12 border-t border-night-line pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="label text-gold">Office</div>
            <p className="mt-5 text-[15px] leading-relaxed text-on-night-muted">
              Office 34, Main Johar Road,
              <br />
              Near PSO, F-8 Markaz,
              <br />
              Islamabad
            </p>
            <a
              href="tel:+923421000004"
              className="link-u mt-5 block text-[15px]"
            >
              0342 1000004
            </a>
            <a
              href="mailto:alirazarao@live.com"
              className="link-u mt-1 block text-[15px]"
            >
              alirazarao@live.com
            </a>
          </div>

          <div>
            <div className="label text-gold">Practice</div>
            <ul className="mt-5 space-y-3 text-[15px]">
              {PRACTICE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-on-night-muted transition-colors hover:text-on-night">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="label text-gold">Site</div>
            <ul className="mt-5 space-y-3 text-[15px]">
              {SITE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-on-night-muted transition-colors hover:text-on-night">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="label text-gold">Quick court access</div>
            <ul className="mt-5 space-y-3 text-[15px]">
              {COURTS.map((c) => (
                <li key={c.name}>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-on-night-muted transition-colors hover:text-on-night"
                  >
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          aria-hidden
          className="display mt-20 select-none overflow-hidden whitespace-nowrap text-center text-[clamp(3rem,12.6vw,13rem)] leading-[0.8] tracking-[-0.035em] text-on-night/95"
        >
          Ali Raza Rao
        </div>

        <div className="flex flex-col gap-3 border-t border-night-line py-8 text-[13px] text-on-night-muted sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; {new Date().getFullYear()} Ali Raza Rao, Advocate. Islamabad.</span>
          <span className="max-w-xl sm:text-right">
            This website gives general information, not legal advice. Reading it does
            not make you a client.
          </span>
          <span className="flex gap-6">
            <Link href="/privacy" className="hover:text-on-night">Privacy</Link>
            <Link href="/terms" className="hover:text-on-night">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
