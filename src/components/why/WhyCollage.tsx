"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { Dictionary } from "@/i18n/dictionaries";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

/*
 * "Neden Zecosia?" kolajı (Teardwn düzeni). Masaüstünde parçalar bir tuval üzerinde serbest konumlu:
 * left/top/width tuvalin yüzdesi (tuval oranı 100:92). Mobilde aynı içerik alt alta akar.
 */
type Piece = { left: number; top: number; width: number; rotate: number };

const TITLES: Piece[] = [
  { left: 32, top: 6, width: 12.5, rotate: -4 },
  { left: 31, top: 27.5, width: 12.5, rotate: -3 },
  { left: 34, top: 49.5, width: 12.5, rotate: -4 },
];
const BODIES: Piece[] = [
  { left: 44.5, top: 3, width: 23, rotate: -4 },
  { left: 44, top: 24.5, width: 23, rotate: -2.5 },
  { left: 47, top: 46.5, width: 21, rotate: -3 },
];
const NUMBERS: Piece[] = [
  { left: 32.5, top: 1.2, width: 3.4, rotate: -6 },
  { left: 39.5, top: 22.5, width: 3.4, rotate: 4 },
  { left: 34.6, top: 44.6, width: 3.4, rotate: -3 },
];

// Kesik kağıt rakamlar: her biri farklı kağıt, font ve renk
const NUMBER_STYLES = [
  "bg-[#d9cbb8] text-[#5b4331] font-ed-serif italic",
  "bg-[#c8372d] text-white font-ed-display font-bold",
  "bg-[#b9c8b1] text-[#1f2a1f] font-[family-name:var(--font-mono-type)] font-bold",
];

export default function WhyCollage({ dict }: { dict: Dictionary["why"] }) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  return (
    <section ref={ref} id="why" className="relative overflow-hidden bg-background py-20 lg:py-[4vw]">
      <h2 className="sr-only">{dict.srTitle}</h2>

      {/* ---------- Masaüstü: kolaj tuvali ---------- */}
      <div className="relative mx-auto hidden aspect-[100/92] w-full lg:block">
        {/* Büyük eğik tablo (Adem'in Yaratılışı, eller) */}
        <Parallax progress={scrollYProgress} speed={-7} p={{ left: -7, top: 36, width: 50, rotate: -28 }} reduce={reduce} delay={0}>
          <div className="relative aspect-square w-full overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.4)]">
            <Image src="/paintings/creation-of-adam.webp" alt="" fill sizes="50vw" className="object-cover object-[50%_45%]" />
          </div>
        </Parallax>

        {/* Beyaz çerçeveli fotoğraf (masadaki kıyafetler) */}
        <Parallax progress={scrollYProgress} speed={-3} p={{ left: 12, top: 9, width: 25, rotate: -4 }} reduce={reduce} delay={0.1}>
          <div className="relative aspect-[4/3] w-full rounded-[0.6vw] bg-white p-[0.9vw] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.35)]">
            <div className="relative h-full w-full overflow-hidden rounded-[0.3vw]">
              <Image src="/features/camera-feed.webp" alt="" fill sizes="25vw" className="object-cover object-[50%_30%]" />
            </div>
          </div>
        </Parallax>

        {/* Sağdaki eğik dikey görsel (Bronzino portresi) */}
        <Parallax progress={scrollYProgress} speed={-9} p={{ left: 66.5, top: 24, width: 26, rotate: 13 }} reduce={reduce} delay={0.15}>
          <div className="relative aspect-[3/4] w-full overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
            <Image src="/paintings/bronzino-young-man.webp" alt="" fill sizes="26vw" className="object-cover object-[50%_25%]" />
          </div>
        </Parallax>

        {/* Kartlar */}
        {dict.items.map((it, i) => (
          <div key={i}>
            <Drop p={BODIES[i]} reduce={reduce} delay={0.2 + i * 0.12} z={10}>
              <BodyCard paragraphs={it.body} />
            </Drop>
            <Drop p={TITLES[i]} reduce={reduce} delay={0.15 + i * 0.12} z={11}>
              <TitleCard dark={i === 1}>{it.title}</TitleCard>
            </Drop>
            <Drop p={NUMBERS[i]} reduce={reduce} delay={0.3 + i * 0.12} z={12}>
              <RansomNumber n={i + 1} style={NUMBER_STYLES[i]} />
            </Drop>
          </div>
        ))}

        {/* Çıkartmalar */}
        <Drop p={{ left: 56, top: -1.5, width: 7.5, rotate: 8 }} reduce={reduce} delay={0.5} z={13}>
          <Cutout src="/about/hanger.webp" w={1157} h={720} />
        </Drop>
        <Drop p={{ left: 40.6, top: 26, width: 4.6, rotate: 32 }} reduce={reduce} delay={0.55} z={13}>
          <Cutout src="/about/safety-pin.webp" w={1034} h={876} />
        </Drop>
        <Drop p={{ left: 43.5, top: 44.2, width: 7, rotate: -10 }} reduce={reduce} delay={0.6} z={13}>
          <Cutout src="/about/swatches.webp" w={1131} h={898} />
        </Drop>
        <Drop p={{ left: 63.5, top: 39.5, width: 6.6, rotate: -16 }} reduce={reduce} delay={0.65} z={13}>
          <RoundSticker>{dict.sticker}</RoundSticker>
        </Drop>
        <Drop p={{ left: 48.4, top: 63.5, width: 2.4, rotate: 0 }} reduce={reduce} delay={0.7} z={9}>
          <Squiggle />
        </Drop>
        <Drop p={{ left: 33.5, top: 63, width: 9.5, rotate: -4 }} reduce={reduce} delay={0.7} z={9}>
          <Cutout src="/about/statue.webp" w={763} h={1168} grayscale />
        </Drop>
        <Drop p={{ left: 58.5, top: 66, width: 8.5, rotate: 12 }} reduce={reduce} delay={0.75} z={14}>
          <Cutout src="/about/sunglasses.webp" w={1127} h={525} />
        </Drop>

        {/* Fırça darbesi üstünde CTA + alt satır */}
        <Drop p={{ left: 30, top: 74, width: 36, rotate: -1.5 }} reduce={reduce} delay={0.8} z={15}>
          <BrushCta text={dict.cta} link={dict.ctaLink} />
        </Drop>
        <Drop p={{ left: 33.5, top: 87, width: 30, rotate: 0 }} reduce={reduce} delay={0.9} z={15}>
          <FooterLine>{dict.footer}</FooterLine>
        </Drop>
      </div>

      {/* ---------- Mobil / tablet: alt alta akış ---------- */}
      <div className="mx-auto flex max-w-[520px] flex-col gap-12 px-5 lg:hidden">
        {dict.items.map((it, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: EASE_OUT_EXPO }}
            className="relative"
          >
            <div className="absolute -top-5 left-2 z-10 w-12 -rotate-6">
              <RansomNumber n={i + 1} style={NUMBER_STYLES[i]} />
            </div>
            <div className="relative z-[1] w-[62%] -rotate-3">
              <TitleCard dark={i === 1}>{it.title}</TitleCard>
            </div>
            <div className="-mt-4 ml-auto w-[92%] rotate-[-1.5deg]">
              <BodyCard paragraphs={it.body} />
            </div>
          </motion.div>
        ))}
        <div className="-rotate-1">
          <BrushCta text={dict.cta} link={dict.ctaLink} />
        </div>
        <FooterLine>{dict.footer}</FooterLine>
      </div>
    </section>
  );
}

