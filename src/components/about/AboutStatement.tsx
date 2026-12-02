import Image from "next/image";
import type { AboutSeg } from "@/i18n/dictionaries";

/**
 * Satır içi görsel yuvaları. Görseller gelince `public/about/` altına koyup yolu yaz:
 *   a: { src: "/about/chain.png", w: 600, h: 400 }
 * null iken yerine kesik çizgili yer tutucu çizilir.
 */
// scale: varsayılan yükseklik (1.25em) çarpanı; dikey görseller küçük kalmasın diye
type InlineImage = { src: string; w: number; h: number; scale?: number };

const ABOUT_IMAGES: Record<"a" | "b" | "c" | "d" | "e" | "f", InlineImage | null> = {
  a: { src: "/about/hanger.webp", w: 1157, h: 720 },
  b: { src: "/about/swatches.webp", w: 1131, h: 898 },
  c: { src: "/about/safety-pin.webp", w: 1034, h: 876 },
  d: { src: "/about/coffee.webp", w: 1032, h: 894 },
  e: { src: "/about/sunglasses.webp", w: 1127, h: 525 },
  f: { src: "/about/statue.webp", w: 763, h: 1168, scale: 1.55 },
};

/** Büyük metin: düz yazı + satır içi ikonlar, çerçeveli ifade ve görseller (Sutera tarzı). */
export default function AboutStatement({ paragraphs }: { paragraphs: AboutSeg[][] }) {
  return (
    <div className="font-ed-display text-[34px] font-normal leading-[0.98] tracking-[-0.045em] text-[#0d0d0d] md:text-[48px] lg:text-[clamp(42px,4vw,84px)]">
      {paragraphs.map((segs, p) => (
        <p key={p} className={`text-pretty ${p > 0 ? "mt-[0.55em]" : ""}`}>
          {renderSegments(segs)}
        </p>
      ))}
    </div>
  );
}

function startsWithPunct(seg: AboutSeg) {
  return typeof seg === "string" && /^[.,;:!?]/.test(seg);
}

/**
 * Bir görsel önceki yazının son kelimesiyle bölünmez bir grup olarak basılır.
 * (Satır içi görsellerin önünde tarayıcı her zaman satır kırabilir; &nbsp; bunu engellemez.)
 */
function renderSegments(segs: AboutSeg[]) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < segs.length; i++) {
    const seg = segs[i];
    const next = segs[i + 1];
    const space = i > 0 && !startsWithPunct(seg) ? " " : "";

    if (typeof seg === "string" && next && typeof next !== "string" && "img" in next) {
      const cut = seg.lastIndexOf(" ");
      const head = cut === -1 ? "" : seg.slice(0, cut);
      const tail = cut === -1 ? seg : seg.slice(cut + 1);
      out.push(
        <span key={i}>
          {space + head + (head ? " " : "")}
          <span className="whitespace-nowrap">
            {tail}
            <Segment seg={next} space={" "} />
          </span>
        </span>,
      );
      i++; // görsel grupta basıldı
      continue;
    }
    out.push(<Segment key={i} seg={seg} space={space} />);
  }
  return out;
}

function Segment({ seg, space }: { seg: AboutSeg; space: string }) {
  if (typeof seg === "string") return <>{space + seg}</>;

  if ("box" in seg) {
    return (
      <>
        {space}
        {/* Çerçeveli ifade: ince kenarlık, küçük köşe yuvarlaklığı */}
        <span className="whitespace-nowrap rounded-[0.14em] border-[1.5px] border-[#0d0d0d] px-[0.08em] pb-[0.02em]">
          {seg.box}
        </span>
      </>
    );
  }

  if ("icon" in seg) {
    return (
      <>
        {space}
        <span className="inline-block align-[-0.12em]" aria-hidden="true">
          {seg.icon === "sparkle" ? <Sparkle /> : <Eye />}
        </span>
      </>
    );
  }

  const img = ABOUT_IMAGES[seg.img];
  if (!img) {
    return (
      <>
        {space}
        <span
          className="inline-block h-[0.9em] w-[1.5em] rounded-[0.45em] border-[1.5px] border-dashed border-[#bdbdbd] bg-[#ececec] align-[-0.12em]"
          aria-hidden="true"
        />
      </>
    );
  }

  const image = (className: string, heightEm: number) => (
    <Image
      src={img.src}
      alt=""
      width={img.w}
      height={img.h}
      sizes="12vw"
      className={`w-auto max-w-none drop-shadow-[0.04em_0.06em_0.05em_rgba(0,0,0,0.18)] ${className}`}
      style={{ height: `${heightEm}em` }}
    />
  );

  // Normal görseller: satır içinde, satırı hafifçe açarak durur.
  if (!img.scale || img.scale <= 1) {
    return (
      <>
        {space}
        <span className="-my-[0.2em] inline-block align-[-0.28em]" aria-hidden="true">
          {image("", 1.25)}
        </span>
      </>
    );
  }

  // Büyütülmüş görseller: metinde yalnızca genişlikleri kadar yer ayrılır, yukarı doğru taşarlar
  // → satır aralığını bozmazlar. Paragrafın ilk satırında kullan (üstte boşluk olsun).
  const heightEm = 1.25 * img.scale;
  return (
    <>
      {space}
      <span
        className="relative inline-block h-[0.7em]"
        style={{ width: `${(heightEm * img.w) / img.h}em` }}
        aria-hidden="true"
      >
        {image("absolute bottom-[-0.24em] left-0", heightEm)}
      </span>
    </>
  );
}

/** Çift dört köşeli yıldız. */
function Sparkle() {
  return (
    <svg viewBox="0 0 48 40" className="-mt-[0.2em] h-[1.15em] w-auto" fill="currentColor">
      <path d="M17 0c1.3 9.6 5.4 13.7 15 15-9.6 1.3-13.7 5.4-15 15-1.3-9.6-5.4-13.7-15-15 9.6-1.3 13.7-5.4 15-15Z" />
      <path d="M36 17c.9 6.2 3.6 8.9 9.8 9.8-6.2.9-8.9 3.6-9.8 9.8-.9-6.2-3.6-8.9-9.8-9.8 6.2-.9 8.9-3.6 9.8-9.8Z" />
    </svg>
  );
}

/** Çizgisel göz. */
function Eye() {
  return (
    <svg
      viewBox="0 0 64 28"
      className="h-[0.7em] w-auto"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M2 14C10 5 20 1.5 32 1.5S54 5 62 14c-8 9-18 12.5-30 12.5S10 23 2 14Z" />
      <ellipse cx="32" cy="14" rx="11" ry="11" />
      <ellipse cx="32" cy="14" rx="6.5" ry="4.5" transform="rotate(-25 32 14)" />
      <path d="M2 14h9M53 14h9" />
    </svg>
  );
}
