"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";

/**
 * ShaderPainting'in tabloyu ekrana yerleştirme hesabının DOM karşılığı.
 * İçine konan objeler tablo koordinatlarıyla (u: soldan, v: üstten, 0–1) konumlanır,
 * tabloyla birlikte yakınlaşır ve gravür geçişinde kaybolur.
 */
export default function PaintingOverlay({
  aspect,
  mode = "cover",
  focus = [0.5, 0.5],
  right = 1,
  zoom,
  etch,
  children,
}: {
  /** görsel genişlik / yükseklik */
  aspect: number;
  mode?: "cover" | "right";
  /** ShaderPainting ile aynı (u, v-alttan) */
  focus?: [number, number];
  right?: number;
  zoom?: MotionValue<number>;
  etch?: MotionValue<number>;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ left: number; top: number; w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el) return;
    const measure = () => {
      const vw = el.clientWidth;
      const vh = el.clientHeight;
      if (mode === "right") {
        const w = vh * aspect;
        setBox({ left: vw * right - w, top: 0, w, h: vh });
      } else {
        const s = Math.max(vw / aspect, vh); // görsel yüksekliği (px)
        const w = s * aspect;
        const h = s;
        setBox({ left: (vw - w) * focus[0], top: (vh - h) * (1 - focus[1]), w, h });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [aspect, mode, right, focus[0], focus[1]]); // eslint-disable-line react-hooks/exhaustive-deps

  const one = useMotionValue(1);
  const zero = useMotionValue(0);
  const scale = zoom ?? one;
  // gravür başlarken objeler hızla kaybolur
  const opacity = useTransform(etch ?? zero, (e) => 1 - Math.min(1, e * 1.6));
  const origin =
    mode === "right" ? "50% 50%" : `${focus[0] * 100}% ${(1 - focus[1]) * 100}%`;

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {box && (
        <motion.div
          className="absolute"
          style={{
            left: box.left,
            top: box.top,
            width: box.w,
            height: box.h,
            scale,
            opacity,
            transformOrigin: origin,
            // objelerin içindeki ölçüler tablo genişliğine oranlı olsun
            ["--pw" as string]: `${box.w}px`,
          }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

/** Tablo koordinatında bir obje. w: tablo genişliğine oranla genişlik. */
export function Placed({
  u,
  v,
  w,
  rotate = 0,
  children,
  className = "",
}: {
  u: number;
  v: number;
  w: number;
  rotate?: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`absolute ${className}`}
      style={{
        left: `${u * 100}%`,
        top: `${v * 100}%`,
        width: `${w * 100}%`,
        transform: `rotate(${rotate}deg)`,
        transformOrigin: "0 0",
      }}
    >
      {children}
    </div>
  );
}
