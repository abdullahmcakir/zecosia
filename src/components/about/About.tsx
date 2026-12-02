"use client";

import { motion, useReducedMotion } from "framer-motion";
import AboutStatement from "./AboutStatement";
import PolaroidNote from "./PolaroidNote";
import type { Dictionary } from "@/i18n/dictionaries";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

/** About: solda satır içi görselli büyük metin (Sutera), sağda bantlı fotoğraf + not (Sapphic Index). */
export default function About({ dict }: { dict: Dictionary["about"] }) {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative overflow-hidden bg-background">
      <h2 className="sr-only">{dict.srTitle}</h2>

      {/* Soluk ızgara çizgileri (Sutera'daki gibi) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.045) 1px, transparent 1px)",
          backgroundSize: "25% 100%, 100% 33.333%",
        }}
      />

      <div className="relative mx-auto grid items-center gap-16 px-4 py-24 md:px-[4vw] md:py-[10vw] lg:grid-cols-[1.3fr_1fr] lg:gap-[4vw] lg:py-[8vw]">
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 40 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.3 },
                transition: { duration: 1.4, ease: EASE_OUT_EXPO },
              })}
        >
          <AboutStatement paragraphs={dict.statement} />
        </motion.div>

        <PolaroidNote title={dict.noteTitle} items={dict.noteItems} photoAlt={dict.photoAlt} />
      </div>
    </section>
  );
}
