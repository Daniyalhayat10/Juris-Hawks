import type { Metadata } from "next";
import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alirazalaw.pk"),
  title: {
    default: "Ali Raza Rao, Advocate in Islamabad",
    template: "%s | Ali Raza Rao, Advocate",
  },
  description:
    "Ali Raza Rao is an advocate in Islamabad. Criminal defence, constitutional petitions, corporate advice and cyber crime cases. Office at F-8 Markaz.",
  openGraph: {
    title: "Ali Raza Rao, Advocate in Islamabad",
    description:
      "Criminal, constitutional, corporate and cyber crime cases. Islamabad.",
    locale: "en_PK",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Ali Raza Rao, Advocate",
  image: "https://alirazalaw.pk/images/office-wide.jpg",
  url: "https://alirazalaw.pk",
  telephone: "+923421000004",
  email: "alirazarao@live.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office 34, Main Johar Road, Near PSO, F-8 Markaz",
    addressLocality: "Islamabad",
    addressCountry: "PK",
  },
  areaServed: "PK",
  founder: {
    "@type": "Person",
    name: "Ali Raza Rao",
    jobTitle: "Advocate",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme={process.env.NEXT_PUBLIC_THEME || undefined} suppressHydrationWarning>
      <body
        className={`${instrument.variable} ${hanken.variable} antialiased`}
      >
        {/* Colour set preview: add ?theme=forest, burgundy or charcoal to any address. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var q=new URLSearchParams(location.search).get('theme');if(q)sessionStorage.setItem('theme',q);var t=sessionStorage.getItem('theme');if(t==='forest'||t==='burgundy'||t==='charcoal')document.documentElement.setAttribute('data-theme',t)}catch(e){}",
          }}
        />
        {/* eslint-disable-next-line react/no-danger */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
