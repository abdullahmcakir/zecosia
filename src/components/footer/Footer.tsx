"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { FOOTER_FIGURES } from "./footerFigures";
import LanguageSwitcher from "@/components/hero/LanguageSwitcher";
import StoreBadges from "@/components/StoreBadges";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

// Figürler karışık sırayla tekrarlanır (aynı figür yan yana gelmesin diye sabit bir permütasyon)
const ORDER = [0, 4, 8, 2, 6, 10, 1, 5, 9, 3, 7, 6, 0, 9, 3, 10, 5, 1, 8, 4, 2, 7, 10, 3, 6, 0];
const ROW = ORDER.map((i, k) => ({ ...FOOTER_FIGURES[i % FOOTER_FIGURES.length], key: k }));

// Kaynakta ~190px boy = ekranda ~11vw (yetişkin boyu); farklı boylar orantılı kalır
const PX_TO_VW = 11 / 190;

/** Footer: solda serif başlık + mağaza rozetleri, sağda link sütunları; en altta yan yana dizilmiş kombinli insanlar. */
export default function Footer({ dict, lang }: { dict: Dictionary["footer"]; lang: Locale }) {
  const reduce = useReducedMotion() ?? false;

  return (
    <footer className="relative overflow-hidden bg-background pt-6 lg:pt-[1.6vw]">
      {/* Üst satır */}
      <div className="flex items-center justify-between px-5 text-[13px] lg:px-[2vw] lg:text-[clamp(12px,0.85vw,15px)]">
        <Link href={`/${lang}`} className="font-bold tracking-[-0.03em] text-black">
          zecosia.
        </Link>
        <div className="flex items-center gap-6 lg:gap-[2vw]">
          <a href="#top" className="group hidden items-center gap-1.5 text-[#8a8580] transition-colors hover:text-black sm:flex">
            {dict.backToTop}
            <span className="inline-block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-0.5">↑</span>
          </a>
          <LanguageSwitcher current={lang} />
        </div>
      </div>

      {/* Yazılı kısım: solda başlık + mağaza rozetleri, sağda link sütunları */}
      <div className="grid gap-14 px-5 pb-16 pt-20 lg:grid-cols-12 lg:items-end lg:gap-[2vw] lg:px-[2vw] lg:pb-[5vw] lg:pt-[7vw]">
        <div className="lg:col-span-7">
          <Reveal reduce={reduce}>
            <p className="flex items-center gap-3 text-[12px] uppercase tracking-[0.18em] text-[#8a8580] lg:text-[clamp(11px,0.75vw,14px)]">
              <span className="h-px w-8 bg-current lg:w-[2.5vw]" />
              {dict.eyebrow}
            </p>
          </Reveal>
          <Reveal reduce={reduce} delay={0.08}>
            <h2 className="font-ed-serif mt-6 text-[17vw] font-normal leading-[0.9] tracking-[-0.03em] text-[#2b2723] lg:mt-[1.6vw] lg:text-[7.6vw]">
              {dict.titleLead}
              <br />
              <em className="pl-[0.6em] italic">{dict.titleEm}</em>
            </h2>
          </Reveal>
          <Reveal reduce={reduce} delay={0.16}>
            <p className="font-ed-serif mt-6 max-w-[22ch] text-[22px] leading-[1.2] text-[#6f6a65] lg:mt-[1.8vw] lg:text-[clamp(20px,1.65vw,32px)]">
              {dict.subtitle}
            </p>
          </Reveal>
          <Reveal reduce={reduce} delay={0.24}>
            <StoreBadges lang={lang} className="mt-8 justify-start! lg:mt-[2.4vw]" />
          </Reveal>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-12 text-[15px] sm:grid-cols-3 lg:col-span-5 lg:gap-x-[2vw] lg:text-[clamp(14px,0.95vw,18px)]">
          {dict.columns.map((col, ci) => (
            <Reveal key={col.title} reduce={reduce} delay={0.2 + ci * 0.08}>
              <ColumnTitle>{col.title}</ColumnTitle>
              <ul className="space-y-2.5 lg:space-y-[0.7vw]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-[#2b2723] transition-colors hover:text-[#8a8580]">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
          <Reveal reduce={reduce} delay={0.36} className="col-span-2 sm:col-span-1">
            <ColumnTitle>{dict.contactTitle}</ColumnTitle>
            <p className="leading-[1.45] text-[#6f6a65]">{dict.contactBody}</p>
            <a
              href="#"
              className="group mt-4 inline-flex items-center gap-2 border-b border-[#2b2723] pb-0.5 text-[#2b2723] lg:mt-[1vw]"
            >
              {dict.contactCta}
              <span className="inline-block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1">→</span>
            </a>
          </Reveal>
        </div>
      </div>

      {/* Sıra: figürler ayakları aynı hizada, kenarlardan taşar */}
      <div className="flex items-end justify-center gap-[1.3vw] overflow-hidden" aria-hidden="true">
        {ROW.map((f, i) => (
          <motion.div
            key={f.key}
            className="shrink-0"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay: 0.25 + ((i * 7) % ROW.length) * 0.05 }}
          >
            <Image
              src={f.src}
              alt=""
              width={f.w}
              height={f.h}
              sizes="6vw"
              className="block w-auto max-w-none"
              style={{ height: `${f.h * PX_TO_VW}vw` }}
            />
          </motion.div>
        ))}
      </div>

      {/* Zemin çizgisi + alt bilgi */}
      <div className="border-t border-black/10">
        <div className="flex flex-col items-center justify-between gap-2 px-5 py-4 text-[12px] text-[#8a8580] sm:flex-row lg:px-[2vw] lg:text-[clamp(11px,0.75vw,14px)]">
          <span>
            © {new Date().getFullYear()} Zecosia. {dict.rights}
          </span>
          <nav className="flex gap-5">
            {dict.links.map((l) => (
              <a key={l} href="#" className="transition-colors hover:text-black">
                {l}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-[#8a8580] lg:mb-[1.2vw] lg:text-[clamp(10px,0.7vw,13px)]">
      {children}
    </p>
  );
}

function Reveal({
  children,
  reduce,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  reduce: boolean;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 1.3, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}
