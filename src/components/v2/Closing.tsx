"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

// TODO: mağaza linkleri yayınlanınca doldur
const APP_STORE_URL = "#";
const PLAY_STORE_URL = "#";

const COLUMNS: { title: string; links: [string, string][] }[] = [
  {
    title: "Sayfalar",
    links: [
      ["Ana sayfa", "#genel"],
      ["Özellikler", "#ozellikler"],
      ["Nasıl çalışır", "#adimlar"],
      ["Yorumlar", "#hikayeler"],
      ["SSS", "#sss"],
    ],
  },
  {
    title: "Uygulama",
    links: [
      ["App Store", APP_STORE_URL],
      ["Google Play", PLAY_STORE_URL],
    ],
  },
];

// TODO: yasal sayfalar hazır olunca linkle
const LEGAL: [string, string][] = [
  ["Gizlilik", "#"],
  ["Kullanım koşulları", "#"],
  ["KVKK", "#"],
];

/** Kapanış: CTA ve footer aynı arka plan görselini paylaşır; footer kartı görselin üstünde yüzer. */
export default function Closing() {
  return (
    <div className="bg-[#f6f4f0]">
      <section id="basla" className="relative isolate overflow-hidden rounded-t-[28px] sm:rounded-t-[36px]">
        <Image src="/v2/closing.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_40%]" />
        <div className="absolute inset-0 -z-10 bg-[#24190f]/55" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_45%_at_50%_25%,rgba(20,14,10,0.45),transparent_75%)]" />

        {/* CTA */}
        <div className="mx-auto max-w-[720px] px-6 pb-28 pt-36 text-center sm:pb-36 sm:pt-44">
          <h2 className="text-[38px] font-medium leading-[1.08] tracking-[-0.04em] sm:text-[52px]">
            <span className="block text-[#f6f4f0]">Dolabın hazır,</span>
            <span className="block text-[#f6f4f0]/60">sıra sende</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[520px] text-[16px] font-medium leading-[1.55] text-[#f6f4f0]/90 sm:text-[17px]">
            Zecosia&apos;yı indir, ilk parçalarını ekle ve yarın sabahki kombinini bu akşamdan gör. Kurulum birkaç dakika sürer.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <a
              href={APP_STORE_URL}
              className="rounded-full bg-[#f6f4f0] px-6 py-3.5 text-[15px] font-medium text-[#1c1c1a] transition-colors hover:bg-white"
            >
              Uygulamayı indir
            </a>
            <a
              href="#adimlar"
              className="rounded-full bg-white/15 px-6 py-3.5 text-[15px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25"
            >
              Nasıl çalışır
            </a>
          </div>
        </div>

        {/* Footer: CTA'nın arka planı üstünde yüzen açık kart */}
        <footer className="px-3 pb-3 sm:px-8 sm:pb-8 lg:px-12 lg:pb-10">
          <div className="mx-auto grid max-w-[1440px] gap-10 rounded-[22px] bg-[#f6f4f0] p-3 sm:p-4 lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-14">
            <a
              href={APP_STORE_URL}
              className="group relative isolate flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[16px] p-6 text-white sm:aspect-[463/560] lg:aspect-auto lg:min-h-[540px]"
            >
              <Image
                src="/v2/footer-card.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 400px, 100vw"
                className="-z-10 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 -z-10 bg-gradient-to-b from-black/30 via-transparent to-black/55" />
              <span className="font-serif text-[34px] leading-none tracking-[-0.02em]">Zecosia</span>
              <span className="flex items-end justify-between gap-4">
                <span className="text-[28px] font-medium leading-[1.1] tracking-[-0.03em] sm:text-[30px]">
                  Stilini bugün
                  <br />
                  keşfetmeye başla
                </span>
                <span className="shrink-0 rounded-full bg-white/20 px-4 py-2.5 text-[14px] font-medium backdrop-blur-md transition-colors group-hover:bg-white/30">
                  İndir
                </span>
              </span>
            </a>

            <div className="flex flex-col justify-between gap-12 px-3 pb-4 pt-2 sm:px-4 lg:px-0 lg:pr-6 lg:pt-5">
              <div className="grid gap-10 sm:grid-cols-[auto_auto_1fr] sm:gap-14">
                {COLUMNS.map((col) => (
                  <div key={col.title}>
                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6b6862]">{col.title}</h3>
                    <ul className="mt-5 space-y-2">
                      {col.links.map(([label, href]) => (
                        <li key={label}>
                          <a href={href} className="text-[16px] text-[#1c1c1a] transition-opacity hover:opacity-60">
                            {label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <Newsletter />
              </div>

              <div className="flex flex-col gap-4 text-[14px] text-[#6b6862] sm:flex-row sm:items-center sm:justify-between">
                <ul className="flex flex-wrap gap-x-5 gap-y-2">
                  {LEGAL.map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="transition-colors hover:text-[#1c1c1a]">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p suppressHydrationWarning>© {new Date().getFullYear()} Zecosia. Tüm hakları saklıdır.</p>
              </div>
            </div>
          </div>
        </footer>
      </section>
    </div>
  );
}

function Newsletter() {
  const [sent, setSent] = useState(false);

  // TODO: bülten servisine bağla; şimdilik yalnızca teşekkür mesajı gösterir
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="sm:justify-self-end sm:w-full sm:max-w-[440px]">
      <h3 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6b6862]">Bülten</h3>
      {sent ? (
        <p className="mt-5 rounded-[14px] bg-[#e3ded6] px-5 py-4 text-[15px] text-[#1c1c1a]">Teşekkürler! Yeniliklerden ilk sen haberdar olacaksın.</p>
      ) : (
        <form onSubmit={onSubmit} className="mt-5 flex items-center rounded-[14px] bg-[#e3ded6] pr-2 focus-within:ring-2 focus-within:ring-[#1c1c1a]/15">
          <label htmlFor="bulten-eposta" className="sr-only">
            E-posta adresi
          </label>
          <input
            id="bulten-eposta"
            type="email"
            required
            placeholder="E-posta adresin"
            className="min-w-0 flex-1 bg-transparent px-5 py-4 text-[16px] text-[#1c1c1a] placeholder:text-[#6b6862] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Abone ol"
            className="grid size-10 shrink-0 place-items-center rounded-[10px] text-[#1c1c1a] transition-colors hover:bg-black/5"
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m6 3 5 5-5 5" />
            </svg>
          </button>
        </form>
      )}
      <p className="mt-4 text-[14px] leading-[1.55] text-[#6b6862]">
        Yeni özelliklerden ve stil ipuçlarından ilk sen haberdar ol. İstediğin zaman abonelikten çıkabilirsin.
      </p>
    </div>
  );
}
