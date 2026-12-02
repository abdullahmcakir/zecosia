/**
 * Geçici kıyafet görselleri (placeholder).
 * Gerçek ürün fotoğrafları gelince bunun yerine <Image> kullanılacak —
 * Ring bileşeni sadece "item" render ettiği için değişim tek yerden yapılır.
 */

export type GarmentKind =
  | "tshirt"
  | "pants"
  | "dress"
  | "skirt"
  | "jacket"
  | "shorts";

const PATHS: Record<GarmentKind, string> = {
  tshirt:
    "M36 10 L22 15 L6 31 L16 43 L26 36 L26 92 L74 92 L74 36 L84 43 L94 31 L78 15 L64 10 Q50 22 36 10 Z",
  pants: "M28 6 L72 6 L79 95 L57 95 L50 34 L43 95 L21 95 Z",
  dress:
    "M38 5 L44 5 Q50 14 56 5 L62 5 L64 30 L58 38 L84 95 L16 95 L42 38 L36 30 Z",
  skirt: "M30 18 L70 18 L89 86 Q50 95 11 86 Z",
  jacket:
    "M36 7 L20 13 L10 58 L8 90 L20 90 L26 46 L26 95 L74 95 L74 46 L80 90 L92 90 L90 58 L80 13 L64 7 L50 28 Z",
  shorts: "M22 20 L78 20 L84 76 L56 80 L50 50 L44 80 L16 76 Z",
};

// Detay çizgileri (dikiş, fermuar, bel bandı) — derinlik hissi için.
const DETAILS: Partial<Record<GarmentKind, string>> = {
  pants: "M28 14 L72 14 M50 14 L50 30",
  jacket: "M50 28 L50 95 M36 7 L44 26 M64 7 L56 26",
  skirt: "M30 26 L70 26",
  shorts: "M22 28 L78 28",
  tshirt: "M26 36 L26 40 M74 36 L74 40",
};

export default function Garment({
  kind,
  color,
}: {
  kind: GarmentKind;
  color: string;
}) {
  const id = `g-${kind}-${color.replace("#", "")}`;
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <path d={PATHS[kind]} fill={color} />
      <path d={PATHS[kind]} fill={`url(#${id})`} />
      {DETAILS[kind] && (
        <path
          d={DETAILS[kind]}
          fill="none"
          stroke="#000"
          strokeOpacity="0.18"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
