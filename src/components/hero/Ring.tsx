"use client";

import { motion, useReducedMotion } from "framer-motion";
import Garment, { type GarmentKind } from "./Garment";

export type RingItem = { kind: GarmentKind; color: string };

type RingProps = {
  items: RingItem[];
  /** Halkanın tam turu (saniye) */
  duration: number;
  /** Item merkezlerinin yarıçapı, halka çapına oranla (0–0.5) */
  radius: number;
  /** İlk item'ın açısı (derece) */
  startAngle?: number;
  /** Açılışta başlangıç ölçeği (küçük halka 1.2 → 1, büyük 0.9 → 1) */
  introScale: number;
  className: string;
};

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

export default function Ring({
  items,
  duration,
  radius,
  startAngle = 270,
  introScale,
  className,
}: RingProps) {
  const reduce = useReducedMotion();
  const step = 360 / items.length;

  return (
    <div
      className={`ring-spin absolute rounded-full ${className}`}
      style={{ animation: `ring-spin ${duration}s linear infinite` }}
    >
      <motion.div
        className="relative h-full w-full will-change-transform"
        // Section ekrana girince bir kez oynar
        initial={reduce ? false : { opacity: 0, scale: introScale }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 2, ease: EASE_OUT_EXPO, delay: 0.1 }}
      >
        {items.map((item, i) => {
          const angle = startAngle + i * step;
          const rad = (angle * Math.PI) / 180;
          // Sabit hassasiyet: server/client float farkı hydration hatası vermesin
          const left = (50 + radius * 100 * Math.cos(rad)).toFixed(3);
          const top = (50 + radius * 100 * Math.sin(rad)).toFixed(3);
          return (
            <div
              key={i}
              className="absolute h-[22.8vw] w-[22.8vw] lg:h-[12vw] lg:w-[12vw]"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                // Üst kısım (yaka/bel) merkeze baksın: görselde "yukarı" 270°,
                // merkez yönü angle+180° → gereken dönüş angle-90°
                transform: `translate(-50%, -50%) rotate(${angle - 90}deg)`,
                filter: "drop-shadow(2px 4px 6px rgba(0,0,0,0.18))",
              }}
            >
              {/* Kutunun içinde boşluk bırak: referanstaki ürünler kutuyu doldurmuyor */}
              <div className="h-full w-full p-[14%]">
                <Garment kind={item.kind} color={item.color} />
              </div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
