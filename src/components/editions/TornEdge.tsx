/**
 * Yırtık kâğıt kenarı — referansta koyu tablo alanından bej içeriğe geçişte kullanılıyor.
 * Deterministik (seed'li) tırtıklı bir SVG yolu üretir; SSR ile aynı sonucu verir.
 */

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildPath(seed: number, points = 140) {
  const r = rand(seed);
  let d = "M0 40 ";
  let y = 22;
  for (let i = 1; i <= points; i++) {
    const x = (i / points) * 1000;
    // büyük dalga + küçük tırtık
    y = Math.max(4, Math.min(36, y + (r() - 0.5) * 9));
    const jag = (r() - 0.5) * 5;
    d += `L${x.toFixed(1)} ${(y + jag).toFixed(1)} `;
  }
  d += "L1000 40 Z";
  return d;
}

export default function TornEdge({
  color,
  seed = 7,
  flip = false,
  className = "",
}: {
  color: string;
  seed?: number;
  flip?: boolean;
  className?: string;
}) {
  const d = buildPath(seed);
  return (
    <svg
      viewBox="0 0 1000 40"
      preserveAspectRatio="none"
      className={`block h-[28px] w-full lg:h-[44px] ${flip ? "rotate-180" : ""} ${className}`}
      aria-hidden="true"
    >
      {/* kâğıdın beyaz lifli kenarı */}
      <path d={d} fill="#fbfbf6" transform="translate(0 -3)" />
      <path d={d} fill={color} />
    </svg>
  );
}
