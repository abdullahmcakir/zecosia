"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import Painting from "./Painting";
import Pill from "./Pill";
import Garment, { type GarmentKind } from "@/components/hero/Garment";
import type { Row } from "@/i18n/editions";

const EASE = [0.19, 1, 0.22, 1] as const;

/* ------------------------------------------------------------------ */
/* Yelpaze kartlar (referans: Sidekick Pulse kartları)                  */
/* ------------------------------------------------------------------ */

const FAN_ART = [
  "radial-gradient(circle at 30% 70%, #6b4cff, transparent 60%), linear-gradient(135deg, #f4b3d6, #8a6cff)",
  "linear-gradient(160deg, #ffe0a3, #ff9a5a 55%, #ff5f3a)",
  "radial-gradient(circle at 50% 60%, #ffffff 0 6%, #b38cff 7% 16%, #6f4cff 17% 30%, #d77cff 31% 45%, #4a3cff 46%)",
  "radial-gradient(circle at 40% 40%, #ff9ac2, #ff2f6d 50%, #b0003a)",
  "linear-gradient(150deg, #ffd6e7, #b7a6ff 45%, #2f5bff)",
  "radial-gradient(circle at 55% 30%, #f7ff9a, #a6e05a 40%, #2f8a4a)",
];
// Son konum (x: kart genişliği cinsinden, y: px, döndürme: derece)
const FAN_POSE = [
  { x: -2.3, y: 20, r: -3 },
  { x: -1.45, y: 40, r: -13 },
  { x: -0.35, y: 0, r: -4 },
  { x: 0.75, y: 30, r: 5 },
  { x: 1.6, y: 20, r: 3 },
  { x: 2.45, y: 10, r: 9 },
];

function FanCard({
  i,
  title,
  badge,
  more,
  progress,
}: {
  i: number;
  title: string;
  badge: string;
  more: string;
  progress: MotionValue<number>;
}) {
  const pose = FAN_POSE[i];
  const x = useTransform(progress, [0, 1], ["0%", `${pose.x * 100}%`]);
  const y = useTransform(progress, [0, 1], [180, pose.y]);
  const rotate = useTransform(progress, [0, 1], [0, pose.r]);
  return (
    <motion.div
      style={{ x, y, rotate, zIndex: i === 2 ? 10 : 6 - Math.abs(2 - i) }}
      className="absolute left-1/2 top-0 -ml-[9vw] w-[18vw] min-w-[180px] rounded-[22px] bg-white p-[12px] shadow-[0_30px_60px_-20px_rgba(41,41,25,0.35),0_0_0_1px_rgba(41,41,25,0.05)]"
    >
      <div className="flex items-center justify-between px-1 pb-2 font-[family-name:var(--font-ed-ui)] text-[12px] font-semibold text-ed-ink">
        <span className="flex items-center gap-1">
          <span className="inline-block h-[10px] w-[10px] rounded-full border-2 border-ed-violet" />
          Zecosia
        </span>
        <span className="rounded-full bg-black/5 px-2 py-[2px] text-[10px] font-medium text-ed-muted">{badge}</span>
      </div>
      <div className="aspect-[4/3] rounded-[12px]" style={{ background: FAN_ART[i % FAN_ART.length] }} />
      <p className="px-2 pt-3 text-center font-[family-name:var(--font-ed-ui)] text-[15px] font-semibold leading-[1.15] tracking-[-0.01em] text-ed-ink">
        {title}
      </p>
      <p className="pb-2 pt-3 text-center font-[family-name:var(--font-ed-ui)] text-[11px] text-ed-muted">{more} ›</p>
    </motion.div>
  );
}

