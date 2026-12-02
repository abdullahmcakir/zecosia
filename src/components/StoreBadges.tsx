import Image from "next/image";
import type { Locale } from "@/i18n/config";

// TODO: mağaza sayfaları yayına girince gerçek linklerle değiştir
export const APP_STORE_URL = "#";
export const PLAY_STORE_URL = "#";

/** Apple ve Google'ın resmi rozetleri; ikisi aynı yükseklikte yan yana. */
export default function StoreBadges({ lang, className = "" }: { lang: Locale; className?: string }) {
  const tr = lang === "tr";
  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 lg:gap-4 ${className}`}>
      <StoreBadge href={APP_STORE_URL} src="/badges/app-store-en.svg" w={120} h={40} alt="Download on the App Store" />
      <StoreBadge
        href={PLAY_STORE_URL}
        src={tr ? "/badges/google-play-tr.png" : "/badges/google-play-en.png"}
        w={tr ? 646 : 564}
        h={tr ? 192 : 168}
        alt={tr ? "Google Play'den indirin" : "Get it on Google Play"}
      />
    </div>
  );
}

function StoreBadge({ href, src, w, h, alt }: { href: string; src: string; w: number; h: number; alt: string }) {
  return (
    <a
      href={href}
      className="block rounded-[10px] transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-0.5"
    >
      <Image src={src} alt={alt} width={w} height={h} className="h-[48px] w-auto lg:h-[54px]" />
    </a>
  );
}
