/**
 * Tablolara yerleştirilen modern objeler (referanstaki laptop / poşet / maske karşılıkları).
 * Hepsi vektör; ölçüler kapsayıcı genişliğine göre ölçeklenir.
 */

import Garment from "@/components/hero/Garment";

/* ---------------- Markalı alışveriş poşeti ---------------- */

export function ShoppingBag({ color = "#ef4f6f", brand = "zecosia." }: { color?: string; brand?: string }) {
  const id = `bag-${color.replace("#", "")}`;
  return (
    <svg viewBox="0 0 100 150" className="block h-auto w-full overflow-visible drop-shadow-[0_12px_14px_rgba(0,0,0,0.45)]">
      <defs>
        <linearGradient id={`${id}-f`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".38" />
          <stop offset="1" stopColor="#000" stopOpacity=".18" />
        </linearGradient>
      </defs>
      {/* ip saplar */}
      <path d="M30 52 C 28 10, 58 6, 60 52" fill="none" stroke="#1d1d1b" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M40 54 C 40 18, 70 14, 70 54" fill="none" stroke="#2a2a27" strokeWidth="2.6" strokeLinecap="round" opacity=".85" />
      {/* yan körük */}
      <path d="M78 50 L94 58 L92 146 L78 140 Z" fill={color} />
      <path d="M78 50 L94 58 L92 146 L78 140 Z" fill={`url(#${id}-s)`} />
      <path d="M86 54 L85 143" stroke="#000" strokeOpacity=".18" strokeWidth=".8" />
      {/* ön yüz */}
      <path d="M8 50 L78 50 L78 140 L10 146 Z" fill={color} />
      <path d="M8 50 L78 50 L78 140 L10 146 Z" fill={`url(#${id}-f)`} />
      {/* üst kıvrım */}
      <path d="M8 50 L78 50 L78 58 L8.4 58 Z" fill="#000" opacity=".12" />
      <circle cx="30" cy="54" r="1.6" fill="#1d1d1b" />
      <circle cx="60" cy="54" r="1.6" fill="#1d1d1b" />
      {/* logo */}
      <text
        x="43"
        y="104"
        textAnchor="middle"
        fontFamily="var(--font-jost), Helvetica, Arial, sans-serif"
        fontWeight="700"
        fontSize="13"
        letterSpacing="-0.5"
        fill="#fff"
      >
        {brand}
      </text>
    </svg>
  );
}

/* ---------------- Güneş gözlüğü ---------------- */

export function Sunglasses() {
  return (
    <svg viewBox="0 0 220 64" className="block h-auto w-full overflow-visible drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
      <defs>
        <linearGradient id="lens" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2f45" />
          <stop offset=".55" stopColor="#0d0b10" />
          <stop offset="1" stopColor="#1c1622" />
        </linearGradient>
        <linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".4" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* sap uçları */}
      <path d="M4 14 L14 12" stroke="#0b0a0c" strokeWidth="5" strokeLinecap="round" />
      <path d="M216 12 L206 12" stroke="#0b0a0c" strokeWidth="5" strokeLinecap="round" />
      {/* çerçeve + camlar */}
      <path d="M12 10 Q12 6 18 6 L96 6 Q102 6 101 14 L96 40 Q92 58 70 58 L40 58 Q18 58 14 40 Z" fill="#0b0a0c" />
      <path d="M208 10 Q208 6 202 6 L124 6 Q118 6 119 14 L124 40 Q128 58 150 58 L180 58 Q202 58 206 40 Z" fill="#0b0a0c" />
      <path d="M17 12 L95 12 L91 38 Q88 52 69 52 L41 52 Q22 52 19 38 Z" fill="url(#lens)" />
      <path d="M203 12 L125 12 L129 38 Q132 52 151 52 L179 52 Q198 52 201 38 Z" fill="url(#lens)" />
      <path d="M22 14 L60 14 L30 46 Q22 40 21 30 Z" fill="url(#shine)" />
      <path d="M130 14 L168 14 L138 46 Q130 40 129 30 Z" fill="url(#shine)" />
      {/* köprü */}
      <path d="M100 14 Q110 8 120 14" fill="none" stroke="#0b0a0c" strokeWidth="5" />
    </svg>
  );
}

/* ---------------- Telefon (Zecosia uygulaması açık) ---------------- */

export function Phone({ ask, answer, save, w }: { ask: string; answer: string; save: string; /** tablo genişliğine oranla telefon genişliği */ w: number }) {
  // Yazı ölçüleri telefon genişliğine oranlı (em tabanı = telefon genişliğinin ~%7.5'i)
  return (
    <div
      className="relative w-full rounded-[13%/6%] bg-[#111] p-[4%] shadow-[0_18px_30px_rgba(0,0,0,0.55),inset_0_0_0_1px_rgba(255,255,255,0.12)]"
      style={{ aspectRatio: "9 / 19", fontSize: `calc(var(--pw) * ${w * 0.075})` }}
    >
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[10%/4.6%] bg-[#f4f2ee] font-[family-name:var(--font-ed-ui)] text-[#1d1d1b]">
        {/* dinamik ada */}
        <div className="mx-auto mt-[5%] h-[3%] w-[30%] rounded-full bg-black" />
        <div className="flex items-center justify-between px-[8%] pt-[5%]">
          <span className="font-[family-name:var(--font-jost)] text-[1.5em] font-bold tracking-[-0.03em]">zecosia.</span>
          <span className="h-[1.3em] w-[1.3em] rounded-full bg-[#ef4f6f]" />
        </div>
        <div className="flex flex-1 flex-col gap-[5%] px-[7%] pt-[8%]">
          <p className="ml-auto max-w-[80%] rounded-[1em] rounded-br-[0.25em] bg-[#1d1d1b] px-[0.9em] py-[0.6em] text-[0.85em] leading-[1.25] text-white">
            {ask}
          </p>
          <p className="max-w-[85%] rounded-[1em] rounded-bl-[0.25em] bg-white px-[0.9em] py-[0.6em] text-[0.85em] leading-[1.25] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
            {answer}
          </p>
          <div className="grid grid-cols-3 gap-[4%]">
            {(
              [
                ["jacket", "#2e3a2c"],
                ["tshirt", "#e9e4da"],
                ["pants", "#233a7a"],
              ] as const
            ).map(([k, c]) => (
              <div key={k} className="aspect-[3/4] rounded-[0.6em] bg-white p-[12%] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
                <Garment kind={k} color={c} />
              </div>
            ))}
          </div>
          <span className="mx-auto rounded-full bg-[#ef4f6f] px-[1.1em] py-[0.45em] text-[0.8em] font-semibold text-white">
            {save}
          </span>
        </div>
        <div className="mx-[6%] mb-[7%] flex items-center justify-between rounded-full bg-white px-[0.9em] py-[0.6em] text-[0.75em] text-[#9a9a92] shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
          <span>…</span>
          <span className="h-[1.4em] w-[1.4em] rounded-full bg-[#8051ff]" />
        </div>
      </div>
    </div>
  );
}
