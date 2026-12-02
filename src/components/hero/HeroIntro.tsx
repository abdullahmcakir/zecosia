"use client";

import StoreBadges from "@/components/StoreBadges";
import { motion, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

// Rozetteki küçük daireler: kişi fotoğrafı yerine kumaş/renk swatch'ları (looks paletinden)
const SWATCHES = [
  "linear-gradient(135deg, #ece5d6, #c9b89a)",
  "linear-gradient(135deg, #86a7cf, #4f6f99)",
  "linear-gradient(135deg, #5a3a2c, #2a1d16)",
];

/** Hero metin bloğu: rozet + başlık (serif vurgu) + alt metin + kayan durum şeridi + mağaza rozetleri. */
export default function HeroIntro({
  lang,
  dict,
}: {
  lang: Locale;
  dict: Dictionary["hero"];
}) {
  const reduce = useReducedMotion();
  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 28, filter: "blur(6px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 1.3, ease: EASE_OUT_EXPO, delay },
        };

  return (
    <div className="mx-auto flex w-full max-w-[880px] flex-col items-center px-4 pt-[30vw] text-center md:pt-[14vw] lg:pt-[6.8vw]">
      {/* Rozet */}
      <motion.div {...fadeUp(0.1)} className="flex items-center gap-2.5 text-[#c4a052]">
        <Laurel />
        <div className="flex items-center gap-2.5 rounded-full border border-black/[0.06] bg-white/60 py-1 pl-1 pr-3.5 backdrop-blur-sm">
          <div className="flex -space-x-1.5">
            {SWATCHES.map((bg) => (
              <span
                key={bg}
                className="h-[22px] w-[22px] rounded-full ring-2 ring-[#f6f6f6]"
                style={{ background: bg }}
              />
            ))}
          </div>
          <span className="text-[13px] tracking-[0.01em] text-[#555] lg:text-[14px]">
            {dict.badge}
          </span>
        </div>
        <Laurel flip />
      </motion.div>

      {/* Başlık */}
      <motion.h1
        {...fadeUp(0.2)}
        className="mt-6 text-[40px] font-normal leading-[1.04] tracking-[-0.035em] text-[#1a1a1a] md:text-[52px] lg:mt-7 lg:text-[clamp(44px,3.9vw,70px)]"
      >
        {dict.titleLine1}
        <br />
        <em className="font-ed-serif pr-[0.06em] text-[1.12em] font-normal italic tracking-[-0.02em]">
          {dict.titleEm}
        </em>{" "}
        {dict.titleRest}
      </motion.h1>

      {/* Alt metin */}
      <motion.p
        {...fadeUp(0.32)}
        className="mt-5 max-w-[560px] text-[16px] leading-[1.55] text-[#5c5c5c] lg:mt-6 lg:text-[clamp(16px,1.15vw,19px)]"
      >
        {dict.subtitle}
      </motion.p>

      {/* Kayan durum şeridi */}
      <motion.div
        {...fadeUp(0.44)}
        aria-label={dict.occasionsLabel}
        className="mt-7 w-[min(92vw,760px)] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] lg:mt-8"
      >
        <div className="hero-marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
              {dict.occasions.map((o) => (
                <li
                  key={o}
                  className="font-ed-serif flex items-center whitespace-nowrap text-[19px] italic text-[#8a8a8a] lg:text-[21px]"
                >
                  <span className="px-5">{o}</span>
                  <span className="h-[3px] w-[3px] rounded-full bg-[#c4a052]" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </motion.div>

      {/* Mağaza butonları: Apple ve Google'ın resmi rozetleri */}
      <motion.div {...fadeUp(0.56)} className="mt-8 lg:mt-9">
        <StoreBadges lang={lang} />
      </motion.div>
    </div>
  );
}

/** Defne dalı (rozetin iki yanı). */
function Laurel({ flip = false }: { flip?: boolean }) {
  const leaves = [
    { x: 12.5, y: 31, r: -35 },
    { x: 9, y: 25, r: -20 },
    { x: 7, y: 18.5, r: -8 },
    { x: 7.2, y: 12, r: 8 },
    { x: 9.5, y: 5.5, r: 25 },
  ];
  return (
    <svg
      viewBox="0 0 22 36"
      className="h-[30px] w-auto"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M15 35 C 7 29, 4.5 18, 10.5 2" fill="none" stroke="currentColor" strokeWidth="1" />
      {leaves.map(({ x, y, r }) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x - 3.6} cy={y} rx="1.7" ry="3.8" transform={`rotate(${r - 45} ${x - 3.6} ${y})`} />
          <ellipse cx={x + 3.2} cy={y - 1.2} rx="1.6" ry="3.5" transform={`rotate(${r + 40} ${x + 3.2} ${y - 1.2})`} />
        </g>
      ))}
    </svg>
  );
}
