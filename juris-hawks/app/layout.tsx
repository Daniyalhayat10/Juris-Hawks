import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeScript } from "@/components/ThemeScript";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Juris Hawks | Advocates & Corporate Counsel, Islamabad",
  description:
    "Juris Hawks is a leading Pakistani law firm delivering strategic excellence in Criminal Law, Cyber Crime (PECA), Customs, Constitutional, and Corporate practice areas before the Supreme Court, High Courts, and specialised tribunals.",
  metadataBase: new URL("https://jurishawks.com"),
  openGraph: {
    title: "Juris Hawks | Advocates & Corporate Counsel",
    description:
      "Strategic excellence in Criminal Law, Cyber Crime, Constitutional, Customs and Corporate practice — Islamabad, Pakistan.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className={`${fraunces.variable} ${inter.variable} ${jbmono.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
