"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import PhoneFrame from "@/components/phone/PhoneFrame";
import StoreBadges from "@/components/StoreBadges";
import { FLATLAY_LAYERS } from "@/components/hero/flatlayLayers";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;
const TITANIUM = "#9a6e4c"; // markanın kahve/taba tonlarına uyan bronz kenar

const layerSrc = (id: string) => FLATLAY_LAYERS.find((l) => l.id === id)?.src ?? "";

/**
 * Özellikler: solda "Çek" (kamera + bulunan parçalar), sağda "Anlat" (sesli asistan).
 * lg+ ölçüler referanstan (1891px tam ekran) vw'ye çevrildi: içerik ~%59 genişlik, telefon ~29vw.
 */
export default function Features({ dict, lang }: { dict: Dictionary["features"]; lang: Locale }) {
  const reduce = useReducedMotion() ?? false;
  const rise = (delay = 0, y = 60) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.3 },
          transition: { duration: 1.2, ease: EASE_OUT_EXPO, delay },
        };

  return (
    <section id="features" className="imsg-font relative overflow-hidden bg-background px-4 py-24 text-[#111] lg:py-[6vw]">
      <motion.header {...rise(0, 30)} className="mx-auto max-w-[900px] text-center lg:max-w-[60vw]">
        <h2 className="text-[38px] font-semibold leading-[1.05] tracking-[-0.035em] md:text-[52px] lg:text-[clamp(36px,3vw,64px)]">
          {dict.title}
        </h2>
        <p className="mt-3 text-[18px] text-black/50 lg:text-[clamp(16px,1.35vw,26px)]">{dict.subtitle}</p>
      </motion.header>

      <div className="mx-auto mt-16 grid max-w-[1180px] gap-20 lg:mt-[3.5vw] lg:max-w-[60vw] lg:grid-cols-2 lg:gap-[2vw]">
        {/* ÇEK */}
        <article className="flex flex-col items-center text-center">
          <div className="relative flex h-[440px] w-full items-end justify-center lg:h-[30vw]">
            {/* Arkadaki telefon: bulunan parçalar */}
            <motion.div {...rise(0.25, 90)} className="absolute bottom-[4%] left-1/2 h-[86%] translate-x-[-1%]">
              <PhoneFrame className="h-full" titanium={TITANIUM}>
                <FoundList snap={dict.snap} reduce={reduce} />
              </PhoneFrame>
            </motion.div>
            {/* Öndeki telefon: kamera */}
            <motion.div {...rise(0.1, 60)} className="absolute bottom-[10%] right-1/2 z-10 h-[94%] translate-x-[10%]">
              <PhoneFrame className="h-full" titanium={TITANIUM} screen="bg-black" darkStatus>
                <CameraScreen label={dict.snap.scanning} />
              </PhoneFrame>
            </motion.div>
            <AppIcon className="absolute bottom-0 left-1/2 z-20 -translate-x-[120%]" />
          </div>

          <motion.h3 {...rise(0.2, 24)} className="mt-6 text-[36px] font-semibold leading-[1.05] tracking-[-0.035em] lg:mt-[1.4vw] lg:text-[clamp(28px,2.6vw,52px)]">
            <Bracketed>{dict.snap.word}</Bracketed> {dict.snap.rest}
          </motion.h3>
          <motion.p {...rise(0.3, 24)} className="mt-5 max-w-[480px] text-[17px] leading-[1.45] text-black/50 lg:mt-[1.3vw] lg:max-w-[27vw] lg:text-[clamp(15px,1.06vw,20px)]">
            {dict.snap.desc}
          </motion.p>
        </article>

        {/* ANLAT */}
        <article className="flex flex-col items-center text-center">
          <div className="relative flex h-[440px] w-full items-end justify-center lg:h-[30vw]">
            <motion.div {...rise(0.15, 70)} className="absolute bottom-[8%] left-1/2 h-[94%] -translate-x-1/2">
              <PhoneFrame
                className="h-full"
                titanium={TITANIUM}
                screen="bg-[linear-gradient(180deg,#121214_0%,#121214_55%,#1b2a4a_100%)]"
                darkStatus
              >
                <VoiceScreen voice={dict.voice} reduce={reduce} />
              </PhoneFrame>
            </motion.div>
            <AppIcon className="absolute bottom-0 left-1/2 z-20 -translate-x-1/2" />
          </div>

          <motion.h3 {...rise(0.2, 24)} className="mt-6 text-[36px] font-semibold leading-[1.05] tracking-[-0.035em] lg:mt-[1.4vw] lg:text-[clamp(28px,2.6vw,52px)]">
            {dict.voice.before} <Waveform /> {dict.voice.after}
          </motion.h3>
          <motion.p {...rise(0.3, 24)} className="mt-5 max-w-[480px] text-[17px] leading-[1.45] text-black/50 lg:mt-[1.3vw] lg:max-w-[27vw] lg:text-[clamp(15px,1.06vw,20px)]">
            {dict.voice.desc}
          </motion.p>
        </article>
      </div>

      <motion.div {...rise(0.1, 24)} className="mt-16 lg:mt-[3.5vw]">
        <StoreBadges lang={lang} />
      </motion.div>
    </section>
  );
}

