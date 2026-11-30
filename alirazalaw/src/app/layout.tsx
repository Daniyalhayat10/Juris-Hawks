import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jbmono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alirazalaw.pk"),
  title: {
    default: "Ali Raza — Advocate, Supreme Court of Pakistan",
    template: "%s — Ali Raza, Advocate",
  },
  description:
    "Ali Raza is an Advocate of the Supreme Court of Pakistan based in Islamabad, advising on constitutional, corporate, criminal and cyber crime matters before the country's superior courts.",
  openGraph: {
    title: "Ali Raza — Advocate, Supreme Court of Pakistan",
    description:
      "Constitutional, corporate, criminal and cyber crime counsel before Pakistan's superior courts.",
    locale: "en_PK",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Ali Raza Law Chambers",
  image: "https://alirazalaw.pk/og-image.jpg",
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
    name: "Ali Raza",
    jobTitle: "Advocate, Supreme Court of Pakistan",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${inter.variable} ${jbmono.variable} antialiased bg-ink text-white`}
      >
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
