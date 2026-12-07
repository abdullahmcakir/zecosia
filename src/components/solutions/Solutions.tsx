"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// TODO: widget'lardaki rakamlar ve sohbet metni yer tutucu.
const ITEMS: { key: string; label: string; title: string; text: string; visual: ReactNode }[] = [
  {
    key: "gunluk",
    label: "Günlük kombin",
    title: "Her sabah, gününe hazır",
    text: "Hava durumu, takvimin ve dolabındaki parçalar bir araya gelir. Uyandığında kombinin seni bekler.",
    visual: <DailyVisual />,
  },
  {
    key: "asistan",
    label: "Stil asistanı",
    title: "Sor, anında cevap al",
    text: "Düğün, iş görüşmesi ya da hafta sonu kaçamağı. Ne giyeceğini sor, Zecosia dolabından seçsin.",
    visual: <ChatVisual />,
  },
  {
    key: "analiz",
    label: "Dolap analizi",
    title: "Dolabının nabzını tut",
    text: "Neyi sık giydiğini, neyin dolapta unutulduğunu gör. Bir sonraki alışverişi bilerek yap.",
    visual: <AnalysisVisual />,
  },
  {
    key: "plan",
    label: "Haftalık plan",
    title: "Haftanı önceden giyin",
    text: "Toplantılar, davetler, seyahatler. Haftanın kombinlerini pazar akşamından hazırla, sabahları düşünme.",
    visual: <PlanVisual />,
  },
];

