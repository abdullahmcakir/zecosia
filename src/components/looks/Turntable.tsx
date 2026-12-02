"use client";

import Figure, { type Outfit } from "./Figure";

export type Look = {
  id: string;
  /**
   * Gerçek görsel geldiğinde: kendi etrafında 360° dönen, döngüye uygun kısa video.
   * webm = şeffaf arka plan (VP9 alpha, Chrome/Firefox/Android)
   * mp4  = Safari/iOS için (HEVC alpha) — yoksa düz arka planlı mp4.
   */
  video?: { webm?: string; mp4?: string; poster?: string };
  /** Video yokken gösterilen placeholder siluet */
  outfit: Outfit;
};

export default function Turntable({
  look,
  /** Her manken farklı fazda dönsün, senkron görünmesin (saniye) */
  phase = 0,
  duration = 9,
}: {
  look: Look;
  phase?: number;
  duration?: number;
}) {
  if (look.video) {
    return (
      <video
        className="h-full w-auto"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={look.video.poster}
        aria-hidden="true"
      >
        {look.video.webm && <source src={look.video.webm} type="video/webm" />}
        {look.video.mp4 && <source src={look.video.mp4} type='video/mp4; codecs="hvc1"' />}
      </video>
    );
  }

  // Placeholder: yatay sıkıştırma ile "dönme" hissi (önden → yandan → arkadan → yandan)
  return (
    <div
      className="turntable-spin h-full"
      style={{
        aspectRatio: "40 / 120",
        animation: `turntable ${duration}s ease-in-out infinite`,
        animationDelay: `${-phase}s`,
      }}
    >
      <Figure outfit={look.outfit} />
    </div>
  );
}