/* ---------- Ekranlar ---------- */

/** Kamera: masadaki kıyafetler, köşe işaretleri ve aşağı-yukarı giden tarama çizgisi. */
function CameraScreen({ label }: { label: string }) {
  return (
    <div className="relative flex flex-1 flex-col">
      <div className="flex items-center justify-between px-[6%] py-[3%]">
        <CloseIcon />
        <span className="text-[4cqw] font-semibold">{label}</span>
        <span className="w-[7cqw]" />
      </div>
      <div className="relative mx-[5%] mt-[2%] aspect-[3/4] overflow-hidden rounded-[6cqw]">
        <Image src="/features/camera-feed.webp" alt="" fill sizes="300px" className="object-cover" />
        {/* Köşe işaretleri */}
        {["left-[5%] top-[5%] border-l-[0.9cqw] border-t-[0.9cqw] rounded-tl-[3cqw]",
          "right-[5%] top-[5%] border-r-[0.9cqw] border-t-[0.9cqw] rounded-tr-[3cqw]",
          "left-[5%] bottom-[5%] border-b-[0.9cqw] border-l-[0.9cqw] rounded-bl-[3cqw]",
          "right-[5%] bottom-[5%] border-b-[0.9cqw] border-r-[0.9cqw] rounded-br-[3cqw]",
        ].map((c) => (
          <span key={c} className={`absolute h-[12%] w-[16%] border-white ${c}`} />
        ))}
        {/* Tarama çizgisi */}
        <span className="feature-scan absolute inset-x-[5%] top-[8%] h-[16%] bg-[linear-gradient(180deg,transparent,rgba(10,132,255,0.35)_80%,#5eb0ff)]" />
      </div>
      {/* Deklanşör */}
      <div className="mt-auto flex justify-center pb-[12%]">
        <span className="flex h-[18cqw] w-[18cqw] items-center justify-center rounded-full border-[1cqw] border-white/90">
          <span className="h-[14cqw] w-[14cqw] rounded-full bg-white" />
        </span>
      </div>
    </div>
  );
}

