"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import Turntable from "./Turntable";
import { LOOKS } from "@/data/looks";
import type { Dictionary } from "@/i18n/dictionaries";

// Becane'deki gibi: mankenler soldan sağa değil, dağınık sırayla birer birer belirir.
const REVEAL_ORDER = [0, 5, 10, 4, 6, 2, 8, 1, 9, 3, 7];
const REVEAL_START = 400; // ms
const REVEAL_STEP = 380; // ms

// Küçük ekranda ortadaki mankenler görünsün
function visibility(i: number) {
  if (i >= 3 && i <= 7) return "flex"; // mobil: 5
  if (i >= 2 && i <= 8) return "hidden md:flex"; // tablet: 7
  return "hidden lg:flex"; // masaüstü: 11
}

/** İkinci section: kendi etrafında dönen kombin mankenleri (Becane tarzı). */
export default function Looks({ dict }: { dict: Dictionary["looks"] }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);
  // Mankenler section ekrana girince belirmeye başlasın
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(LOOKS.length);
      return;
    }
    const timers = REVEAL_ORDER.map((_, k) =>
      window.setTimeout(() => setShown(k + 1), REVEAL_START + k * REVEAL_STEP),
    );
    return () => timers.forEach(clearTimeout);
  }, [inView, reduce]);

  const visible = new Set(REVEAL_ORDER.slice(0, shown));

  return (
    <section id="looks" ref={ref} className="relative h-svh overflow-hidden bg-background">
      <h2 className="sr-only">{dict.srTitle}</h2>

      {/*
        Manken sırası — ölçüler Becane'den (ekran genişliğine oranla):
        manken boyu 9.6vw, slot aralığı 7.47vw, sıra dikeyde ortada.
      */}
      <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        {/* Hover: üzerine gelinen manken net kalır, diğerleri soluklaşır (Becane'deki gibi) */}
        <ul className="group/row flex items-end">
          {LOOKS.map((look, i) => (
            <li
              key={look.id}
              className={`${visibility(i)} h-[30vw] w-[18vw] justify-center transition-opacity duration-[600ms] ease-out md:h-[16vw] md:w-[11vw] lg:h-[9.6vw] lg:w-[7.47vw] ${
                visible.has(i) ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="flex h-full w-full justify-center transition-opacity duration-500 ease-out [@media(hover:hover)]:group-hover/row:[&:not(:hover)]:opacity-25">
                <Turntable look={look} phase={(i * 2.9) % 12} duration={12} />
              </div>
            </li>
          ))}
        </ul>
      </div>

    </section>
  );
}
