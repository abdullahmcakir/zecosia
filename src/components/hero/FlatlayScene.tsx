"use client";

import Image from "next/image";
import { easeInOut, motion, useTransform, type MotionValue } from "framer-motion";
import { FLATLAY_ASPECT, FLATLAY_LAYERS, type FlatlayLayer } from "./flatlayLayers";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

/**
 * Flat-lay sahnesi: her obje ayrı katman. Tuval `object-fit: cover` + alta hizalı gibi davranır:
 * genişlik = max(ekran genişliği, ekran yüksekliği × oran), alt kenar ekranın altında.
 * `progress` 0→1 ilerledikçe objeler kendi yönlerinde kadrajdan çıkar.
 */
export default function FlatlayScene({
  progress,
  reduce,
}: {
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className="absolute bottom-0 left-1/2 -z-10 -translate-x-1/2"
      style={{ width: `max(100%, calc(100svh * ${FLATLAY_ASPECT}))`, aspectRatio: FLATLAY_ASPECT }}
      initial={reduce ? false : { opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.8, ease: EASE_OUT_EXPO }}
    >
      {FLATLAY_LAYERS.map((layer) => (
        <Layer key={layer.id} layer={layer} progress={progress} reduce={reduce} />
      ))}
    </motion.div>
  );
}

function Layer({
  layer,
  progress,
  reduce,
}: {
  layer: FlatlayLayer;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const opts = { ease: easeInOut };
  const x = useTransform(progress, layer.range, ["0%", `${layer.exit.x}%`], opts);
  const y = useTransform(progress, layer.range, ["0%", `${layer.exit.y}%`], opts);
  const rotate = useTransform(progress, layer.range, [0, layer.exit.rotate], opts);

  return (
    <motion.div
      className="absolute will-change-transform"
      style={{
        left: `${layer.left}%`,
        top: `${layer.top}%`,
        width: `${layer.width}%`,
        height: `${layer.height}%`,
        ...(reduce ? {} : { x, y, rotate }),
      }}
    >
      <Image
        src={layer.src}
        alt=""
        fill
        priority={layer.width > 15}
        // Tuval dar ekranda ekrandan geniş olabildiği için biraz pay bırakıldı
        sizes={`${Math.ceil(layer.width * 1.6)}vw`}
        className="select-none"
        draggable={false}
      />
    </motion.div>
  );
}