export function Fan({ cards, badge, more }: { cards: string[]; badge: string; more: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  return (
    <div ref={ref} className="relative mt-16 h-[460px] overflow-visible lg:mt-[10vw] lg:h-[30vw]">
      {cards.map((c, i) => (
        <FanCard key={i} i={i} title={c} badge={badge} more={more} progress={scrollYProgress} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Noktalı tuval + yazılan istem (referans: Workflow automations)       */
/* ------------------------------------------------------------------ */

export function Canvas({ prompt, placeholder }: { prompt: string; placeholder: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6 });
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    setTyped("");
    const t = window.setInterval(() => {
      i++;
      setTyped(prompt.slice(0, i));
      if (i >= prompt.length) window.clearInterval(t);
    }, 45);
    return () => window.clearInterval(t);
  }, [inView, prompt]);

  return (
    <div
      ref={ref}
      className="ed-dots relative flex aspect-square w-full max-w-[470px] items-center justify-center rounded-[14px] border border-ed-ink/15"
    >
      <div className="w-[62%] min-w-[220px] rounded-[10px] bg-white p-3 shadow-[0_12px_30px_-12px_rgba(41,41,25,0.35)]">
        <p className="min-h-[2.6em] font-[family-name:var(--font-ed-ui)] text-[12px] leading-[1.3] text-ed-ink">
          <span className="mr-1 inline-block h-[10px] w-[10px] translate-y-[1px] rounded-[3px] bg-ed-violet" />
          {typed || <span className="text-ed-faint">{placeholder}</span>}
          <span className="ml-[1px] inline-block h-[12px] w-px translate-y-[2px] bg-ed-ink [animation:ed-caret_1s_steps(1)_infinite]" />
        </p>
        <div className="mt-2 flex justify-end gap-2 text-ed-faint">
          <span className="h-[14px] w-[14px] rounded-full border border-current" />
          <span className="h-[14px] w-[14px] rounded-full bg-ed-violet" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* İkili görsel kartlar + sohbet balonu (referans: Studio-quality photos) */
/* ------------------------------------------------------------------ */

export function Duo({
  items,
  cta,
}: {
  items: { label: string; text: string; prompt: string; tone: number }[];
  cta: string;
}) {
  return (
    <div className="mt-16 grid gap-6 lg:mt-[6vw] lg:grid-cols-2 lg:gap-[0.6vw]">
      {items.map((it, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: EASE, delay: i * 0.1 }}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Painting tone={it.tone} className="absolute inset-0" />
            <div className="absolute left-1/2 top-1/2 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-[14px] bg-white/95 p-3 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] backdrop-blur">
              <div className="flex items-center justify-between gap-3">
                <span className="font-[family-name:var(--font-ed-ui)] text-[13px] text-ed-ink">{it.prompt}</span>
                <span className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-ed-violet text-[11px] text-white">↑</span>
              </div>
            </div>
          </div>
          <p className="ed-label mt-3 text-ed-ink">{it.label}</p>
          <p className="ed-small mt-1 max-w-[30em] text-ed-ink/80">{it.text}</p>
          <div className="mt-3">
            <Pill>{cta}</Pill>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Ürün ızgarası tarayıcı kartı (referans: Generate theme edits)        */
/* ------------------------------------------------------------------ */

const PRODUCTS: { kind: GarmentKind; color: string; name: [string, string]; price: string }[] = [
  { kind: "jacket", color: "#2e3a2c", name: ["Arazi ceketi", "Field jacket"], price: "₺2.490" },
  { kind: "tshirt", color: "#e9e4da", name: ["Pamuk tişört", "Cotton tee"], price: "₺590" },
  { kind: "pants", color: "#233a7a", name: ["Geniş paça jean", "Wide-leg jeans"], price: "₺1.390" },
  { kind: "dress", color: "#7a2c3a", name: ["Saten elbise", "Satin dress"], price: "₺1.890" },
  { kind: "skirt", color: "#c79a62", name: ["Pileli etek", "Pleated skirt"], price: "₺990" },
  { kind: "shorts", color: "#7d8a5a", name: ["Kargo şort", "Cargo shorts"], price: "₺790" },
  { kind: "jacket", color: "#b8552f", name: ["Süet ceket", "Suede jacket"], price: "₺3.290" },
  { kind: "pants", color: "#4a4a4a", name: ["Kumaş pantolon", "Tailored trousers"], price: "₺1.190" },
  { kind: "tshirt", color: "#7fa7cf", name: ["Polo yaka", "Polo shirt"], price: "₺690" },
  { kind: "dress", color: "#1c1c1c", name: ["Siyah midi", "Black midi"], price: "₺1.690" },
];
const STORE_NAV = { tr: ["Tümü", "Üst", "Alt"], en: ["All", "Tops", "Bottoms"] };

export function Products({ store, lang }: { store: string; lang: string }) {
  const en = lang === "en";
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.4, ease: EASE }}
      className="mx-auto mt-16 w-full max-w-[860px] overflow-hidden rounded-[10px] bg-white shadow-[0_40px_80px_-30px_rgba(41,41,25,0.45)] lg:mt-[5vw] lg:w-[56vw]"
    >
      <div className="flex items-center justify-between bg-[#163a4a] px-5 py-3 font-[family-name:var(--font-ed-ui)] text-[9px] uppercase tracking-[0.12em] text-white/80">
        <span className="flex gap-4">
          {STORE_NAV[en ? "en" : "tr"].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
        <span className="font-[family-name:var(--font-ed-swash)] text-[20px] normal-case tracking-normal text-white">{store}</span>
        <span className="flex gap-3">
          <span className="h-[10px] w-[10px] rounded-full border border-white/70" />
          <span className="h-[10px] w-[10px] rounded-[2px] border border-white/70" />
        </span>
      </div>
      <Painting tone={8} className="h-[120px] lg:h-[9vw]" />
      <ul className="grid grid-cols-3 gap-x-4 gap-y-6 p-5 sm:grid-cols-5">
        {PRODUCTS.map((p, i) => (
          <li key={i}>
            <div className="aspect-square bg-[#f4f4f2] p-[12%]">
              <Garment kind={p.kind} color={p.color} />
            </div>
            <p className="mt-2 font-[family-name:var(--font-ed-ui)] text-[9px] leading-tight text-ed-ink">{p.name[en ? 1 : 0]}</p>
            <p className="font-[family-name:var(--font-ed-ui)] text-[9px] text-ed-muted">{p.price}</p>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Komut bulutu — derinliğe göre farklı hızda kayar (referans: /seo-…)  */
/* ------------------------------------------------------------------ */

// Deterministik yerleşim: [x%, y%, derinlik 0–1]
const TAG_POS: [number, number, number][] = [
  [28, 4, 0.7], [70, 10, 0.75], [14, 15, 0.3], [6, 24, 0.2], [24, 30, 1], [62, 30, 0.35],
  [80, 22, 0.15], [5, 40, 0.3], [56, 40, 0.4], [16, 52, 0.55], [52, 54, 0.95], [76, 50, 0.25],
  [10, 64, 0.35], [66, 68, 0.2], [3, 74, 0.15], [30, 80, 0.85], [72, 80, 0.3], [20, 92, 0.6],
  [52, 92, 0.65], [86, 64, 0.2],
];

function Tag({ text, pos, progress }: { text: string; pos: [number, number, number]; progress: MotionValue<number> }) {
  const [x, y, depth] = pos;
  const ty = useTransform(progress, [0, 1], [180 * depth, -180 * depth]);
  return (
    <motion.span
      style={{
        left: `${x}%`,
        top: `${y}%`,
        y: ty,
        fontSize: `${10 + depth * 26}px`,
        opacity: 0.35 + depth * 0.65,
      }}
      className="absolute whitespace-nowrap font-[family-name:var(--font-ed-serif)] leading-none tracking-[-0.03em] text-ed-ink"
    >
      {text}
    </motion.span>
  );
}

export function Tags({ tags }: { tags: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <div ref={ref} className="relative mt-10 h-[520px] lg:h-[40vw]" aria-hidden="true">
      {tags.map((t, i) => (
        <Tag key={t} text={t} pos={TAG_POS[i % TAG_POS.length]} progress={scrollYProgress} />
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Küçük özellik tablosu (referans: Wide-mode / Target selection…)      */
/* ------------------------------------------------------------------ */

export function Table({ rows, className = "" }: { rows: Row[]; className?: string }) {
  return (
    <dl className={`grid gap-x-[3vw] gap-y-5 lg:grid-cols-2 ${className}`}>
      {rows.map((r) => (
        <div key={r.label} className="grid grid-cols-[38%_1fr] gap-4">
          <dt className="ed-small font-bold leading-[1.3] text-ed-ink">{r.label}</dt>
          <dd className="ed-small leading-[1.3] text-ed-muted/80">{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}
