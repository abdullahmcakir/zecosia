"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Dictionary } from "@/i18n/dictionaries";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

/**
 * SSS: solda açılır kapanır sorular, sağda kombin videosu.
 * Videonun zemini beyaz; mix-blend-multiply ile sayfa rengine (#f6f6f6) dikişsiz karışır.
 */
export default function Faq({ dict }: { dict: Dictionary["faq"] }) {
  const reduce = useReducedMotion() ?? false;
  const [open, setOpen] = useState<number | null>(0);
  const rise = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 40 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 1.1, ease: EASE_OUT_EXPO, delay },
        };

  return (
    <section id="faq" className="relative bg-background px-4 py-20 lg:px-0 lg:py-[5vw]">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 lg:max-w-[73vw] lg:grid-cols-[1.15fr_1fr] lg:gap-[4vw]">
        {/* Sorular */}
        <div>
          <motion.header {...rise(0)}>
            <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-[#a9a9a9] lg:text-[clamp(12px,0.8vw,15px)]">
              {dict.eyebrow}
            </p>
            <h2 className="mt-3 text-[40px] font-normal leading-[1.08] tracking-[-0.04em] text-[#1a1a1a] md:text-[52px] lg:mt-[0.8vw] lg:text-[clamp(44px,3.9vw,70px)]">
              {dict.title}
            </h2>
          </motion.header>

          <motion.ul {...rise(0.15)} className="mt-10 border-t border-black/10 lg:mt-[2.6vw]">
            {dict.items.map((it, i) => {
              const isOpen = open === i;
              return (
                <li key={it.q} className="border-b border-black/10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center gap-4 py-5 text-left lg:gap-[1.2vw] lg:py-[1.35vw]"
                  >
                    <span className="w-7 shrink-0 text-[14px] text-[#a9a9a9] lg:w-[2vw] lg:text-[clamp(13px,0.85vw,16px)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[20px] font-normal leading-[1.25] tracking-[-0.02em] text-[#1a1a1a] transition-colors duration-300 group-hover:text-[#5c5c5c] lg:text-[clamp(18px,1.4vw,26px)]">
                      {it.q}
                    </span>
                    <PlusIcon open={isOpen} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-a-${i}`}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: reduce ? 0 : 0.45, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[560px] pb-6 pl-11 text-[16px] leading-[1.55] text-[#5c5c5c] lg:max-w-[34vw] lg:pb-[1.6vw] lg:pl-[3.2vw] lg:text-[clamp(15px,1.1vw,19px)]">
                          {it.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </motion.ul>
        </div>

        {/* Video */}
        <motion.div {...rise(0.2)} className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
          <video
            className="mx-auto aspect-[9/16] w-full object-cover mix-blend-multiply lg:h-[min(46vw,86svh)] lg:w-auto"
            src="/faq/outfits.mp4"
            poster="/faq/outfits-poster.webp"
            autoPlay={!reduce}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}

function PlusIcon({ open }: { open: boolean }) {
  return (
    <span
      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 lg:h-[2.3vw] lg:w-[2.3vw] ${
        open ? "border-[#111] bg-[#111] text-white" : "border-black/15 text-[#111] group-hover:border-[#111]"
      }`}
      aria-hidden="true"
    >
      <span className="absolute h-[1.5px] w-[38%] rounded-full bg-current" />
      <span
        className={`absolute h-[38%] w-[1.5px] rounded-full bg-current transition-transform duration-300 ${
          open ? "scale-y-0" : ""
        }`}
      />
    </span>
  );
}
