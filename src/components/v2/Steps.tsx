"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Step = {
  label: string;
  title: string;
  text: string;
  gain: string;
  img: string;
  /** Fotoğraf ise kartı doldurur; dekupe ise renkli zemin üstünde ortalanır */
  cover?: boolean;
  imgClass?: string;
  bg?: string;
};

const STEPS: Step[] = [
  {
    label: "Dolabını ekle",
    title: "Önce dolabını tanıyalım",
    text: "Parçalarının fotoğrafını çek, gerisini Zecosia halleder. Rengi, kumaşı ve kategoriyi kendisi tanır. Uzun formlar ya da tek tek etiketleme yok.",
    gain: "Birkaç dakikada dijitalleşmiş, düzenli bir gardırop.",
    img: "/showcase/flatlay.webp",
    cover: true,
  },
  {
    label: "Kombinini al",
    title: "Her sabah hazır bir kombin",
    text: "Havaya, takvimine ve tarzına göre dolabındaki parçalardan kombinler hazırlanır. Beğenmediğini geç, tek dokunuşla yenisi gelir.",
    gain: "Aynanın karşısında kaybolan sabahlara son.",
    img: "/v2/sunglasses.webp",
    imgClass: "w-[72%] -rotate-[8deg]",
    bg: "radial-gradient(60% 55% at 50% 45%, #ffb07a 0%, transparent 70%), linear-gradient(180deg, #f08a4b 0%, #d9612a 100%)",
  },
  {
    label: "Seninle büyür",
    title: "Zamanla seni öğrenir",
    text: "Giydiğin, beğendiğin ve geçtiğin her kombin bir sonraki öneriyi daha isabetli yapar. Yeni parça, yeni mevsim, yeni dönem; stilin seninle birlikte değişir.",
    gain: "Her hafta biraz daha sana benzeyen bir stilist.",
    img: "/showcase/loafers.webp",
    imgClass: "w-[56%] rotate-[14deg]",
    bg: "radial-gradient(60% 55% at 45% 40%, #dfe6d2 0%, transparent 70%), linear-gradient(180deg, #b9c6a7 0%, #94a581 100%)",
  },
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Her adımın başında ve sonunda kısa bir bekleme olsun diye geçişi segmentin ortasına sıkıştırır */
const ease = (t: number) => {
  const x = clamp((t - 0.25) / 0.5);
  return x * x * (3 - 2 * x);
};

export default function Steps() {
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);

  // Sadece geniş ekranda sabitlenir; mobilde kartlar alt alta akar
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!pinned) {
      cards.current.forEach((c) => c && (c.style.transform = c.style.filter = ""));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = track.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      const raw = clamp(-rect.top / span) * (STEPS.length - 1);
      const base = Math.min(Math.floor(raw), STEPS.length - 2);
      const p = base + ease(raw - base);

      cards.current.forEach((c, i) => {
        if (!c) return;
        const incoming = clamp(i - p); // 1 → aşağıda bekliyor, 0 → yerinde
        const behind = clamp(p - i); // üstüne yeni kart geldikçe geri çekilir
        c.style.transform = `translate3d(0, ${incoming * 100}vh, 0) scale(${1 - behind * 0.06})`;
        c.style.filter = `brightness(${1 - behind * 0.25})`;
      });
      setActive(Math.round(p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pinned]);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    if (!pinned) return cards.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (span * i) / (STEPS.length - 1), behavior: "smooth" });
  };

  return (
    <section id="adimlar" className="bg-[linear-gradient(180deg,#c9d0d3_0%,#c2ccd2_100%)] px-6 lg:px-12">
      <div className="mx-auto max-w-[620px] pb-14 pt-24 text-center lg:pb-4">
        <h2 className="font-serif text-[36px] leading-[1.06] tracking-[-0.03em] text-[#1c1c1a] sm:text-[48px]">
          İlk fotoğraftan <em className="italic">ilk</em> kombine net bir yol
        </h2>
        <p className="mx-auto mt-5 max-w-[440px] text-[15px] leading-[1.6] text-[#5d6266]">
          Kurulumu dakikalar süren, sonrasında her gün kendiliğinden çalışan sade bir düzen.
        </p>
      </div>

      {/* Sabitlenen alan: yükseklik = adım sayısı kadar ekran; içerik sticky kalır */}
      <div ref={track} className="relative mx-auto max-w-[1320px]" style={pinned ? { height: `${STEPS.length * 100}svh` } : undefined}>
        <div className="grid gap-10 pb-24 lg:sticky lg:top-0 lg:h-svh lg:overflow-hidden lg:grid-cols-[230px_1fr] lg:items-center lg:gap-12 lg:pb-0 lg:pt-[72px]">
          <ol className="hidden self-center lg:block">
            {STEPS.map((s, i) => (
              <li key={s.label}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  className={`block py-0.5 text-left text-[26px] leading-[1.25] tracking-[-0.025em] transition-colors duration-500 xl:text-[28px] ${
                    active === i ? "text-[#1c1c1a]" : "text-[#1c1c1a]/25 hover:text-[#1c1c1a]/45"
                  }`}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ol>

          <div className="relative grid gap-6 lg:block lg:h-[min(560px,calc(100svh-160px))]">
            {STEPS.map((s, i) => (
              <article
                key={s.title}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                style={{ zIndex: i, transform: pinned && i > 0 ? "translate3d(0,100vh,0)" : undefined }}
                className="grid origin-top gap-2 will-change-transform lg:absolute lg:inset-0 lg:grid-cols-[1.15fr_1fr]"
              >
                <div
                  className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[18px] lg:aspect-auto"
                  style={s.bg ? { background: s.bg } : undefined}
                >
                  {s.cover ? (
                    <Image src={s.img} alt="" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover object-[50%_35%]" />
                  ) : (
                    <Image
                      src={s.img}
                      alt=""
                      width={1100}
                      height={600}
                      sizes="(min-width: 1024px) 420px, 70vw"
                      className={`h-auto drop-shadow-[0_30px_35px_rgba(0,0,0,0.3)] ${s.imgClass}`}
                    />
                  )}
                </div>

                <div className="flex flex-col justify-between gap-10 rounded-[18px] bg-[#f4f3ee] p-7 lg:p-10">
                  <div>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#4f6a7d]">Adım 0{i + 1}</span>
                    <h3 className="mt-3 text-[21px] font-medium tracking-[-0.015em] text-[#1c1c1a]">{s.title}</h3>
                    <p className="mt-4 max-w-[420px] text-[15px] leading-[1.65] text-[#6b6862]">{s.text}</p>
                  </div>
                  <div className="rounded-[14px] bg-[#e4e2dc] p-5">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4f6a7d]">Ne kazanırsın</span>
                    <p className="mt-2.5 text-[14px] leading-[1.55] text-[#6b6862]">{s.gain}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
