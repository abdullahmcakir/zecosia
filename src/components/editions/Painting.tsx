/**
 * Tablo/fotoğraf yer tutucusu.
 * Referansta her bölümün arkasında Rönesans tablosu var; burada aynı ton ve ışık
 * kompozisyonunu veren katmanlı gradyanlar + gren kullanılıyor.
 * Gerçek görsel gelince `src` verilirse <img> olarak basılır.
 */

type Palette = { base: string; blobs: [string, string, string, string][] }; // [renk, x, y, boyut]

export const PALETTES: Palette[] = [
  // 0 gece göğü + mor kadife (Asistan)
  { base: "#1a2038", blobs: [["#7a4a9c", "72%", "62%", "48%"], ["#b06ab8", "80%", "88%", "32%"], ["#3c5a86", "22%", "28%", "55%"], ["#e8dcff", "58%", "18%", "16%"], ["#d9b36a", "30%", "78%", "18%"]] },
  // 1 kahverengi kütüphane + bordo (Kombin)
  { base: "#3a2418", blobs: [["#8a5634", "30%", "58%", "50%"], ["#9c3a32", "22%", "82%", "32%"], ["#d8b27a", "55%", "32%", "28%"], ["#5a3a26", "85%", "45%", "50%"], ["#f0dcb8", "50%", "20%", "12%"]] },
  // 2 kırmızı perde + mavi gökyüzü
  { base: "#5a2418", blobs: [["#c0442c", "28%", "14%", "52%"], ["#7fb0e6", "80%", "45%", "42%"], ["#ffffff", "74%", "30%", "20%"], ["#6a3420", "22%", "82%", "42%"], ["#e8d2b0", "50%", "62%", "18%"]] },
  // 3 lacivert duvar + ahşap
  { base: "#24384c", blobs: [["#4a74a0", "60%", "42%", "52%"], ["#c48a4c", "45%", "55%", "24%"], ["#8a6a4a", "14%", "50%", "38%"], ["#e6c08a", "74%", "62%", "18%"], ["#9ab8d0", "40%", "16%", "26%"]] },
  // 4 bahçe: gökyüzü + bulut + çam (giriş tablosu)
  { base: "#2c4a3a", blobs: [["#8ab4d8", "50%", "8%", "55%"], ["#f4f0e8", "62%", "18%", "24%"], ["#e8e2d6", "30%", "12%", "18%"], ["#3c6a48", "12%", "62%", "42%"], ["#4a7a4e", "88%", "58%", "40%"], ["#d8d0c0", "55%", "92%", "26%"]] },
  // 5 altın saat
  { base: "#4a3218", blobs: [["#e0a24a", "40%", "35%", "45%"], ["#ffe0a0", "55%", "24%", "22%"], ["#8a5a2c", "20%", "70%", "45%"], ["#b04a2e", "80%", "75%", "35%"]] },
  // 6 pembe pastel
  { base: "#5a3444", blobs: [["#e08aac", "35%", "40%", "45%"], ["#ffd8e2", "65%", "30%", "26%"], ["#8a4a62", "80%", "75%", "45%"], ["#f4ecdf", "25%", "75%", "22%"]] },
  // 7 mermer gri
  { base: "#3a3a36", blobs: [["#9a978c", "45%", "40%", "50%"], ["#e0dccf", "60%", "30%", "30%"], ["#5a5850", "20%", "75%", "45%"], ["#b8a488", "80%", "70%", "30%"]] },
  // 8 deniz mavisi
  { base: "#183444", blobs: [["#3a8ab0", "40%", "45%", "50%"], ["#b0e0f0", "65%", "28%", "26%"], ["#1c4a60", "80%", "80%", "45%"], ["#f0e2c4", "25%", "22%", "18%"]] },
  // 9 toprak + zeytin
  { base: "#34301c", blobs: [["#8a8644", "40%", "45%", "50%"], ["#d4c880", "60%", "35%", "25%"], ["#5a4428", "20%", "75%", "45%"], ["#a8683c", "80%", "70%", "35%"]] },
  // 10 gece mavisi + mum ışığı
  { base: "#141a2c", blobs: [["#34487a", "35%", "40%", "55%"], ["#ffc070", "62%", "45%", "14%"], ["#5a4478", "80%", "75%", "40%"], ["#1e2a48", "20%", "80%", "45%"]] },
  // 11 siyah (Entegrasyon / finale)
  { base: "#0a0a08", blobs: [["#26261c", "50%", "50%", "60%"], ["#30302a", "20%", "30%", "35%"], ["#18180f", "80%", "70%", "40%"], ["#2a2a22", "60%", "15%", "25%"]] },
];

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function Painting({
  tone,
  src,
  className = "",
  label,
  etched = false,
}: {
  tone: number;
  src?: string;
  className?: string;
  label?: string;
  /** Referanstaki "gravür" geçiş efekti: gri, yüksek kontrast, kenar vurgulu */
  etched?: boolean;
}) {
  const p = PALETTES[tone % PALETTES.length];
  const gradients = p.blobs
    .map(([c, x, y, s]) => `radial-gradient(circle at ${x} ${y}, ${c} 0%, transparent ${s})`)
    .join(", ");

  return (
    <div
      // `absolute` verildiyse `relative` ekleme (ikisi çakışınca yükseklik 0 oluyordu)
      className={`${/\b(absolute|fixed)\b/.test(className) ? "" : "relative"} overflow-hidden ${className}`}
      style={{
        backgroundColor: p.base,
        filter: etched ? "grayscale(1) contrast(2.4) brightness(1.15)" : undefined,
      }}
      aria-hidden="true"
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <div className="absolute inset-0" style={{ backgroundImage: gradients }} />
      )}
      {/* gren (tablo dokusu) */}
      <div
        className="absolute inset-0 mix-blend-overlay"
        style={{ backgroundImage: GRAIN, opacity: etched ? 0.9 : 0.45 }}
      />
      {/* vinyet */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(0,0,0,.38) 100%)" }}
      />
      {label && !src && (
        <span className="absolute bottom-3 right-4 font-[family-name:var(--font-ed-ui)] text-[10px] uppercase tracking-[0.12em] text-white/35">
          {label}
        </span>
      )}
    </div>
  );
}
