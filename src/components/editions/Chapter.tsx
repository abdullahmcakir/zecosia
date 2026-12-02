"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Painting from "./Painting";
import ShaderPainting from "./ShaderPainting";
import PaintingOverlay, { Placed } from "./PaintingOverlay";
import { Phone, ShoppingBag, Sunglasses } from "./objects";
import Swash from "./Swash";
import Pill from "./Pill";
import TornEdge from "./TornEdge";
import VideoCard from "./VideoCard";
import { Canvas, Duo, Fan, Products, Table, Tags } from "./visuals";
import type { Chapter as ChapterData, EditionsDict, Feature } from "@/i18n/editions";

const EASE = [0.19, 1, 0.22, 1] as const;
const BEIGE = "#dcdcd0";

const reveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 1.2, ease: EASE },
} as const;

/* ---------------- Açılış: tablo + dev başlık + ifade ---------------- */

function Opener({
  data,
  dict,
  children,
}: {
  data: ChapterData;
  dict: EditionsDict;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Bölüm ekrana girerken: gravür → renkli, tablo hafif yakınlaşmadan normale
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const etched = useTransform(enter, [0, 0.55, 1], [1, 1, 0]);
  const scale = useTransform(enter, [0, 1], [1.12, 1]);
  // Başlık parallax
  const { scrollYProgress: through } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(through, [0, 1], ["0%", "-35%"]);

  return (
    <div ref={ref} data-theme="dark" className="relative">
      {/* Sabit tablo arka planı */}
      <div className="sticky top-0 -mb-[100svh] h-svh overflow-hidden">
        {data.image ? (
          // Gerçek tablo: WebGL — gravürden renkliye geçiş shader'da
          <>
            <ShaderPainting src={data.image} mode="right" right={0.97} etch={etched} zoom={scale} dim={0.3} />
            {data.id === "asistan" && (
              // Bronzino portresine modern objeler (referanstaki laptop/maske karşılığı)
              <PaintingOverlay aspect={1893 / 2400} mode="right" right={0.97} zoom={scale} etch={etched}>
                <Placed u={0.4055} v={0.1615} w={0.126} rotate={-1.5}>
                  <Sunglasses />
                </Placed>
                {/* belindeki sağ eliyle tutuyor */}
                <Placed u={0.47} v={0.6} w={0.105} rotate={9}>
                  <Phone w={0.105} {...dict.phone} />
                </Placed>
                <Placed u={0.66} v={0.745} w={0.2} rotate={3}>
                  <ShoppingBag />
                </Placed>
              </PaintingOverlay>
            )}
          </>
        ) : (
          <>
            <motion.div style={{ scale }} className="absolute inset-0">
              <Painting tone={data.tone} className="absolute inset-0" label="görsel alanı" />
            </motion.div>
            <motion.div style={{ opacity: etched }} className="absolute inset-0">
              <Painting tone={data.tone} etched className="absolute inset-0" />
            </motion.div>
          </>
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
      </div>

      <div className="ed-gutter relative z-10">
        <motion.h2 style={{ y: titleY }} className="ed-title pb-[14svh] pt-[58svh] text-ed-cream">
          {data.title}
        </motion.h2>

        <div className="pb-[22svh]">
          <motion.p {...reveal} className="ed-statement max-w-[62vw] text-ed-cream max-lg:max-w-none">
            <Swash text={data.statement} />
          </motion.p>
          {data.video && (
            <motion.div {...reveal}>
              <VideoCard
                tone={(data.tone + 6) % 12}
                label={dict.playLabel}
                // Gerçek video gelene kadar: girişteki freskin el detayı
                src={data.image ? "/paintings/creation-of-adam.webp" : undefined}
                position="39% 47%"
                className="mt-8 w-[25.5vw] min-w-[260px]"
              />
            </motion.div>
          )}
        </div>

        {children}
      </div>
    </div>
  );
}

/* ---------------- Özellik bloğu ---------------- */

function FeatureBlock({ f, cta, lang }: { f: Feature; cta: string; lang: string }) {
  const text = f.label ? (
    <motion.div {...reveal}>
      <p className="ed-label text-ed-ink">{f.label}</p>
      <p className="ed-body mt-2 max-w-[38.7vw] text-ed-ink max-lg:max-w-none">{f.text}</p>
      <div className="mt-3">
        <Pill>{cta}</Pill>
      </div>
    </motion.div>
  ) : null;

  const v = f.visual;
  if (v?.kind === "canvas") {
    // Referansta metin solda, tuval sağda
    return (
      <div className="mt-[4vw] grid items-center gap-10 lg:grid-cols-[1fr_31vw]">
        {text}
        <Canvas prompt={v.prompt} placeholder={v.placeholder} />
      </div>
    );
  }

  return (
    <div className="mt-[3vw]">
      {text}
      {v?.kind === "fan" && <Fan cards={v.cards} badge={v.badge} more={v.more} />}
      {v?.kind === "duo" && <Duo items={v.items} cta={cta} />}
      {v?.kind === "products" && <Products store={v.store} lang={lang} />}
      {v?.kind === "tags" && <Tags tags={v.tags} />}
      {v?.kind === "table" && <Table rows={v.rows} className="mt-[6vw] border-t border-ed-ink/15 pt-[3vw]" />}
    </div>
  );
}

/* ---------------- Bölüm ---------------- */

export default function Chapter({
  data,
  dict,
  index,
  lang,
}: {
  data: ChapterData;
  dict: EditionsDict;
  index: number;
  lang: string;
}) {
  /* Son bölüm: siyah, çizgili, yıldızlı */
  if (data.finale) {
    return (
      <section id={`ed-${data.id}`} data-chapter={index} className="relative">
        <div data-theme="dark" className="relative overflow-hidden bg-black">
          <StarField />
          <div className="ed-gutter relative z-10">
            <motion.h2 {...reveal} className="ed-title pb-[10svh] pt-[40svh] text-ed-cream">
              {data.title}
            </motion.h2>
            <motion.p {...reveal} className="ed-statement max-w-[62vw] pb-[12svh] text-ed-cream max-lg:max-w-none">
              <Swash text={data.statement} />
            </motion.p>
            <motion.div {...reveal}>
              <VideoCard tone={3} label={dict.playLabel} className="w-full" />
              <div className="flex flex-col gap-3 bg-black/60 py-4 text-ed-cream">
                <p className="ed-small max-w-[40em] font-bold">{data.finale.caption}</p>
                <div>
                  <Pill dark>{dict.cta}</Pill>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <div data-theme="light" className="relative bg-ed-cream">
          <div className="ed-gutter py-[6vw]">
            <Table rows={data.finale.rows} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id={`ed-${data.id}`} data-chapter={index} className="relative">
      <Opener data={data} dict={dict}>
        {/* Kısa bölüm: tablonun üstünde krem panel + bej tablo */}
        {data.panel && (
          <motion.div {...reveal} className="pb-[16svh]">
            <div className="grid gap-[1.5vw] bg-ed-cream p-4 lg:grid-cols-2 lg:p-[0.5vw]">
              {data.panel.items.map((it) => (
                <div key={it.label} className="pb-3">
                  <Painting tone={it.tone} className="aspect-[16/10]" />
                  <p className="ed-label mt-3 text-ed-ink">{it.label}</p>
                  <p className="ed-small mt-1 max-w-[30em] text-ed-ink/80">{it.text}</p>
                  <div className="mt-3">
                    <Pill>{dict.cta}</Pill>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-ed-beige px-4 py-6 lg:px-[0.5vw] lg:py-[2vw]">
              <Table rows={data.panel.rows} />
            </div>
          </motion.div>
        )}
      </Opener>

      {/* Uzun bölüm: yırtık kenarlı bej alan + gruplar */}
      {data.groups && (
        <div data-theme="light" className="relative z-10" style={{ backgroundColor: BEIGE }}>
          <TornEdge color={BEIGE} seed={index * 13 + 5} className="absolute inset-x-0 top-0 -translate-y-[calc(100%-1px)]" />
          <div className="ed-gutter pb-[10vw] pt-[3vw]">
            {data.groups.map((g) => (
              <div key={g.heading} className="pt-[6vw]">
                <motion.h3 {...reveal} className="ed-statement -ml-[1vw] text-ed-ink max-lg:ml-0">
                  <Swash text={g.heading} />
                </motion.h3>
                {g.features.map((f, i) => (
                  <FeatureBlock key={i} f={f} cta={dict.cta} lang={lang} />
                ))}
              </div>
            ))}
          </div>
          <TornEdge color={BEIGE} seed={index * 17 + 3} flip className="absolute inset-x-0 bottom-0 translate-y-[calc(100%-1px)]" />
        </div>
      )}
    </section>
  );
}

/* ---------------- Yıldız alanı + altın oran çizgileri (finale) ---------------- */

const STARS: [number, number, number][] = [
  [8, 12, 1.2], [22, 40, 2], [35, 18, 1], [48, 66, 1.4], [61, 25, 2.2], [74, 52, 1], [88, 14, 1.6],
  [93, 70, 2.4], [15, 78, 1.2], [42, 88, 1.8], [67, 82, 1], [80, 36, 1.3], [28, 58, 1], [55, 8, 1.5],
];

function StarField() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <GoldenLines className="absolute inset-0 h-full w-full opacity-60" />
      {STARS.map(([x, y, s], i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: s * 3,
            height: s * 3,
            boxShadow: `0 0 ${s * 8}px rgba(255,255,255,.7)`,
            animation: `ed-twinkle ${3 + (i % 4)}s ease-in-out ${i * 0.3}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/** Referanstaki altın oran ızgarası (giriş ve finalde). */
export function GoldenLines({ className = "", draw = false }: { className?: string; draw?: boolean }) {
  const stroke = { stroke: "rgba(247,247,238,.14)", strokeWidth: 1, fill: "none", vectorEffect: "non-scaling-stroke" as const };
  const lines = [
    "M0 0 L1000 600", "M1000 0 L0 600", "M0 180 L380 180", "M620 316 L1000 316",
    "M380 0 L380 600", "M620 0 L620 600", "M245 100 L245 180", "M755 316 L755 400",
    "M500 0 L500 600", "M245 100 L380 100", "M620 400 L755 400",
  ];
  return (
    <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className={className} aria-hidden="true">
      {lines.map((d, i) => (
        <path
          key={i}
          d={d}
          {...stroke}
          pathLength={1}
          style={draw ? { strokeDasharray: 1, strokeDashoffset: 1, animation: `ed-draw 1.8s cubic-bezier(.19,1,.22,1) ${i * 0.08}s forwards` } : undefined}
        />
      ))}
      <circle cx="500" cy="-60" r="300" {...stroke} pathLength={1} style={draw ? { strokeDasharray: 1, strokeDashoffset: 1, animation: "ed-draw 2.4s cubic-bezier(.19,1,.22,1) .3s forwards" } : undefined} />
      <circle cx="500" cy="660" r="300" {...stroke} pathLength={1} style={draw ? { strokeDasharray: 1, strokeDashoffset: 1, animation: "ed-draw 2.4s cubic-bezier(.19,1,.22,1) .45s forwards" } : undefined} />
    </svg>
  );
}