/** Bulunan parçalar listesi: görünür olunca satırlar sırayla gelir ve "Eklendi" olur. */
function FoundList({ snap, reduce }: { snap: Dictionary["features"]["snap"]; reduce: boolean }) {
  return (
    <div className="flex flex-1 flex-col px-[6%]">
      <div className="flex items-center justify-between py-[4%]">
        <span className="text-[3.6cqw] font-medium text-[#8e8e93]">{snap.found}</span>
        <span className="flex h-[7cqw] w-[7cqw] items-center justify-center rounded-full bg-[#0a84ff] text-white">
          <Check />
        </span>
      </div>
      <p className="text-[7.6cqw] font-bold tracking-[-0.03em] text-black">{snap.title}</p>
      <ul className="mt-[5%] space-y-[2.6cqw]">
        {snap.items.map((it, i) => (
          <motion.li
            key={it.id}
            initial={reduce ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 0.6 + i * 0.25 }}
            className="flex items-center gap-[3cqw] rounded-[4cqw] bg-white p-[2.4cqw] shadow-[0_0_0_1px_rgba(0,0,0,0.04)]"
          >
            <span className="relative h-[15cqw] w-[15cqw] shrink-0 rounded-[3cqw] bg-[#f3f1ec]">
              <Image src={layerSrc(it.id)} alt="" fill sizes="60px" className="object-contain p-[12%]" />
            </span>
            <span className="min-w-0 flex-1 text-left">
              <span className="block truncate text-[3.9cqw] font-semibold text-black">{it.name}</span>
              <span className="block truncate text-[3.2cqw] text-[#8e8e93]">{it.tag}</span>
            </span>
            <span className="shrink-0 rounded-full bg-[#e8f2ff] px-[2.4cqw] py-[1cqw] text-[3cqw] font-semibold text-[#0a84ff]">
              {snap.added}
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** Sesli asistan: öneri, kelime kelime beliren konuşma metni, hareketli ses dalgası. */
function VoiceScreen({ voice, reduce }: { voice: Dictionary["features"]["voice"]; reduce: boolean }) {
  const words = voice.transcript.split(" ");
  return (
    <div className="flex flex-1 flex-col px-[7%]">
      <div className="flex items-center justify-between py-[3%]">
        <CloseIcon />
        <span className="text-[4cqw] font-semibold">{voice.title}</span>
        <span className="w-[7cqw]" />
      </div>

      <div className="mt-[30%] text-center">
        <p className="text-[3.6cqw] font-medium text-white/60">{voice.try}</p>
        <p className="mt-[1.5cqw] text-[5.4cqw] font-semibold">{voice.example}</p>
      </div>

      <p className="mt-auto text-left text-[4.2cqw] leading-[1.35] text-white/90">
        {words.map((w, i) => (
          <motion.span
            key={i}
            initial={reduce ? false : { opacity: 0.12 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.25, delay: 0.8 + i * 0.12 }}
          >
            {w}{" "}
          </motion.span>
        ))}
      </p>

      {/* Ses dalgası + duraklat + onay */}
      <div className="mb-[12%] mt-[6%] flex items-center gap-[3cqw]">
        <div className="flex h-[10cqw] flex-1 items-center gap-[0.9cqw]">
          {Array.from({ length: 28 }, (_, i) => (
            <span
              key={i}
              className="feature-bar w-[0.9cqw] flex-1 rounded-full bg-white/85"
              style={{ animationDelay: `${(i * 137) % 900}ms`, height: `${30 + ((i * 53) % 70)}%` }}
            />
          ))}
        </div>
        <span className="flex h-[11cqw] w-[11cqw] items-center justify-center rounded-full bg-[#0a84ff]">
          <span className="flex gap-[1cqw]">
            <span className="h-[3.6cqw] w-[1cqw] rounded-full bg-white" />
            <span className="h-[3.6cqw] w-[1cqw] rounded-full bg-white" />
          </span>
        </span>
        <span className="flex h-[11cqw] w-[11cqw] items-center justify-center rounded-full bg-white/10 text-white/50">
          <Check />
        </span>
      </div>
    </div>
  );
}

/* ---------- Başlık süsleri ---------- */

/** Kelimenin etrafında kamera vizörü gibi köşe işaretleri. */
function Bracketed({ children }: { children: React.ReactNode }) {
  const c = "absolute h-[0.32em] w-[0.24em] border-current";
  return (
    <span className="relative mx-[0.1em] inline-block px-[0.16em]">
      <span className={`${c} left-0 top-[0.02em] rounded-tl-[0.1em] border-l-[0.07em] border-t-[0.07em]`} />
      <span className={`${c} right-0 top-[0.02em] rounded-tr-[0.1em] border-r-[0.07em] border-t-[0.07em]`} />
      <span className={`${c} bottom-[-0.08em] left-0 rounded-bl-[0.1em] border-b-[0.07em] border-l-[0.07em]`} />
      <span className={`${c} bottom-[-0.08em] right-0 rounded-br-[0.1em] border-b-[0.07em] border-r-[0.07em]`} />
      {children}
    </span>
  );
}

/** Yazının içinde küçük hareketli ses dalgası. */
function Waveform() {
  const heights = [35, 60, 90, 55, 100, 70, 40, 80, 50];
  return (
    <span className="mx-[0.05em] inline-flex h-[0.8em] items-center gap-[0.06em] align-[-0.06em]" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className="feature-bar w-[0.07em] rounded-full bg-current"
          style={{ height: `${h}%`, animationDelay: `${i * 110}ms` }}
        />
      ))}
    </span>
  );
}

/* ---------- Küçük parçalar ---------- */

function AppIcon({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-[56px] w-[56px] items-center justify-center rounded-[14px] lg:h-[3.4vw] lg:w-[3.4vw] lg:rounded-[0.85vw] lg:text-[1.4vw] bg-[linear-gradient(160deg,#2a2a2c,#0d0d0e)] text-[26px] font-bold tracking-[-0.04em] text-white shadow-[0_12px_24px_-10px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(255,255,255,0.08)] ${className}`}
      aria-hidden="true"
    >
      z.
    </div>
  );
}

function CloseIcon() {
  return (
    <span className="flex h-[7cqw] w-[7cqw] items-center justify-center rounded-full bg-white/15">
      <svg viewBox="0 0 16 16" className="h-[55%] w-[55%]" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="h-[60%] w-[60%]" fill="none" stroke="currentColor" strokeWidth="2.4">
      <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
