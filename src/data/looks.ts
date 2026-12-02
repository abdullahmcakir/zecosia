import type { Look } from "@/components/looks/Turntable";

/**
 * İkinci section'daki kombinler. Gerçek turntable videoları gelince her birine `video` ekle:
 *   { id: "l1", video: { webm: "/looks/l1.webm", mp4: "/looks/l1.mp4" }, outfit: {...} }
 * `outfit` sadece video yokken gösterilen placeholder siluettir.
 */
export const LOOKS: Look[] = [
  { id: "l1", outfit: { kind: "pants", top: "#1c1c1c", bottom: "#4a3328", hair: "#c9a57a" } },
  { id: "l2", outfit: { kind: "pants", top: "#5b6146", bottom: "#5b6146", hair: "#111" } },
  { id: "l3", outfit: { kind: "coat", top: "#5a3324", bottom: "#1c1c1c" } },
  { id: "l4", outfit: { kind: "pants", top: "#6f93c2", bottom: "#86a7cf", hair: "#111" } },
  { id: "l5", outfit: { kind: "pants", top: "#ece5d6", bottom: "#161616", hair: "#c9a57a" } },
  { id: "l6", outfit: { kind: "pants", top: "#5a3a2c", bottom: "#1a1a1a", hair: "#111" } },
  { id: "l7", outfit: { kind: "dress", top: "#1d1d1d", bottom: "#1d1d1d", hair: "#b88d5e" } },
  { id: "l8", outfit: { kind: "pants", top: "#202020", bottom: "#b9b8b2", hair: "#2a1d16" } },
  { id: "l9", outfit: { kind: "coat", top: "#1f2a1f", bottom: "#3a2a20" } },
  { id: "l10", outfit: { kind: "pants", top: "#f2f0ea", bottom: "#d2b98f", hair: "#111" } },
  { id: "l11", outfit: { kind: "pants", top: "#9a9a96", bottom: "#7d9cc4", hair: "#c9a57a" } },
];