export default function Solutions() {
  const [active, setActive] = useState(0);
  const panels = useRef<(HTMLElement | null)[]>([]);

  // Ekranın ortasına gelen panel aktif olur
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    panels.current.forEach((p) => p && io.observe(p));
    return () => io.disconnect();
  }, []);

  const goTo = (i: number) => panels.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <section id="cozumler" className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-[1550px]">
        <span className="inline-block rounded-[4px] border border-zinc-300 px-3.5 py-1.5 text-[15px] text-[#18181b]">Nasıl çalışır</span>
        <h2 className="mt-7 text-[38px] font-medium leading-[1.1] tracking-[-0.045em] text-[#0a0a0a] sm:text-[54px]">
          Yapay zekâ, gerçek dolabına uygulandı
        </h2>
        <p className="mt-5 max-w-[760px] text-[18px] leading-[1.6] text-[#6b6b70] sm:text-[20px]">
          Trend listeleri değil, senin parçaların, senin günün ve senin tarzın için tasarlanmış öneriler.
        </p>

        <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-[490px_1fr] lg:gap-[70px]">
          {/* Sol: yapışkan menü */}
          <nav className="hidden lg:block">
            <ul className="sticky top-32 space-y-4 border-l border-zinc-200">
              {ITEMS.map((it, i) => (
                <li key={it.key} className="relative pl-4">
                  <span
                    className={`absolute -left-px top-0 h-full w-px bg-[#0a0a0a] transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
                  />
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    className={`flex w-full items-center gap-4 rounded-[4px] border border-zinc-200 px-5 py-3.5 text-left text-[24px] tracking-[-0.03em] transition-colors duration-300 ${active === i ? "text-[#0a0a0a]" : "text-zinc-300 hover:text-zinc-500"}`}
                  >
                    <span className={`size-2.5 rounded-full transition-colors duration-300 ${active === i ? "bg-[#0a0a0a]" : "bg-zinc-300"}`} />
                    {it.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sağ: paneller */}
          <div className="space-y-28 lg:space-y-36">
            {ITEMS.map((it, i) => (
              <article
                key={it.key}
                ref={(el) => {
                  panels.current[i] = el;
                }}
                data-index={i}
              >
                <span className="inline-flex items-center gap-4 rounded-[4px] border border-zinc-200 px-5 py-3.5 text-[22px] tracking-[-0.03em] text-[#0a0a0a] sm:text-[24px]">
                  <span className="size-2.5 rounded-full bg-[#0a0a0a]" />
                  {it.label}
                </span>
                <h3 className="mt-7 text-[34px] font-medium leading-[1.1] tracking-[-0.045em] text-[#0a0a0a] sm:text-[50px]">{it.title}</h3>
                <p className="mt-5 max-w-[960px] text-[18px] leading-[1.6] tracking-[0.005em] text-[#6b6b70] sm:text-[20px]">{it.text}</p>
                <Stage>{it.visual}</Stage>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- sahne: tepe manzarası + köşe işaretleri + cam çerçeve ---------- */

function Stage({ children }: { children: ReactNode }) {
  return (
    <div className="relative mt-10 aspect-[970/525] w-full overflow-hidden rounded-[2px]">
      <Landscape />
      {(["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"] as const).map((c) => (
        <span key={c} className={`absolute size-3 border-white/80 ${c}`} />
      ))}
      <div className="absolute inset-x-[7.5%] inset-y-[10%] rounded-[16px] border-2 border-white/30 bg-white/10 backdrop-blur-[2px]">
        <div className="absolute inset-[6%] flex items-stretch justify-center gap-3">{children}</div>
      </div>
    </div>
  );
}

function Landscape() {
  return (
    <svg viewBox="0 0 970 525" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6d2c3" />
          <stop offset="0.55" stopColor="#a9c1b5" />
          <stop offset="1" stopColor="#7fa48d" />
        </linearGradient>
        <linearGradient id="near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb36a" />
          <stop offset="1" stopColor="#3f7a3a" />
        </linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <rect width="970" height="525" fill="url(#sky)" />
      <path d="M0 210 C 180 150, 330 190, 480 160 S 800 150, 970 190 V525 H0Z" fill="#9db7aa" opacity="0.7" filter="url(#soft)" />
      <path d="M0 300 C 160 250, 340 290, 520 260 S 820 250, 970 290 V525 H0Z" fill="#8eae98" opacity="0.8" filter="url(#soft)" />
      <path d="M0 400 C 200 350, 420 380, 600 360 S 860 350, 970 380 V525 H0Z" fill="url(#near)" opacity="0.9" />
      <path d="M0 470 C 240 430, 520 450, 970 430 V525 H0Z" fill="#4f8a3f" />
    </svg>
  );
}

/* ---------- widget kartı (noktalı zemin) ---------- */

function Card({ title, sub, action, children, className = "" }: {
  title: string; sub?: string; action?: string; children: ReactNode; className?: string;
}) {
  return (
    <div className={`dot-grid flex min-w-0 flex-1 flex-col rounded-[4px] bg-white p-[3.2%] text-[#0a0a0a] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.35)] ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[clamp(12px,1.25vw,19px)] tracking-[-0.02em]">{title}</p>
          {sub && <p className="mt-0.5 text-[clamp(8px,0.75vw,12px)] text-zinc-500">{sub}</p>}
        </div>
        {action && <span className="text-[clamp(8px,0.75vw,12px)] text-zinc-500">{action}</span>}
      </div>
      {children}
    </div>
  );
}

function Pill({ children, tone = "green" }: { children: ReactNode; tone?: "green" | "red" }) {
  return (
    <span className={`rounded-full px-1.5 py-px text-[clamp(7px,0.6vw,10px)] font-medium ${tone === "green" ? "bg-[#14c79a] text-[#04382b]" : "bg-rose-50 text-rose-500 ring-1 ring-rose-200"}`}>
      {children}
    </span>
  );
}

const small = "text-[clamp(7px,0.65vw,11px)] text-zinc-500";

/* ---------- 1: günlük kombin ---------- */

function DailyVisual() {
  return (
    <>
      <Card title="Bugünün kombinleri">
        <p className={`mt-[6%] ${small}`}>Ana değer</p>
        <p className="mt-1 flex items-center gap-2 text-[clamp(14px,1.5vw,24px)] tracking-[-0.03em]">
          3 kombin hazır <Pill>+2 yeni</Pill>
        </p>
        <div className="mt-[6%] border-l-2 border-[#14b88f] pl-3">
          <p className={small}>Dolabından</p>
          <p className="text-[clamp(11px,1.1vw,18px)]">11 parça</p>
          <div className={`mt-1 flex justify-between ${small}`}>
            <span>Keten gömlek, chino, loafer…</span>
            <span>%85 uyum</span>
          </div>
          <span className="mt-1.5 block h-[3px] w-[85%] rounded bg-gradient-to-r from-[#0f9f7a] to-[#5ee6c2]" />
        </div>
        <div className="mt-[6%] border-l-2 border-rose-500 pl-3">
          <p className={small}>Eksik kalan</p>
          <p className="text-[clamp(11px,1.1vw,18px)]">1 parça</p>
        </div>
      </Card>
      <Card title="Dolap kullanımı" action="Tümü">
        <Gauge value={68} />
      </Card>
    </>
  );
}

// Sunucu/tarayıcı ondalık farkı hydration hatası vermesin diye yuvarla
const r = (x: number) => Math.round(x * 100) / 100;

function Gauge({ value }: { value: number }) {
  const n = 44;
  return (
    <div className="relative mt-auto">
      <svg viewBox="0 0 220 120" className="w-full" aria-hidden>
        {Array.from({ length: n }).map((_, i) => {
          const a = Math.PI - (i / (n - 1)) * Math.PI;
          const on = i / (n - 1) <= value / 100;
          const r1 = 82, r2 = 104, cx = 110, cy = 112; // yarıçaplar ve merkez
          return (
            <line
              key={i}
              x1={r(cx + r1 * Math.cos(a))} y1={r(cy - r1 * Math.sin(a))}
              x2={r(cx + r2 * Math.cos(a))} y2={r(cy - r2 * Math.sin(a))}
              stroke={on ? "#0f9f7a" : "#e4e4e7"} strokeWidth="2.4" strokeLinecap="round"
            />
          );
        })}
      </svg>
      <div className="absolute inset-x-0 bottom-[2%] flex flex-col items-center">
        <Pill>+%12</Pill>
        <p className="mt-1 text-[clamp(22px,3vw,48px)] leading-none tracking-[-0.05em]">%{value}</p>
        <p className={`mt-1 ${small}`}>geçen hafta: %56</p>
      </div>
    </div>
  );
}

/* ---------- 2: stil asistanı ---------- */

function ChatVisual() {
  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[4px] bg-white shadow-[0_10px_30px_-15px_rgba(0,0,0,0.35)]">
      <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-[2.5%] py-[1.6%]">
        <div className="flex items-center gap-2.5">
          <span className="grid size-[clamp(22px,2.2vw,34px)] place-items-center rounded-full bg-zinc-200/70">
            <svg viewBox="0 0 24 24" width="60%" height="60%" fill="none" stroke="#0f9f7a" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <path d="M12 4v3M6 9h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2Z" />
              <circle cx="9" cy="14" r="1" fill="#0f9f7a" /><circle cx="15" cy="14" r="1" fill="#0f9f7a" />
            </svg>
          </span>
          <div>
            <p className="text-[clamp(11px,1.15vw,18px)] tracking-[-0.02em]">Zecosia Asistan</p>
            <p className="flex items-center gap-1 text-[clamp(7px,0.65vw,11px)] text-zinc-500">
              <span className="size-1.5 rounded-full bg-emerald-500" /> Çevrimiçi
            </p>
          </div>
        </div>
        <span className="text-[clamp(12px,1.2vw,18px)] text-zinc-700">— ✕</span>
      </div>
      <div className="dot-grid flex flex-1 flex-col gap-[3.5%] px-[2.5%] py-[3%] text-[clamp(8px,0.8vw,13px)]">
        <Bubble me>Cuma düğüne gidiyorum, ne giysem?</Bubble>
        <Bubble>Dolabında lacivert takım ve beyaz gömlek var. Taba loafer ile tamamlayalım mı?</Bubble>
        <Bubble me>Olur, kravat da önerir misin?</Bubble>
        <span className="flex w-fit gap-1 rounded-full bg-zinc-100 px-3 py-2">
          {[0, 1, 2].map((d) => (
            <span key={d} className="typing-dot size-1.5 rounded-full bg-zinc-400" style={{ animationDelay: `${d * 150}ms` }} />
          ))}
        </span>
      </div>
      <div className="border-t border-zinc-200 p-[2%]">
        <div className="flex items-center justify-between rounded-[6px] bg-zinc-100 px-3 py-[1.4%] text-[clamp(8px,0.8vw,13px)] text-zinc-400">
          Bir soru sor…
          <span className="grid size-[clamp(18px,1.8vw,28px)] place-items-center rounded-[4px] bg-[#0f9f7a] text-white">➤</span>
        </div>
      </div>
    </div>
  );
}

function Bubble({ me = false, children }: { me?: boolean; children: ReactNode }) {
  return (
    <p className={`w-fit max-w-[70%] rounded-full px-3 py-1.5 ${me ? "self-end bg-[#d4f5ea]" : "bg-zinc-100"}`}>{children}</p>
  );
}

/* ---------- 3: dolap analizi ---------- */

const DAYS = ["Cmt", "Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];

function AnalysisVisual() {
  return (
    <>
      <Card title="En çok giyilenler" sub="Son 7 gün" action="Tümü">
        <p className="mt-[5%] flex items-center gap-1.5 text-[clamp(14px,1.6vw,26px)] tracking-[-0.03em]">
          23 kez <Pill>+%12</Pill>
        </p>
        <p className={small}>Toplam giyim</p>
        <BarChart values={[30, 22, 58, 100, 10, 40, 52, 66]} peak={3} color="from-[#0f9f7a] to-[#14d3a1]" tag="9 kez" tagTone="green" />
      </Card>
      <Card title="Unutulanlar" sub="30 gündür giyilmedi" action="Tümü">
        <p className="mt-[5%] flex items-center gap-1.5 text-[clamp(14px,1.6vw,26px)] tracking-[-0.03em]">
          <span className="h-[1em] w-0.5 bg-rose-500" />
          14 parça <Pill tone="red">−%8</Pill>
        </p>
        <p className={small}>Yeniden öner</p>
        <BarChart values={[30, 22, 58, 100, 10, 40, 52, 66]} peak={3} color="from-rose-500 to-rose-500" tag="5 parça" tagTone="white" />
      </Card>
    </>
  );
}

function BarChart({ values, peak, color, tag, tagTone }: {
  values: number[]; peak: number; color: string; tag: string; tagTone: "green" | "white";
}) {
  return (
    <div className="mt-auto">
      <div className="relative flex h-[clamp(70px,10.5vw,160px)] items-end gap-[3%]">
        {values.map((v, i) => (
          <div key={i} className="relative flex h-full flex-1 items-end">
            <span
              className={`block w-full rounded-[3px] ${i === peak ? `bg-gradient-to-b ${color}` : "border border-zinc-200 bg-gradient-to-b from-zinc-50 to-zinc-100"}`}
              style={{ height: `${v}%` }}
            />
            {i === peak && (
              <span
                className={`absolute left-[115%] top-[10%] whitespace-nowrap rounded-[4px] px-1.5 py-0.5 text-[clamp(7px,0.65vw,11px)] ${tagTone === "green" ? "bg-[#14c79a] text-white" : "bg-white text-zinc-800 ring-1 ring-zinc-200"}`}
              >
                {tag}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-[3%]">
        {DAYS.map((d, i) => (
          <span key={i} className={`flex-1 text-center text-[clamp(6px,0.6vw,10px)] ${i === peak ? "text-zinc-900" : "text-zinc-400"}`}>{d}</span>
        ))}
      </div>
    </div>
  );
}

/* ---------- 4: haftalık plan ---------- */

function PlanVisual() {
  const week = [
    { d: "Pzt", e: "Ofis", c: ["#1e3a5f", "#f5f5f4", "#7c4a2d"] },
    { d: "Sal", e: "Sunum", c: ["#111827", "#e5e7eb", "#3f3f46"] },
    { d: "Çar", e: "Spor", c: ["#e4e4e7", "#0ea5e9", "#fafafa"] },
    { d: "Per", e: "Kahve", c: ["#d6c7b0", "#57534e", "#fafaf9"] },
    { d: "Cum", e: "Düğün", c: ["#0f172a", "#f8fafc", "#9f1239"] },
    { d: "Cmt", e: "Brunch", c: ["#fde68a", "#f5f5f4", "#a16207"] },
    { d: "Paz", e: "Serbest", c: [] },
  ];
  return (
    <Card title="Bu haftanın planı" sub="7 – 13 Aralık" action="Düzenle">
      <div className="mt-[4%] grid flex-1 grid-cols-7 gap-[1.5%]">
        {week.map((w, i) => (
          <div
            key={w.d}
            className={`flex flex-col rounded-[4px] border p-[8%] ${i === 0 ? "border-[#0f9f7a] bg-[#ecfdf6]" : "border-zinc-200 bg-white"}`}
          >
            <span className={`text-[clamp(7px,0.7vw,12px)] ${i === 0 ? "font-semibold text-[#0f9f7a]" : "text-zinc-500"}`}>{w.d}</span>
            <span className="mt-1 text-[clamp(8px,0.85vw,14px)] tracking-[-0.02em]">{w.e}</span>
            <div className="mt-auto flex flex-col gap-[6px] pt-3">
              {w.c.length ? (
                w.c.map((c, j) => <span key={j} className="h-[clamp(14px,2.2vw,34px)] rounded-[3px] ring-1 ring-black/5" style={{ background: c }} />)
              ) : (
                <span className="grid h-[clamp(50px,7.6vw,114px)] place-items-center rounded-[3px] border border-dashed border-zinc-300 text-[clamp(10px,1vw,16px)] text-zinc-400">+</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
