"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Sayfa genelinde yumuşak, ataletli kaydırma (Lenis). Pencerenin kendi scroll'unu sürdüğü için
 * framer-motion'ın useScroll'u aynen çalışır. "Hareketi azalt" açıksa hiç başlatılmaz.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true, // sayfa içi (#...) linkler de yumuşak kaysın
      lerp: 0.1,
      wheelMultiplier: 1,
    });
    return () => lenis.destroy();
  }, []);

  return null;
}
