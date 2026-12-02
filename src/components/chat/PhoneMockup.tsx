"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FLATLAY_LAYERS } from "@/components/hero/flatlayLayers";
import type { Dictionary } from "@/i18n/dictionaries";
import PhoneFrame from "@/components/phone/PhoneFrame";

/**
 * Uygulamanın "Gardırobum" ekranı (PhoneFrame içinde).
 * `picked`: seçili parçaların id'leri (sırayla eklenir) — seçim çubuğu ve işaretler buna göre.
 */
export default function PhoneMockup({
  app,
  picked,
}: {
  app: Dictionary["chat"]["app"];
  picked: string[];
}) {
  const selected = new Set(picked);

  return (
    <PhoneFrame className="h-full">
        {/* Başlık */}
        <div className="shrink-0 px-[6%] pt-[4%]">
          <p className="text-[3.6cqw] font-medium text-[#8e8e93]">{app.count}</p>
          <p className="text-[8.4cqw] font-bold leading-[1.1] tracking-[-0.03em] text-black">{app.title}</p>
        </div>

        {/* Kategori çipleri */}
        <div className="flex shrink-0 gap-[2cqw] overflow-hidden px-[6%] py-[4%]">
          {app.chips.map((c, i) => (
            <span
              key={c}
              className={`shrink-0 rounded-full px-[3.6cqw] py-[1.4cqw] text-[3.6cqw] font-medium ${
                i === 0 ? "bg-black text-white" : "bg-white text-[#3c3c43] shadow-[0_0_0_1px_rgba(0,0,0,0.06)]"
              }`}
            >
              {c}
            </span>
          ))}
        </div>

        {/* Kıyafet ızgarası */}
        <div className="grid flex-1 grid-cols-3 content-start gap-[2.4cqw] px-[6%]">
          {FLATLAY_LAYERS.map((l) => {
            const on = selected.has(l.id);
            return (
              <div
                key={l.id}
                className={`relative aspect-square rounded-[16%] bg-white transition-[box-shadow,opacity,transform] duration-300 ${
                  on
                    ? "scale-[0.94] shadow-[0_0_0_2px_#0a84ff]"
                    : selected.size > 0
                      ? "opacity-60"
                      : "shadow-[0_0_0_1px_rgba(0,0,0,0.05)]"
                }`}
              >
                <Image src={l.src} alt="" fill sizes="90px" className="object-contain p-[14%]" />
                <AnimatePresence>
                  {on && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 600, damping: 24 }}
                      className="absolute right-[6%] top-[6%] flex h-[26%] w-[26%] items-center justify-center rounded-full bg-[#0a84ff] text-white"
                    >
                      <Check />
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Seçim çubuğu: ilk seçimle alttan kayarak gelir */}
        <AnimatePresence>
          {selected.size > 0 && (
            <motion.div
              initial={{ y: "120%" }}
              animate={{ y: 0 }}
              exit={{ y: "120%" }}
              transition={{ type: "spring", stiffness: 420, damping: 38 }}
              className="absolute inset-x-[4%] bottom-[11%] z-10 flex items-center justify-between rounded-[5cqw] bg-black/90 py-[2.6cqw] pl-[5cqw] pr-[2.6cqw] text-white backdrop-blur"
            >
              <span className="text-[3.8cqw]">
                <span className="font-semibold">{selected.size}</span> {app.selected}
              </span>
              <span className="rounded-full bg-[#0a84ff] px-[4cqw] py-[2cqw] text-[3.6cqw] font-semibold">
                {app.cta}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sekme çubuğu */}
        <div className="relative z-20 grid h-[9.5%] shrink-0 grid-cols-4 border-t border-black/5 bg-white/90 pb-[2%] backdrop-blur">
          {app.tabs.map((t, i) => (
            <div
              key={t}
              className={`flex flex-col items-center justify-center gap-[0.8cqw] text-[2.8cqw] font-medium ${
                i === 1 ? "text-[#0a84ff]" : "text-[#8e8e93]"
              }`}
            >
              <TabIcon i={i} />
              {t}
            </div>
          ))}
        </div>
    </PhoneFrame>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="h-[65%] w-[65%]" fill="none" stroke="currentColor" strokeWidth="2.6">
      <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}



/** Sekme ikonları: Bugün (güneş), Gardırop (askı), Kombinler (kartlar), Profil. */
function TabIcon({ i }: { i: number }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-[6.4cqw] w-[6.4cqw]",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (i === 0)
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    );
  if (i === 1)
    return (
      <svg {...common}>
        <path d="M9.5 6.5a2.5 2.5 0 1 1 3.4 2.33c-.55.21-.9.73-.9 1.32V11" />
        <path d="M12 11 2.9 17.1A1 1 0 0 0 3.45 19h17.1a1 1 0 0 0 .55-1.9L12 11Z" />
      </svg>
    );
  if (i === 2)
    return (
      <svg {...common}>
        <rect x="3" y="6" width="13" height="15" rx="2.5" />
        <path d="M8 3h10.5A2.5 2.5 0 0 1 21 5.5V17" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  );
}
