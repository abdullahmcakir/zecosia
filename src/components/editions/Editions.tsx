"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Chapter, { GoldenLines } from "./Chapter";
import ShaderPainting from "./ShaderPainting";
import PaintingOverlay, { Placed } from "./PaintingOverlay";
import { ShoppingBag, Sunglasses } from "./objects";
import type { EditionsDict } from "@/i18n/editions";

const EASE = [0.19, 1, 0.22, 1] as const;
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

type Theme = "dark" | "light";

/* ---------------- Logo: "The / Ren(ai)ssance / Edition" düzeni ---------------- */

function Logo({ dict, className = "" }: { dict: EditionsDict; className?: string }) {
  const [l1, before, ai, after] = dict.logo;
  return (
    <p className={`font-[family-name:var(--font-ed-display)] font-bold leading-[0.95] tracking-[-0.02em] ${className}`}>
      {l1}
      <br />
      {before}
      <span className="font-[family-name:var(--font-ed-serif)] font-normal italic tracking-[-0.04em]">{ai}</span>
      {after}
      <br />
      {dict.logoLast}
    </p>
  );
}

/* ---------------- Bölüm listesi (roma rakamlı) ---------------- */

function Index({
  dict,
  active,
  theme,
  onJump,
  size = "sidebar",
}: {
  dict: EditionsDict;
  active: number;
  theme: Theme;
  onJump: (i: number) => void;
  size?: "sidebar" | "card";
}) {
  const dark = theme === "dark";
  return (
    <ol className={size === "sidebar" ? "w-[146px]" : "w-full"}>
      {dict.chapters.map((c, i) => {
        const on = i === active;
        const color = dark ? "text-ed-cream" : on ? "text-ed-ink" : "text-ed-faint";
        return (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => onJump(i)}
              className={`group/idx flex w-full items-end gap-1 text-left transition-colors duration-500 ${color} hover:text-current`}
            >
              <span
                className={`font-[family-name:var(--font-ed-display)] font-bold leading-[0.95] tracking-[-0.02em] ${
                  size === "sidebar" ? "text-[18px]" : "text-[13px]"
                } ${!dark && !on ? "group-hover/idx:text-ed-ink" : ""}`}
              >
                {c.nav}
              </span>
              {/* aktif bölümde noktalı çizgi */}
              <span
                className={`mb-[4px] h-px flex-1 border-b border-dotted border-current transition-opacity duration-500 ${
                  on && size === "sidebar" ? "opacity-70" : "opacity-0"
                }`}
              />
              <span className="w-[22px] text-right font-[family-name:var(--font-ed-serif)] text-[11px] leading-none">
                {ROMAN[i]}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------------- Üst menü ---------------- */

function Nav({ dict, theme }: { dict: EditionsDict; theme: Theme }) {
  const dark = theme === "dark";
  const text = dark ? "text-ed-cream" : "text-ed-ink";
  return (
    <div data-ui className="pointer-events-none sticky top-0 z-50 -mb-[50px] h-[50px]">
      <nav
        className={`pointer-events-auto flex h-full items-center justify-between px-3 font-[family-name:var(--font-ed-ui)] text-[14px] font-medium tracking-[-0.01em] transition-colors duration-500 ${text}`}
      >
        <div className="flex items-center gap-10">
          <a href="#ed-top" className="flex items-center gap-2">
            <span className={`flex h-[16px] w-[16px] items-center justify-center rounded-[3px] text-[10px] font-bold ${dark ? "bg-ed-cream text-black" : "bg-ed-ink text-ed-cream"}`}>
              Z
            </span>
            <span>{dict.nav.brand}</span>
            <span className="opacity-50">{dict.nav.season}</span>
          </a>
          <span className="hidden items-center gap-1 md:flex">
            {dict.nav.editions}
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <path d="M2 3.5 L5 6.5 L8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </span>
          <span className="hidden items-center gap-2 md:flex">
            {dict.nav.search}
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <circle cx="5" cy="5" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <path d="M7.7 7.7 L10.5 10.5" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a href="#" className="hidden rounded-[4px] px-2 py-[5px] transition-colors hover:bg-current/10 sm:block">
            {dict.nav.site}
          </a>
          <a
            href="#"
            className={`flex h-[34px] items-center rounded-full px-[14px] transition-colors duration-500 ${
              dark ? "bg-ed-cream text-black hover:bg-white" : "bg-black text-ed-cream hover:bg-ed-ink"
            }`}
          >
            {dict.nav.cta}
          </a>
        </div>
      </nav>
    </div>
  );
}

/* ---------------- Sol sütun (logo + indeks + yasal) ---------------- */

function Sidebar({
  dict,
  theme,
  active,
  visible,
  onJump,
}: {
  dict: EditionsDict;
  theme: Theme;
  active: number;
  visible: boolean;
  onJump: (i: number) => void;
}) {
  const dark = theme === "dark";
  return (
    <div
      data-ui
      className={`pointer-events-none sticky top-0 z-40 -mb-[100svh] hidden h-svh w-[19.8vw] transition-opacity duration-700 lg:block ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className={`pointer-events-auto absolute left-3 top-[62px] transition-colors duration-500 ${dark ? "text-ed-cream" : "text-ed-ink"}`}>
        <Logo dict={dict} className="text-[19px]" />
      </div>
      <div className="pointer-events-auto absolute bottom-3 left-3">
        <Index dict={dict} active={active} theme={theme} onJump={onJump} />
        <div
          className={`mt-8 font-[family-name:var(--font-ed-serif)] text-[11px] leading-[1.15] transition-colors duration-500 ${
            dark ? "text-ed-cream" : "text-ed-ink"
          }`}
        >
          <p className="font-[family-name:var(--font-ed-display)] font-bold">{dict.legal[0]}</p>
          <p>{dict.legal[1]}</p>
          <p>{dict.legal[2]}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Giriş: altın oran çizgileri → tablo → kart ---------------- */

function Intro({
  dict,
  active,
  onJump,
  onDone,
}: {
  dict: EditionsDict;
  active: number;
  onJump: (i: number) => void;
  onDone: (done: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Zaman çizelgesi (referanstan): çizgiler → tablo belirir → kart kaybolur → portal açılır → gravüre döner
  const lines = useTransform(p, [0, 0.06], [1, 0]);
  const painting = useTransform(p, [0.01, 0.07], [0, 1]);
  const zoom = useTransform(p, [0, 0.5, 1], [1.08, 1, 1.18]);
  const cardInfo = useTransform(p, [0.02, 0.07], [0, 1]);
  const cardOpacity = useTransform(p, [0.12, 0.2], [1, 0]);
  const cardScale = useTransform(p, [0.12, 0.2], [1, 0.94]);
  const portal = useTransform(p, [0.38, 0.66], [0, 1]);
  const etch = useTransform(p, [0.72, 0.95], [0, 1]);
  // Son karede kararır: sonraki bölümün (koyu) gravür açılışıyla sınır görünmesin
  const fadeOut = useTransform(p, [0.9, 1], [0, 0.82]);

  useMotionValueEvent(p, "change", (v) => onDone(v > 0.17));

  return (
    <div id="ed-top" ref={ref} data-theme="dark" className="relative h-[250svh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-black">
        <motion.div style={{ opacity: painting }} className="absolute inset-0">
          <ShaderPainting
            src="/paintings/creation-of-adam.webp"
            zoom={zoom}
            portal={portal}
            etch={etch}
            focus={[0.42, 0.5]}
            portalPos={[0.39, 0.55]}
            dim={0.75}
          />
          {/* Fresk: Tanrı figürünün elinden sarkan poşet + Adem'e gözlük */}
          <PaintingOverlay aspect={2600 / 1180} focus={[0.42, 0.5]} zoom={zoom} etch={etch}>
            <Placed u={0.79} v={0.33} w={0.07} rotate={4}>
              <ShoppingBag />
            </Placed>
            <Placed u={0.104} v={0.392} w={0.038} rotate={-20}>
              <Sunglasses />
            </Placed>
          </PaintingOverlay>
        </motion.div>

        <motion.div style={{ opacity: lines }} className="absolute inset-0">
          <GoldenLines draw className="absolute inset-0 h-full w-full" />
        </motion.div>

        <motion.div style={{ opacity: fadeOut }} className="pointer-events-none absolute inset-0 bg-[#05060c]" />

        {/* Ortadaki kart */}
        <motion.div
          style={{ opacity: cardOpacity, scale: cardScale }}
          className="absolute left-1/2 top-1/2 flex h-[60svh] w-[70vw] -translate-x-1/2 -translate-y-1/2 flex-col justify-between border border-ed-cream/90 p-5 text-ed-cream sm:w-[46vw] lg:w-[22.4vw]"
        >
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, ease: EASE, delay: 0.4 }}>
            <Logo dict={dict} className="text-[26px]" />
          </motion.div>
          <motion.div style={{ opacity: cardInfo }}>
            <p className="font-[family-name:var(--font-ed-serif)] text-[15px] leading-[1.05]">
              {dict.tagline}
              <br />
              {dict.count}
            </p>
            <div className="mt-4">
              <Index dict={dict} active={active} theme="dark" onJump={onJump} size="card" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------------- Kabuk ---------------- */

export default function Editions({ dict, lang }: { dict: EditionsDict; lang: string }) {
  const [navTheme, setNavTheme] = useState<Theme>("dark");
  const [sideTheme, setSideTheme] = useState<Theme>("dark");
  const [active, setActive] = useState(0);
  const [introDone, setIntroDone] = useState(false);

  // Menü ve indeks, altlarındaki bölümün rengine göre koyu/açık olur
  useEffect(() => {
    let raf = 0;
    const themeAt = (x: number, y: number): Theme | null => {
      for (const el of document.elementsFromPoint(x, y)) {
        if ((el as HTMLElement).closest("[data-ui]")) continue;
        const t = (el as HTMLElement).closest<HTMLElement>("[data-theme]");
        if (t) return t.dataset.theme as Theme;
      }
      return null;
    };
    const update = () => {
      raf = 0;
      const n = themeAt(window.innerWidth * 0.6, 25);
      const s = themeAt(30, window.innerHeight - 160);
      if (n) setNavTheme(n);
      if (s) setSideTheme(s);
      // aktif bölüm: ekranın ortasındaki
      const mid = window.innerHeight / 2;
      document.querySelectorAll<HTMLElement>("[data-chapter]").forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) setActive(Number(sec.dataset.chapter));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onJump = useCallback(
    (i: number) => {
      document.getElementById(`ed-${dict.chapters[i].id}`)?.scrollIntoView({ behavior: "smooth" });
    },
    [dict.chapters],
  );

  return (
    <div id="editions" className="relative overflow-x-clip bg-black">
      <Nav dict={dict} theme={navTheme} />
      <Sidebar dict={dict} theme={sideTheme} active={active} visible={introDone} onJump={onJump} />
      <Intro dict={dict} active={active} onJump={onJump} onDone={setIntroDone} />
      {dict.chapters.map((c, i) => (
        <Chapter key={c.id} data={c} dict={dict} index={i} lang={lang} />
      ))}
    </div>
  );
}
