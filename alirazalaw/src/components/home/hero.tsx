import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-paper pt-28 sm:pt-36 lg:pt-44">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-14 sm:px-10 sm:pb-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <p className="label eyebrow">Juris Hawks, Advocates &amp; Corporate Counsel</p>
          <h1 className="display mt-6 text-[clamp(2.5rem,6.2vw,5.4rem)] text-ink">
            Criminal, constitutional and corporate counsel in Islamabad.
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft sm:text-lg">
            Ali Raza Rao, Senior Partner. Criminal defence, customs and corporate
            matters, constitutional petitions and cyber crime cases before the
            PECA special courts, for clients across Pakistan.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-primary">
              Book a consultation
            </Link>
            <a href="tel:+923421000004" className="btn btn-outline">
              Call 0342 1000004
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
          <div aria-hidden className="absolute -bottom-3 -right-3 h-full w-full border border-gold sm:-bottom-4 sm:-right-4" />
          <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
            <Image
              src="/images/portrait-suit.jpg"
              alt="Ali Raza Rao, advocate"
              fill
              priority
              sizes="(min-width: 1024px) 460px, 90vw"
              className="object-cover object-[50%_10%]"
            />
          </div>
        </div>
      </div>

      <div className="bg-night text-on-night">
        <dl className="mx-auto grid max-w-[1240px] gap-px bg-night-line px-0 sm:grid-cols-3">
          {[
            ["Office", "Office 34, Main Johar Road, Near PSO, F-8 Markaz, Islamabad"],
            ["Telephone", "0342 1000004"],
            ["Email", "alirazarao@live.com"],
          ].map(([k, v]) => (
            <div key={k} className="bg-night px-5 py-6 sm:px-10">
              <dt className="label text-gold">{k}</dt>
              <dd className="mt-2 text-[15px] leading-snug text-on-night">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
