"use client";

import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "#adimlar", label: "Nasıl çalışır" },
  { href: "#ozellikler", label: "Özellikler" },
  { href: "#hikayeler", label: "Yorumlar" },
  { href: "#sss", label: "SSS" },
];

/**
 * Ortada yüzen menü. Alt kenardaki çizgi sayfa ilerlemesini gösterir.
 * heroTone="dark": hero üstünde cam + beyaz yazı, hero geçilince açık kreme döner.
 * heroTone="light": baştan açık krem.
 */
export default function Header({ heroTone = "dark" }: { heroTone?: "dark" | "light" }) {
  const bar = useRef<HTMLSpanElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const light = heroTone === "light" || pastHero;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setPastHero(window.scrollY > window.innerHeight * 0.85);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:top-5">
      <nav
        className={`relative flex items-center gap-0.5 overflow-hidden rounded-[16px] border p-1.5 pl-5 backdrop-blur-xl transition-colors duration-500 ${
          light ? "border-black/[0.04] bg-[#ebe7e0]/90 shadow-[0_8px_30px_rgba(0,0,0,0.06)]" : "border-white/15 bg-white/15"
        }`}
      >
        <a href="#genel" className={`mr-4 font-serif text-[24px] tracking-[-0.02em] transition-colors duration-500 ${light ? "text-[#1c1c1a]" : "text-white"}`}>
          Zecosia
        </a>
        {LINKS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={`hidden rounded-[10px] px-3 py-2 text-[16px] font-medium transition-colors duration-300 md:block ${
              light ? "text-[#1c1c1a]/85 hover:bg-black/5 hover:text-[#1c1c1a]" : "text-white/90 hover:bg-white/10 hover:text-white"
            }`}
          >
            {l.label}
          </a>
        ))}
        <a
          href="#basla"
          className="ml-1.5 rounded-[11px] bg-[#1a1210] px-4 py-2.5 text-[16px] font-medium text-white transition-colors hover:bg-black"
        >
          Başla
        </a>

        {/* Kaydırma ilerlemesi */}
        <span
          ref={bar}
          aria-hidden
          className={`pointer-events-none absolute inset-x-2 bottom-0 h-[2px] origin-left rounded-full transition-colors duration-500 ${light ? "bg-[#1c1c1a]" : "bg-white"}`}
          style={{ transform: "scaleX(0)" }}
        />
      </nav>
    </header>
  );
}
