"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

/**
 * Fotoğraf. `framed: true` → görselin kendi eskimiş çerçevesi/bantları var; CSS çerçeve kapanır.
 * `framed: false` → düz fotoğraf; CSS ile yırtık kenar, bant ve vinyet eklenir.
 */
const PHOTO = { src: "/about/mirror-flash-print.webp", w: 1176, h: 1687, framed: true };

// Kağıt dokusu: SVG gürültüsü (dosya gerektirmez)
const PAPER_NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.09 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Eskimiş kenarlı, bantlı fotoğraf + ataçlı el yazısı not (Sapphic Index tarzı). */
export default function PolaroidNote({
  title,
  items,
  photoAlt,
}: {
  title: string;
  items: string[];
  photoAlt: string;
}) {
  const reduce = useReducedMotion();
  const enter = (from: { rotate: number; y: number; x?: number }, to: number, delay: number) =>
    reduce
      ? { style: { rotate: to } }
      : {
          initial: { opacity: 0, rotate: from.rotate, y: from.y, x: from.x ?? 0 },
          whileInView: { opacity: 1, rotate: to, y: 0, x: 0 },
          viewport: { once: true, amount: 0.35 },
          transition: { duration: 1.4, ease: EASE_OUT_EXPO, delay },
        };

  return (
    <div className="relative mx-auto w-full max-w-[720px] pb-[18%] pr-[10%] lg:-mr-[4vw] lg:w-[calc(100%+4vw)]">
      {/* Yırtık kenar filtresi */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <filter id="about-torn">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="9" />
        </filter>
      </svg>

      {/* Fotoğraf */}
      {PHOTO.framed ? (
        <motion.figure {...enter({ rotate: -14, y: 60 }, -6, 0.1)} className="relative w-full">
          <Image
            src={PHOTO.src}
            alt={photoAlt}
            width={PHOTO.w}
            height={PHOTO.h}
            sizes="(min-width: 1024px) 30vw, 70vw"
            className="h-auto w-full drop-shadow-[0_24px_30px_rgba(0,0,0,0.35)]"
          />
        </motion.figure>
      ) : (
      <motion.figure {...enter({ rotate: -14, y: 60 }, -6, 0.1)} className="relative aspect-[2/3] w-full">
        {/* Eskimiş kağıt kenarı */}
        <div
          className="absolute inset-0 rounded-[3%] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)]"
          style={{
            background: "linear-gradient(160deg, #d8b48a 0%, #b98a5c 45%, #caa173 100%)",
            filter: "url(#about-torn)",
          }}
        />
        {/* Fotoğraf yüzeyi */}
        <div className="absolute inset-[3.5%] overflow-hidden rounded-[2%] bg-[#1b1a18]">
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_35%_30%,#3a3834_0%,#1b1a18_70%)]" />
          <Image
            src={PHOTO.src}
            alt={photoAlt}
            width={PHOTO.w}
            height={PHOTO.h}
            sizes="(min-width: 1024px) 30vw, 70vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Analog his: vinyet + hafif sepya */}
          <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_20px_rgba(0,0,0,0.55)] mix-blend-multiply" />
          <div
            className="pointer-events-none absolute inset-0 opacity-60 mix-blend-overlay"
            style={{ backgroundImage: PAPER_NOISE }}
          />
        </div>
        {/* Bant */}
        <div
          className="absolute -top-[3%] left-1/2 h-[9%] w-[30%] -translate-x-1/2 rotate-[3deg] bg-[#d9c7a6]/85 shadow-[0_2px_6px_rgba(0,0,0,0.15)]"
          style={{
            clipPath:
              "polygon(2% 8%, 10% 0, 22% 6%, 35% 1%, 50% 7%, 64% 0, 78% 5%, 90% 0, 98% 7%, 100% 92%, 88% 100%, 74% 94%, 60% 100%, 45% 95%, 30% 100%, 16% 94%, 4% 100%, 0 90%)",
          }}
        />
      </motion.figure>
      )}

      {/* Not kağıdı */}
      <motion.div
        {...enter({ rotate: 30, y: 40, x: 40 }, 15, 0.35)}
        className="absolute bottom-0 right-0 w-[50%] origin-top-left"
      >
        <div
          className="relative aspect-[1/0.95] w-full bg-[#ebe9e4] px-[11%] pt-[10%] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)]"
          style={{
            backgroundImage: `${PAPER_NOISE}, linear-gradient(115deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.06) 56%, rgba(0,0,0,0) 62%)`,
            clipPath: "polygon(0 1%, 97% 0, 100% 97%, 3% 100%)",
          }}
        >
          <p
            className="text-[clamp(16px,1.75vw,28px)] uppercase leading-[1.25] tracking-[0.02em] text-[#1d1d1d] underline decoration-[1.5px] underline-offset-[0.18em]"
            style={{ fontFamily: "var(--font-hand)" }}
          >
            {title}
          </p>
          <ul
            className="mt-[0.4em] space-y-[0.15em] text-[clamp(15px,1.6vw,26px)] uppercase leading-[1.25] tracking-[0.02em] text-[#1d1d1d]"
            style={{ fontFamily: "var(--font-hand)" }}
          >
            {items.map((it) => (
              <li key={it} className="flex gap-[0.5em]">
                <span aria-hidden="true">*</span>
                {it}
              </li>
            ))}
          </ul>
        </div>
        {/* Ataç */}
        <svg
          viewBox="0 0 40 90"
          className="absolute -bottom-[8%] right-[12%] h-[34%] w-auto rotate-[-28deg] drop-shadow-[1px_2px_1.5px_rgba(0,0,0,0.3)]"
          fill="none"
          stroke="#8d9096"
          strokeWidth="3.2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M12 26v42a8 8 0 0 0 16 0V14a12 12 0 0 0-24 0v58a16 16 0 0 0 32 0V30" />
        </svg>
      </motion.div>
    </div>
  );
}
