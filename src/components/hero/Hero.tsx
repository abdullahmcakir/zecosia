"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import LanguageSwitcher from "./LanguageSwitcher";
import HeroIntro from "./HeroIntro";
import FlatlayScene from "./FlatlayScene";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

/**
 * Hero: kuşbakışı gardırop flat-lay'i + logo + metin bloğu + dil seçici.
 * Bölüm ekrandan uzun; içerik sticky kalır ve kaydırdıkça flat-lay objeleri
 * sırayla kadrajdan çıkar. Katmanların zemini sitenin --background rengine eşit.
 */
export default function Hero({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary["hero"];
}) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Tekerlek adımlarını yumuşatır; objeler kaydırmayı hafif gecikmeyle takip eder
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });

  return (
    <section
      id="top"
      ref={ref}
      className={`relative bg-background ${reduce ? "h-svh" : "h-[190svh]"}`}
    >
      <div className="sticky top-0 isolate h-svh overflow-hidden">
        <FlatlayScene progress={progress} reduce={reduce} />

        {/* Logo */}
        <motion.div
          className="absolute inset-x-0 top-[5vw] z-10 mx-auto w-max lg:top-[1.333vw]"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: EASE_OUT_EXPO }}
        >
          <Link
            href={`/${lang}`}
            aria-label="Zecosia"
            className="block text-[7vw] font-bold leading-none tracking-[-0.03em] text-black md:text-[5vw] lg:text-[2.6vw] 2xl:text-[2vw]"
          >
            zecosia.
          </Link>
        </motion.div>

        {/* Dil seçici */}
        <motion.div
          className="absolute right-4 top-[6vw] z-10 rounded-full bg-background/85 px-3 py-1.5 backdrop-blur-sm md:right-[2vw] lg:top-[1.6vw]"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: EASE_OUT_EXPO, delay: 0.7 }}
        >
          <LanguageSwitcher current={lang} />
        </motion.div>

        {/* İçerik: üstte, flat-lay'in boş zemininde */}
        <HeroIntro lang={lang} dict={dict} />
      </div>
    </section>
  );
}
