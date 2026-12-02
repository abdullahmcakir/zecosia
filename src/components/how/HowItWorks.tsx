"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import PhoneFrame from "@/components/phone/PhoneFrame";
import { FLATLAY_LAYERS } from "@/components/hero/flatlayLayers";
import type { Dictionary } from "@/i18n/dictionaries";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

/**
 * Kart görselleri. Kendi görsellerin gelince `public/how/` altına koy ve buraya yaz:
 *   { src: "/how/card-2.webp", w: 1200, h: 1200 }
 * null iken: 1. ve 3. kartta kodla çizilen arayüz, 2. kartta yer tutucu gösterilir.
 * Bir kart için görsel verilirse kartın tamamını kaplar (object-cover).
 */
const CARD_IMAGES: ({ src: string; w: number; h: number } | null)[] = [null, null, null];

// "Neden Zecosia?" kolajındaki kesik kağıt paleti
const TAG_STYLES = [
  "bg-[#c8372d] text-white",
  "bg-[#d9cbb8] text-[#5b4331]",
  "bg-[#b9c8b1] text-[#1f2a1f]",
  "bg-[#f2c230] text-[#3a2a05]",
  "bg-[#1c1c1e] text-white",
];

// Kart 1 etrafına saçılmış etiketler: left/top kartın yüzdesi, w kart genişliğinin yüzdesi
const TAGS = [
  { left: 8, top: 9, w: 19, rotate: 10, style: 0 },
  { left: 66, top: -3, w: 20, rotate: -24, style: 3 },
  { left: 88, top: 61, w: 18, rotate: -62, style: 2 },
  { left: 22, top: 80, w: 20, rotate: 32, style: 1 },
  { left: -6, top: 74, w: 13, rotate: 8, style: 4 },
  { left: 68, top: 93, w: 20, rotate: -20, style: 0 },
];

const layerSrc = (id: string) => FLATLAY_LAYERS.find((l) => l.id === id)?.src ?? "";

