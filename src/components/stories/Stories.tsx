"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// TODO: yer tutucu içerik. Gerçek kullanıcı hikâyeleri, posterleri ve videoları gelince değiştir.
// Dosyalar: public/stories/ (poster: dikey görsel, video: dikey mp4, mümkünse < 3 MB)
const STORIES = [
  {
    name: "Elif Aydın",
    role: "Grafik tasarımcı + Sanat yönetmeni",
    quote: "“Sabahları ne giyeceğimi düşünmüyorum artık. Dolabımda olduğunu unuttuğum parçalarla yeni kombinler çıkıyor.”",
    poster: "/stories/story-1.webp",
    video: "/stories/outfits.mp4",
    zoom: 1.32, // polaroid çerçevesini kırpmak için
  },
  {
    name: "Deniz Kaya",
    role: "Sık seyahat eden + İçerik üreticisi",
    quote: "“Valizi hafta sonu kombinlerine göre hazırlıyorum. Az parça, hep farklı görünüm.”",
    poster: "/stories/story-2.webp",
    video: "/stories/outfits.mp4",
    zoom: 1,
  },
  {
    name: "Selin Toprak",
    role: "Avukat + Moda meraklısı",
    quote: "“Toplantı günlerimi takvimden görüyor, ona göre öneriyor. Küçük ama günümü değiştiren bir şey.”",
    poster: "/stories/story-3.webp",
    video: "/stories/outfits.mp4",
    zoom: 1.32,
  },
];

export default function Stories() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="yorumlar" className="bg-[#0b0b0b] px-4 py-24 sm:px-6 sm:py-32">
      <div
        className="mx-auto flex h-[560px] max-w-[1125px] flex-col gap-2.5 md:h-[720px] md:flex-row"
        onMouseLeave={() => setActive(null)}
      >
        {STORIES.map((s, i) => (
          <StoryCard
            key={s.name}
            story={s}
            state={active === null ? "idle" : active === i ? "open" : "dim"}
            onEnter={() => setActive(i)}
            onToggle={() => setActive((cur) => (cur === i ? null : i))}
          />
        ))}
      </div>
    </section>
  );
}

function StoryCard({
  story,
  state,
  onEnter,
  onToggle,
}: {
  story: (typeof STORIES)[number];
  state: "idle" | "open" | "dim";
  onEnter: () => void;
  onToggle: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const open = state === "open";

  // Video yalnızca kart açıldığında oynar; kapanınca durur ve başa sarar.
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (open) {
      el.play().catch(() => {});
    } else {
      el.pause();
      el.currentTime = 0;
    }
  }, [open]);

  return (
    <button
      type="button"
      onMouseEnter={onEnter}
      onFocus={onEnter}
      onClick={onToggle}
      aria-expanded={open}
      className="group relative min-h-0 min-w-0 overflow-hidden rounded-[10px] bg-[#1a1a1a] text-left transition-[flex-grow] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      style={{ flexGrow: open ? 2 : 1, flexBasis: 0 }}
    >
      {/* Poster */}
      <Image
        src={story.poster}
        alt=""
        fill
        sizes="(min-width: 768px) 50vw, 100vw"
        className="absolute inset-0 size-full object-cover transition-transform duration-700"
        style={{ transform: `scale(${story.zoom})` }}
        draggable={false}
      />

      {/* Video: sadece açık kartta görünür ve oynar */}
      <video
        ref={videoRef}
        src={story.video}
        muted
        loop
        playsInline
        preload="metadata"
        className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />

      {/* Okunabilirlik için alt gradyan + diğer kartlar açıkken karartma */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <span
        className={`pointer-events-none absolute inset-0 bg-black transition-opacity duration-500 ${state === "dim" ? "opacity-50" : "opacity-0"}`}
      />

      {/* Metin */}
      <span className="absolute inset-x-0 bottom-0 block p-6 text-white sm:p-8">
        <span className={`block transition-opacity duration-500 ${state === "dim" ? "opacity-50" : "opacity-100"}`}>
          <span className="block text-[20px] font-semibold tracking-[-0.03em] sm:text-[22px]">{story.name}</span>
          <span className="mt-1 block max-w-[180px] text-[13px] font-semibold leading-[1.25] text-white/80">{story.role}</span>
        </span>

        {/* Alıntı: sabit genişlik, kart büyürken satırlar kaymasın */}
        <span
          className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <span className="overflow-hidden">
            <span className="mt-6 block w-[min(330px,70vw)] text-[19px] font-semibold leading-[1.25] tracking-[-0.02em] sm:text-[21px]">
              {story.quote}
            </span>
          </span>
        </span>
      </span>
    </button>
  );
}
