import type { Metadata } from "next";
import { Jost, Inter, Inter_Tight, Instrument_Serif, Pinyon_Script, Patrick_Hand, Space_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale, locales } from "@/i18n/config";
import "../globals.css";
import SmoothScroll from "@/components/SmoothScroll";

// Jost: Futura benzeri geometrik sans — referans sitedeki tipografiye en yakın ücretsiz font.
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
});

/*
 * Editions bölümü fontları — referanstaki lisanslı fontların en yakın ücretsiz karşılıkları:
 * Neue Montreal → Inter Tight, HWCigars → Instrument Serif (+ Pinyon Script baş harfler), Inter → Inter
 */
const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "700"],
});
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
});
const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

// "Neden Zecosia" kolajındaki daktilo metin kartları
const spaceMono = Space_Mono({
  variable: "--font-mono-type",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "700"],
});

// About bölümündeki el yazısı not kağıdı
const patrickHand = Patrick_Hand({
  variable: "--font-hand",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: { languages: { tr: "/tr", en: "/en" } },
  };
}

export default async function LangLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    // Font değişkenleri <html>'de: :root'taki tema değişkenleri bunlara başvurabilsin
    <html
      lang={lang}
      className={`${jost.variable} ${inter.variable} ${interTight.variable} ${instrumentSerif.variable} ${pinyon.variable} ${patrickHand.variable} ${spaceMono.variable}`}
    >
      <body className="antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