export default function HowItWorks({ dict }: { dict: Dictionary["how"] }) {
  const reduce = useReducedMotion() ?? false;
  const rise = (delay = 0, y = 50) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.25 },
          transition: { duration: 1.1, ease: EASE_OUT_EXPO, delay },
        };

  return (
    <section id="how" className="relative bg-background px-4 py-20 lg:px-0 lg:py-[5vw]">
      <div className="mx-auto max-w-[1180px] lg:max-w-[73vw]">
        <motion.h2
          {...rise(0, 30)}
          className="font-ed-display text-[44px] font-bold leading-[0.92] tracking-[-0.06em] text-[#111] md:text-[64px] lg:text-[clamp(56px,4.4vw,96px)]"
        >
          {dict.titleLine1}
          <br />
          {dict.titleLine2}
        </motion.h2>

        <div className="mt-10 grid gap-x-[1.1vw] gap-y-12 md:grid-cols-3 lg:mt-[2vw]">
          {dict.cards.map((c, i) => (
            <motion.article key={i} {...rise(0.1 + i * 0.12, 60)}>
              <div
                className={`relative aspect-[45/56] overflow-hidden rounded-[22px] lg:rounded-[1.25vw] ${
                  i === 2 ? "bg-[#b9c8b1]" : "bg-white"
                }`}
              >
                {CARD_IMAGES[i] ? (
                  <Image
                    src={CARD_IMAGES[i]!.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 30vw, 92vw"
                    className="object-cover"
                  />
                ) : i === 0 ? (
                  <WardrobeCard w={dict.wardrobe} tag={dict.tag} reduce={reduce} />
                ) : i === 1 ? (
                  <Placeholder />
                ) : (
                  <WeekPhone week={dict.week} />
                )}
              </div>

              {/* Altyazı: kolajdaki daktilo kartlarıyla aynı font */}
              <div className="mt-6 px-[8%] lg:mt-[1.8vw]">
                <h3 className="font-[family-name:var(--font-mono-type)] text-[18px] font-bold leading-[1.25] tracking-[-0.02em] text-[#111] lg:text-[clamp(16px,1.2vw,24px)]">
                  {c.title}
                </h3>
                {c.lines.map((l) => (
                  <p
                    key={l}
                    className="font-[family-name:var(--font-mono-type)] text-[16px] leading-[1.4] text-[#333] lg:text-[clamp(14px,1.05vw,21px)]"
                  >
                    {l}
                  </p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Kart 1: gardırop kartı + saçılmış etiketler ---------- */

function WardrobeCard({ w, tag, reduce }: { w: Dictionary["how"]["wardrobe"]; tag: string; reduce: boolean }) {
  return (
    <div className="absolute inset-0 [container-type:inline-size]">
      {TAGS.map((t, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: `${t.left}%`, top: `${t.top}%`, width: `${t.w}%` }}
          initial={reduce ? { rotate: t.rotate } : { opacity: 0, scale: 0.6, rotate: t.rotate - 20 }}
          whileInView={{ opacity: 1, scale: 1, rotate: t.rotate }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.3 + i * 0.08 }}
        >
          <PaperTag style={TAG_STYLES[t.style]}>{tag}</PaperTag>
        </motion.div>
      ))}

      {/* Uygulama kartı */}
      <div className="imsg-font absolute inset-x-[7%] top-[31%] rounded-[6cqw] border border-black/[0.07] bg-white p-[4.5cqw] shadow-[0_20px_40px_-25px_rgba(0,0,0,0.3)]">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-[1.6cqw] text-[3.4cqw] font-semibold text-[#111]">
            <HangerIcon />
            {w.label}
          </span>
          <span className="rounded-[1.2cqw] bg-[#c8372d] px-[1.6cqw] py-[0.4cqw] text-[2.8cqw] font-bold text-white">
            {w.badge}
          </span>
        </div>
        <p className="mt-[3cqw] flex items-baseline gap-[1.5cqw] text-[#111]">
          <span className="text-[13cqw] font-bold leading-none tracking-[-0.05em]">{w.count}</span>
          <span className="text-[4.4cqw] font-semibold text-[#555]">{w.unit}</span>
        </p>
        <p className="mt-[1.5cqw] text-[2.9cqw] text-[#8e8e93]">{w.sub}</p>
        <div className="mt-[4cqw] grid grid-cols-2 gap-[2cqw]">
          {[w.add, w.edit].map((b) => (
            <span
              key={b}
              className="rounded-full bg-[#f1f1f1] py-[2.6cqw] text-center text-[3.6cqw] font-semibold text-[#111]"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Kesik kağıt etiket (kolajdaki rakamlarla aynı kesik). */
function PaperTag({ style, children }: { style: string; children: React.ReactNode }) {
  return (
    <div
      className={`flex aspect-[1/0.82] w-full flex-col items-center justify-center font-[family-name:var(--font-mono-type)] font-bold uppercase leading-none shadow-[1px_2px_4px_rgba(0,0,0,0.18)] ${style}`}
      style={{ clipPath: "polygon(5% 4%, 95% 0, 100% 48%, 94% 96%, 50% 100%, 2% 95%, 0 50%)" }}
    >
      <span className="text-[2.6cqw] tracking-[0.04em]">{children}</span>
      <span className="mt-[0.6cqw] text-[6.5cqw] italic">+1</span>
    </div>
  );
}

/* ---------- Kart 2: görsel yuvası ---------- */

function Placeholder() {
  return (
    <div className="absolute inset-[10%] flex items-center justify-center rounded-[1vw] border-2 border-dashed border-[#d6d6d6] bg-[#fafafa] text-center text-[14px] text-[#a0a0a0]">
      public/how/card-2
    </div>
  );
}

/* ---------- Kart 3: haftalık kombin geçmişi ---------- */

function WeekPhone({ week }: { week: Dictionary["how"]["week"] }) {
  return (
    <div className="imsg-font absolute inset-x-0 top-[12%] flex justify-center">
      {/* Telefon kartın altından taşar, kart kırpar */}
      <PhoneFrame className="h-[min(124cqh,120vw)] w-auto md:h-[46vw] lg:h-[38vw]" titanium="#7d8a76" time="9:41">
        <div className="flex flex-1 flex-col px-[6%]">
          <div className="grid grid-cols-2 border-b border-black/10 pt-[4%] text-center text-[3.6cqw] font-semibold">
            {week.tabs.map((t, i) => (
              <span
                key={t}
                className={`pb-[2.4cqw] ${i === 0 ? "border-b-[0.6cqw] border-black text-black" : "text-[#8e8e93]"}`}
              >
                {t}
              </span>
            ))}
          </div>

          <p className="mt-[5%] text-[6.4cqw] font-bold tracking-[-0.03em] text-black">{week.title}</p>

          <ul className="mt-[3%] space-y-[2.4cqw]">
            {week.days.map((d, i) => (
              <li
                key={d.day}
                className="flex items-center gap-[3cqw] rounded-[4cqw] bg-white p-[2.4cqw] shadow-[0_0_0_1px_rgba(0,0,0,0.05)]"
              >
                <span
                  className={`flex h-[11cqw] w-[11cqw] shrink-0 items-center justify-center rounded-full font-[family-name:var(--font-mono-type)] text-[3.2cqw] font-bold ${
                    TAG_STYLES[[2, 1, 0, 3][i]]
                  }`}
                >
                  {d.day}
                </span>
                <span className="min-w-0 flex-1 truncate text-[3.6cqw] font-semibold text-black">{d.note}</span>
                <span className="flex shrink-0 -space-x-[2cqw]">
                  {d.items.map((id) => (
                    <span
                      key={id}
                      className="relative h-[11cqw] w-[11cqw] rounded-[2.6cqw] bg-[#f3f1ec] ring-[0.6cqw] ring-white"
                    >
                      <Image src={layerSrc(id)} alt="" fill sizes="50px" className="object-contain p-[12%]" />
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </PhoneFrame>
    </div>
  );
}

function HangerIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[4.4cqw] w-[4.4cqw]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9.5 6.5a2.5 2.5 0 1 1 3.4 2.33c-.55.21-.9.73-.9 1.32V11" />
      <path d="M12 11 2.9 17.1A1 1 0 0 0 3.45 19h17.1a1 1 0 0 0 .55-1.9L12 11Z" />
    </svg>
  );
}
