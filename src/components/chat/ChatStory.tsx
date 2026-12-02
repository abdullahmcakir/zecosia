"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { FLATLAY_LAYERS } from "@/components/hero/flatlayLayers";
import PhoneMockup from "./PhoneMockup";
import type { Dictionary } from "@/i18n/dictionaries";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

/*
 * Kaydırmayla ilerleyen iMessage sohbeti (Hoy mantığı). Bölüm uzun, içerik ekrana sabit;
 * scroll ilerlemesi (0–1) hangi mesajların göründüğünü, hangi görselin odakta olduğunu ve
 * alttaki başlığı belirler. Adımlar eşit aralıklı: her adım yaklaşık aynı kaydırma mesafesi.
 */
const TIMELINE = {
  ask: 0.03,
  typing1: [0.08, 0.13] as const,
  pick: 0.13,
  wardrobe: 0.17,
  wardrobeFocus: [0.21, 0.42] as const,
  picks: [0.25, 0.29, 0.33, 0.37], // gardıroptaki parçalar sırayla seçilir
  typing2: [0.44, 0.49] as const,
  outfit: 0.49,
  love: 0.7,
  reaction: 0.74,
  checklist: 0.78,
  checks: [0.82, 0.85, 0.88, 0.91],
  reminder: 0.95,
  captions: [0, 0.17, 0.49, 0.78], // dict.captions ile aynı sırada
};

// Gardırop ızgarasında seçilecek parçalar (flat-lay katman id'leri), TIMELINE.picks sırasıyla
const PICKED = ["right-outfit", "loafers", "sweater", "watch"];

// Hızlı, sönümlü yay: ekran kaydırmayı anında takip eder, kaydırma bitince salınmaz
const SPRING = { type: "spring" as const, stiffness: 420, damping: 42, mass: 0.8 };

type Side = "me" | "them";
type Item =
  | { id: string; side: Side; kind: "text"; text: string }
  | { id: string; side: Side; kind: "typing" }
  | { id: string; side: Side; kind: "wardrobe" }
  | { id: string; side: Side; kind: "outfit" }
  | { id: string; side: Side; kind: "checklist" }
  | { id: string; kind: "time" | "reminder" };
type Msg = Exclude<Item, { kind: "time" | "reminder" }>;
const isMsg = (it: Item | undefined): it is Msg => !!it && "side" in it;

