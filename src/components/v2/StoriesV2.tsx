"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// TODO: yer tutucu kullanıcı hikâyeleri. Gerçek yorum, isim, fotoğraf ve videolarla değiştir.
const STORIES = [
  {
    tag: "Ofis",
    name: "Elif Aydın",
    role: "Grafik tasarımcı",
    quote: "“Dolabımda olduğunu unuttuğum parçalarla her hafta yeni kombinler çıkıyor.”",
    img: "/stories/story-1.webp",
    zoom: 1.32, // polaroid çerçevesini kırpmak için
  },
  {
    tag: "Seyahat",
    name: "Deniz Kaya",
    role: "İçerik üreticisi",
    quote: "“Valizi artık kombinlere göre hazırlıyorum. Yarı yarıya az eşya, hep farklı görünüm.”",
    img: "/stories/story-2.webp",
    zoom: 1,
  },
  {
    tag: "Günlük",
    name: "Selin Toprak",
    role: "Avukat",
    quote: "“Toplantı günlerimi takvimden görüyor, ona göre öneriyor. Sabah 15 dakika kazandım.”",
    img: "/stories/story-3.webp",
    zoom: 1.32,
  },
];
const VIDEO = "/stories/outfits.mp4";

// TODO: gerçek iş ortağı / basın logoları gelince bu satırı logolarla değiştir
const OCCASIONS = ["Ofis", "Hafta sonu", "Davet", "Seyahat"];

export default function StoriesV2() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="hikayeler" className="bg-[linear-gradient(180deg,#c2ccd2_0%,#f6f4f0_100%)] px-3 py-3 sm:px-4">
      <div className="rounded-[24px] bg-[#1d2321] px-5 pb-20 pt-24 sm:px-9 sm:pt-32">
        <h2 className="mx-auto max-w-[640px] text-center font-serif text-[36px] leading-[1.06] tracking-[-0.03em] text-[#f1efe9] sm:text-[48px]">
          Ofisten hafta sonuna,
          <br className="hidden sm:block" /> <em className="italic">her güne</em> göre tasarlandı
        </h2>

        <div
          className="mx-auto mt-16 flex h-[620px] max-w-[1320px] flex-col gap-3 sm:mt-20 md:h-[520px] md:flex-row"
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

        <ul className="mx-auto mt-20 flex max-w-[720px] flex-wrap items-center justify-center gap-x-14 gap-y-4 text-[#f1efe9]/40">
          {OCCASIONS.map((o, i) => (
            <li key={o} className={i % 2 ? "font-serif text-[24px] tracking-[-0.01em]" : "text-[20px] font-semibold tracking-[-0.03em]"}>
              {o}
            </li>
          ))}
        </ul>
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
  const dim = state === "dim";

  // Video yalnızca kart açıldığında oynar; kapanınca durur ve başa sarar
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
      className="relative min-h-0 min-w-0 overflow-hidden rounded-[18px] bg-[#2a302d] text-left transition-[flex-grow] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      style={{ flexGrow: open ? 1.9 : 1, flexBasis: 0 }}
    >
      <Image
        src={story.img}
        alt=""
        fill
        sizes="(min-width: 768px) 55vw, 100vw"
        className="object-cover"
        style={{ transform: `scale(${story.zoom})` }}
        draggable={false}
      />
      <video
        ref={videoRef}
        src={VIDEO}
        muted
        loop
        playsInline
        preload="metadata"
        className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />

      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <span className={`pointer-events-none absolute inset-0 bg-[#1d2321] transition-opacity duration-500 ${dim ? "opacity-50" : "opacity-0"}`} />

      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white sm:p-8">
        <span className={`block min-w-0 transition-opacity duration-500 ${dim ? "opacity-50" : "opacity-100"}`}>
          {/* Alıntı: sabit genişlik, kart büyürken satırlar kaymasın */}
          <span
            className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
          >
            <span className="overflow-hidden">
              <span className="mb-5 block w-[min(360px,64vw)] font-serif text-[22px] leading-[1.2] tracking-[-0.01em] sm:text-[24px]">
                {story.quote}
              </span>
            </span>
          </span>
          <span className="block text-[24px] font-semibold tracking-[-0.03em] sm:text-[28px]">{story.tag}</span>
          <span className="mt-1 block text-[13px] font-medium text-white/70">
            {story.name} · {story.role}
          </span>
        </span>

        <span
          className={`grid size-11 shrink-0 place-items-center rounded-[12px] transition-all duration-500 ${
            open ? "bg-[#f4f3ee] text-[#1c1c1a]" : "bg-white/15 text-white backdrop-blur-md"
          } ${dim ? "opacity-40" : ""}`}
        >
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </span>
      </span>
    </button>
  );
}