/* ---------- Yerleşim yardımcıları ---------- */

function pos(p: Piece) {
  return { left: `${p.left}%`, top: `${p.top}%`, width: `${p.width}%` };
}

/** Ekrana girince hafif dönerek "bırakılır". */
function Drop({
  p,
  reduce,
  delay,
  z,
  children,
}: {
  p: Piece;
  reduce: boolean;
  delay: number;
  z: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className="absolute"
      style={{ ...pos(p), zIndex: z }}
      initial={reduce ? { rotate: p.rotate } : { opacity: 0, y: 40, rotate: p.rotate + 7, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotate: p.rotate, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Arka plan görselleri: Drop + kaydırmaya bağlı dikey kayma (paralaks). */
function Parallax({
  progress,
  speed,
  p,
  reduce,
  delay,
  children,
}: {
  progress: MotionValue<number>;
  speed: number; // vw cinsinden toplam kayma
  p: Piece;
  reduce: boolean;
  delay: number;
  children: React.ReactNode;
}) {
  const y = useTransform(progress, [0, 1], [`${-speed}vw`, `${speed}vw`]);
  return (
    <motion.div className="absolute" style={{ ...pos(p), y: reduce ? 0 : y, zIndex: 1 }}>
      <motion.div
        initial={reduce ? { rotate: p.rotate } : { opacity: 0, rotate: p.rotate + 5, scale: 0.96 }}
        whileInView={{ opacity: 1, rotate: p.rotate, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 1.4, ease: EASE_OUT_EXPO, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ---------- Parçalar ---------- */

function TitleCard({ dark, children }: { dark: boolean; children: React.ReactNode }) {
  return (
    <div
      className={`flex aspect-[1/1.05] items-center px-[12%] py-[14%] font-ed-display text-[22px] font-bold leading-[1.02] tracking-[-0.03em] text-white shadow-[0_18px_30px_-18px_rgba(0,0,0,0.55)] lg:text-[1.65vw] ${
        dark ? "bg-black" : "bg-[#1c1c1e]"
      }`}
    >
      <p>{children}</p>
    </div>
  );
}

function BodyCard({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="relative">
      {/* Arkadaki beyaz kağıt */}
      <div className="absolute inset-0 translate-x-[3%] translate-y-[3%] rotate-[1.5deg] bg-white shadow-[0_10px_25px_-15px_rgba(0,0,0,0.3)]" />
      <div className="relative min-h-[200px] space-y-[1.2em] bg-[#1e1e20] px-[10%] py-[11%] font-[family-name:var(--font-mono-type)] text-[14px] leading-[1.45] text-white lg:min-h-[17vw] lg:text-[1.02vw]">
        {paragraphs.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
      </div>
    </div>
  );
}

/** Kesik kağıttan rakam. */
function RansomNumber({ n, style }: { n: number; style: string }) {
  return (
    <div
      className={`flex aspect-[1/1.3] w-full items-center justify-center text-[38px] leading-none shadow-[1px_2px_3px_rgba(0,0,0,0.18)] lg:text-[3vw] ${style}`}
      style={{ clipPath: "polygon(6% 3%, 94% 0, 100% 46%, 92% 97%, 48% 100%, 3% 94%, 0 52%)" }}
    >
      {n}
    </div>
  );
}

function Cutout({ src, w, h, grayscale = false }: { src: string; w: number; h: number; grayscale?: boolean }) {
  return (
    <Image
      src={src}
      alt=""
      width={w}
      height={h}
      sizes="10vw"
      className={`h-auto w-full drop-shadow-[0.2vw_0.3vw_0.25vw_rgba(0,0,0,0.25)] ${grayscale ? "grayscale" : ""}`}
    />
  );
}

/** Yuvarlak altın çıkartma (Teardwn'daki "See more" yerine). */
function RoundSticker({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex aspect-square w-full items-center justify-center rounded-full border-[0.3vw] border-dashed border-[#8a6420]/40 bg-[radial-gradient(circle_at_35%_30%,#f3d58a,#d7a64a)] shadow-[0_8px_18px_-8px_rgba(0,0,0,0.4)]">
      <span className="-rotate-6 text-[1.5vw] uppercase leading-none tracking-[0.02em] text-[#5b3d12]" style={{ fontFamily: "var(--font-hand)" }}>
        {children}
      </span>
    </div>
  );
}

function Squiggle() {
  return (
    <svg viewBox="0 0 30 160" className="h-auto w-full" fill="none" stroke="#f2c230" strokeWidth="5" strokeLinecap="round">
      <path d="M20 4c-14 14 12 22 0 38s10 24-2 40 10 22-2 38 8 20 2 34" />
    </svg>
  );
}

/** Fırça darbesi üzerinde CTA (katmanlı, eğik gradyan şeritler). */
function BrushCta({ text, link }: { text: string; link: string }) {
  const strokes = [
    "top-[4%] -left-[3%] right-[6%] h-[38%] rotate-[-1.5deg] bg-[linear-gradient(90deg,rgba(242,196,190,0.0),#f2c4be_8%,#f4cfc4_85%,rgba(244,207,196,0))]",
    "top-[30%] left-[2%] -right-[2%] h-[40%] rotate-[0.8deg] bg-[linear-gradient(90deg,rgba(246,214,190,0),#f6d6be_6%,#f3dcc8_92%,rgba(243,220,200,0))]",
    "top-[62%] left-[6%] right-[4%] h-[34%] rotate-[-0.6deg] bg-[linear-gradient(90deg,rgba(240,206,186,0),#f0cfba_10%,#f6e0cf_88%,rgba(246,224,207,0))]",
  ];
  return (
    <a href="#" className="group relative block px-[8%] py-[5%]">
      {strokes.map((c) => (
        <span key={c} className={`absolute rounded-[40%_60%_55%_45%/60%_40%_60%_40%] ${c}`} />
      ))}
      <span className="relative flex items-center gap-[4%]">
        <span className="flex-1 text-center font-ed-display text-[22px] font-bold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a] lg:text-[1.6vw]">
          {text}
        </span>
        <span className="flex shrink-0 flex-col items-center text-[#7a4a2e] transition-transform duration-500 group-hover:-rotate-6">
          <MailIcon />
          <span className="text-[18px] leading-none lg:text-[1.35vw]" style={{ fontFamily: "var(--font-hand)" }}>
            {link}
          </span>
        </span>
      </span>
    </a>
  );
}

function FooterLine({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-3 text-[16px] text-[#1a1a1a] lg:text-[1.1vw]">
      <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#111] text-[14px] font-bold tracking-[-0.04em] text-white lg:h-[2.4vw] lg:w-[2.4vw] lg:rounded-[0.6vw] lg:text-[1vw]">
        z.
      </span>
      {children} ✦
    </div>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 18" className="h-[22px] w-auto lg:h-[1.6vw]" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="1" y="1" width="22" height="16" rx="2" />
      <path d="M1.5 2l10.5 8 10.5-8" strokeLinejoin="round" />
    </svg>
  );
}