export default function ChatStory({ dict }: { dict: Dictionary["chat"] }) {
  const reduce = useReducedMotion() ?? false;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [p, setP] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(Math.round(v * 500) / 500));

  const T = TIMELINE;
  const within = (r: readonly [number, number]) => p >= r[0] && p < r[1];
  // Yalnızca gardırop adımı odaklanır (telefon mockup'ı); kombin kartı sohbette normal boyutta kalır
  const focus = within(T.wardrobeFocus) ? "wardrobe" : null;
  const pickedCount = T.picks.filter((t) => p >= t).length;
  const checkedCount = T.checks.filter((t) => p >= t).length;
  const captionIndex = Math.max(0, T.captions.filter((t) => p >= t).length - 1);
  const phoneOpen = focus === "wardrobe";

  const items: Item[] = [{ id: "time", kind: "time" }];
  if (p >= T.ask) items.push({ id: "ask", side: "me", kind: "text", text: dict.ask });
  if (within(T.typing1)) items.push({ id: "typing1", side: "them", kind: "typing" });
  if (p >= T.pick) items.push({ id: "pick", side: "them", kind: "text", text: dict.botPick });
  if (p >= T.wardrobe) items.push({ id: "wardrobe", side: "them", kind: "wardrobe" });
  if (within(T.typing2)) items.push({ id: "typing2", side: "them", kind: "typing" });
  if (p >= T.outfit) items.push({ id: "outfit", side: "them", kind: "outfit" });
  if (p >= T.love) items.push({ id: "love", side: "me", kind: "text", text: dict.love });
  if (p >= T.checklist) items.push({ id: "checklist", side: "them", kind: "checklist" });
  if (p >= T.reminder) items.push({ id: "reminder", kind: "reminder" });

  // "İletildi": kullanıcının en son mesajının altında
  const lastMine = [...items].reverse().find((it) => isMsg(it) && it.side === "me")?.id;

  const enter = (dim: boolean) =>
    reduce
      ? { initial: false as const, animate: { opacity: dim ? 0.12 : 1 } }
      : {
        initial: { opacity: 0, y: 14, scale: 0.97 },
        animate: { opacity: dim ? 0.12 : 1, y: 0, scale: 1 },
        exit: { opacity: 0, scale: 0.97, transition: { duration: 0.15 } },
      };
  const layoutTransition = reduce ? { duration: 0 } : SPRING;
  // Giriş/soluklaşma hızlı tween; konum değişimleri (layout) yay ile
  const itemTransition = reduce ? { duration: 0 } : { duration: 0.3, ease: EASE_OUT_EXPO, layout: SPRING };

  return (
    <section ref={ref} id="chat" className={`relative bg-background ${reduce ? "" : "h-[480svh]"}`}>
      <h2 className="sr-only">{dict.srTitle}</h2>

      <div className="imsg-font sticky top-0 flex h-svh flex-col overflow-hidden">
        {/* Sohbet başlığı: iMessage'daki kişi avatarı + adı */}
        <div className="relative z-20 flex flex-col items-center pt-[7svh]">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[linear-gradient(180deg,#5b5b5f,#2c2c2e)] text-[17px] font-semibold tracking-[-0.03em] text-white">
            z.
          </div>
          <span className="mt-1 text-[12px] text-[#3c3c43]">{dict.contact} ›</span>
        </div>

        {/* Sohbet: alta hizalı; yeni mesaj gelince eskiler yukarı itilir, üstte soluklaşır */}
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%)]">
          <LayoutGroup>
            <div className="absolute inset-x-0 bottom-[17svh] mx-auto flex w-full max-w-[640px] flex-col px-5 lg:bottom-[18svh]">
              <AnimatePresence initial={false} mode="popLayout">
                {items.map((it, i) => {
                  const prev = items[i - 1];
                  const next = items[i + 1];
                  // Gardırop adımı telefon mockup'ında gösterilir (sohbet soluklaşır); sohbet içinde büyüyen mesaj yok.
                  const isFocused = false;
                  const dim = phoneOpen;

                  if (!isMsg(it)) {
                    return (
                      <motion.div
                        key={it.id}
                        layout="position"
                        transition={itemTransition}
                        {...enter(dim)}
                        className="flex items-center justify-center gap-1 py-3 text-[12px] text-[#8e8e93]"
                      >
                        {it.kind === "time" ? (
                          <>
                            <span className="font-semibold">{dict.timeDay}</span> {dict.timeClock}
                          </>
                        ) : (
                          <>
                            <BellIcon /> {dict.reminder}
                          </>
                        )}
                      </motion.div>
                    );
                  }

                  const mine = it.side === "me";
                  const groupStart = !isMsg(prev) || prev.side !== it.side;
                  const groupEnd = !isMsg(next) || next.side !== it.side;
                  return (
                    <motion.div
                      key={it.id}
                      layout
                      transition={itemTransition}
                      {...enter(dim)}
                      className={`relative flex flex-col ${
                        groupStart ? "mt-2.5" : "mt-[3px]"
                      } ${mine ? "items-end self-end" : "items-start self-start"} max-w-[78%] ${
                        isFocused ? "z-10 w-full max-w-none items-center self-center" : ""
                      }`}
                    >
                      <Bubble
                        it={it}
                        mine={mine}
                        tail={groupEnd && !isFocused}
                        focused={isFocused}
                        pickedCount={pickedCount}
                        checkedCount={checkedCount}
                        reactionShown={it.id === "love" && p >= T.reaction}
                        dict={dict}
                        layoutTransition={layoutTransition}
                      />
                      {it.id === lastMine && (
                        <span className="mr-1 mt-1 text-[11px] font-medium text-[#8e8e93]">{dict.delivered}</span>
                      )}
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </LayoutGroup>
        </div>

        {/* Uygulama ekranı: gardırop adımında telefon mockup'ı öne çıkar, parçalar sırayla seçilir */}
        <AnimatePresence>
          {phoneOpen && (
            <motion.div
              key="phone"
              initial={reduce ? false : { opacity: 0, y: 80, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: 60, scale: 0.94 }}
              transition={SPRING}
              className="pointer-events-none absolute inset-x-0 bottom-[15svh] top-[4svh] z-30 flex items-center justify-center"
            >
              <PhoneMockup app={dict.app} picked={PICKED.slice(0, pickedCount)} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Alttaki başlık (sitenin fontuyla): adım değiştikçe yumuşakça değişir */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[5svh] flex justify-center px-4 font-sans">
          <AnimatePresence mode="wait">
            <motion.p
              key={captionIndex}
              initial={reduce ? false : { opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reduce ? undefined : { opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="text-center text-[28px] font-medium leading-[1.1] tracking-[-0.03em] text-[#111] lg:text-[clamp(32px,2.6vw,48px)]"
            >
              {dict.captions[captionIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Bubble({
  it,
  mine,
  tail,
  focused,
  pickedCount,
  checkedCount,
  reactionShown,
  dict,
  layoutTransition,
}: {
  it: Msg;
  mine: boolean;
  tail: boolean;
  focused: boolean;
  pickedCount: number;
  checkedCount: number;
  reactionShown: boolean;
  dict: Dictionary["chat"];
  layoutTransition: object;
}) {
  const color = mine ? "bg-[var(--imsg-blue)] text-white" : "bg-[var(--imsg-gray)] text-black";
  const tailCls = tail ? `imsg-tail ${mine ? "imsg-me" : "imsg-them"}` : "";
  const bubble = `w-fit rounded-[19px] px-[13px] py-[8px] text-[17px] leading-[1.3] tracking-[-0.01em] ${color} ${tailCls}`;

  if (it.kind === "text") {
    return (
      <div className={`relative ${bubble} ${reactionShown ? "mt-5" : ""} transition-[margin] duration-200`}>
        {it.text}
        {/* Tapback tepkisi: baloncuğun sol üst köşesinde */}
        <AnimatePresence>
          {reactionShown && (
            <motion.span
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.3 }}
              transition={{ type: "spring", stiffness: 600, damping: 22 }}
              className="absolute -left-[26px] -top-[26px] flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--background)] bg-[var(--imsg-gray)] text-[17px]"
              aria-hidden="true"
            >
              🔥
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    );
  }

  if (it.kind === "typing") {
    return (
      <div className={`flex gap-[5px] px-[14px] py-[13px] ${bubble}`} aria-hidden="true">
        {[0, 1, 2].map((d) => (
          <span
            key={d}
            className="h-[8px] w-[8px] animate-pulse rounded-full bg-[#8e8e93]"
            style={{ animationDelay: `${d * 0.2}s`, animationDuration: "1s" }}
          />
        ))}
      </div>
    );
  }

  if (it.kind === "checklist") {
    return (
      <div className={`px-[14px] py-[11px] ${bubble}`}>
        <p className="mb-1.5 text-[15px] font-semibold">{dict.checklistTitle}</p>
        <ul className="space-y-1">
          {dict.checklist.map((c, i) => {
            const done = i < checkedCount;
            return (
              <li key={c} className="flex items-center gap-2.5">
                <span
                  className={`flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors duration-200 ${
                    done ? "border-[var(--imsg-blue)] bg-[var(--imsg-blue)] text-white" : "border-[#c7c7cc]"
                  }`}
                >
                  {done && <CheckIcon />}
                </span>
                <span className={`transition-colors duration-200 ${done ? "text-[#8e8e93] line-through" : ""}`}>
                  {c}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // Görsel ekler (iMessage'daki fotoğraf mesajı): odaktayken büyür
  return (
    <motion.div
      layout
      transition={layoutTransition}
      className={`overflow-hidden rounded-[19px] ${focused ? "shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]" : ""}`}
      style={{ width: focused ? "min(640px, 100%, 90svh)" : "min(300px, 68vw)" }}
    >
      {it.kind === "wardrobe" ? (
        <WardrobeGrid pickedCount={pickedCount} />
      ) : (
        <OutfitCard title={dict.outfitTitle} />
      )}
    </motion.div>
  );
}

/** Gardırop: flat-lay'deki tüm parçalar; seçilenler sırayla işaretlenir. */
function WardrobeGrid({ pickedCount }: { pickedCount: number }) {
  const picked = new Set(PICKED.slice(0, pickedCount));
  return (
    <motion.div layout className="grid grid-cols-4 gap-[1.5%] bg-[#efece6] p-[2.5%]">
      {FLATLAY_LAYERS.map((l) => {
        const on = picked.has(l.id);
        return (
          <motion.div
            layout
            key={l.id}
            className={`relative aspect-square overflow-hidden rounded-[14%] bg-[#f8f6f2] transition-[box-shadow,opacity] duration-300 ${
              on ? "shadow-[inset_0_0_0_2px_var(--imsg-blue)]" : pickedCount > 0 ? "opacity-55" : ""
            }`}
          >
            <Image src={l.src} alt="" fill sizes="200px" className="object-contain p-[12%]" />
            <AnimatePresence>
              {on && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: "spring", stiffness: 600, damping: 24 }}
                  className="absolute right-[7%] top-[7%] flex h-[22%] w-[22%] items-center justify-center rounded-full bg-[var(--imsg-blue)] text-white"
                >
                  <CheckIcon />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

/** Seçilen kombin: aynı parçalar düzenli bir kartta. */
function OutfitCard({ title }: { title: string }) {
  const src = (id: string) => FLATLAY_LAYERS.find((l) => l.id === id)!.src;
  return (
    <motion.div layout className="relative aspect-[4/3] bg-[#efe9df]">
      <div className="absolute left-[5%] top-[5%] z-10 rounded-full bg-white/80 px-3 py-1 text-[12px] font-medium text-[#555] backdrop-blur-sm lg:text-[13px]">
        {title}
      </div>
      {/*
        Gömlek+pantolon ve kazak katmanları flat-lay'de tuval kenarından kesikti:
        kesik kenarları kartın kenarlarına hizalanır, böylece kesik çizgi görünmez.
        (gömlek: üst+sağ kesik → sağ üst köşeye; kazak: alt+sağ kesik → sağ alt köşeye)
      */}
      <div className="absolute right-0 top-0 aspect-[913/1535] h-full">
        <Image src={src("right-outfit")} alt="" fill sizes="340px" className="object-contain" />
      </div>
      <div className="absolute bottom-0 right-0 aspect-[609/667] h-[50%]">
        <Image src={src("sweater")} alt="" fill sizes="260px" className="object-contain" />
      </div>
      <div className="absolute bottom-[9%] left-[14%] aspect-[560/743] h-[44%]">
        <Image src={src("loafers")} alt="" fill sizes="200px" className="object-contain" />
      </div>
      <div className="absolute left-[33%] top-[22%] aspect-[236/381] h-[34%]">
        <Image src={src("watch")} alt="" fill sizes="120px" className="object-contain" />
      </div>
    </motion.div>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-[65%] w-[65%]" fill="none" stroke="currentColor" strokeWidth="2.4">
      <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor" aria-hidden="true">
      <path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5v2.6L2.2 11a.6.6 0 0 0 .5.9h10.6a.6.6 0 0 0 .5-.9l-1.3-2.4V6A4.5 4.5 0 0 0 8 1.5ZM6.2 13a1.8 1.8 0 0 0 3.6 0H6.2Z" />
    </svg>
  );
}
