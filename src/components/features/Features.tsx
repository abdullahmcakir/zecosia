import type { ReactNode } from "react";

const FEATURES: { title: string; text: string; visual: ReactNode }[] = [
  {
    title: "Akıllı kombin önerisi",
    text: "Zecosia gününe ve planlarına bakıp ne giyeceğini senin yerine düşünür.",
    visual: <PlannerVisual />,
  },
  {
    title: "Hava ve takvime duyarlı",
    text: "Yağmur mu var, toplantın mı uzadı? Kombinin ona göre değişir.",
    visual: <WeatherVisual />,
  },
  {
    title: "Dijital gardırop",
    text: "Her parçayı bir kez ekle, renk, mevsim ve tarzına göre etiketlensin.",
    visual: <WardrobeVisual />,
  },
];

export default function Features() {
  return (
    <section id="ozellikler" className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="text-center">
          <p className="text-[18px] font-medium tracking-[-0.01em] text-[#6b6b70] sm:text-[20px]">Yapay zekâ destekli</p>
          <h2 className="mt-3 text-[36px] font-semibold leading-[1.15] tracking-[-0.04em] sm:text-[44px]">
            <span className="block text-[#77777a]">Daha az düşün,</span>
            <span className="block text-[#0a0a0a]">daha iyi giyin.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 sm:mt-14">
          {FEATURES.map((f) => (
            <article key={f.title}>
              <div className="sky-card feature-card relative aspect-square overflow-hidden rounded-[28px]">
                {/* İçerik 450px'lik sabit tuvalde tasarlandı; kart genişliğine göre ölçeklenir */}
                <div className="feature-canvas absolute left-0 top-0 size-[450px]">{f.visual}</div>
              </div>
              <h3 className="mt-10 text-[21px] font-medium tracking-[-0.02em] text-[#0a0a0a]">{f.title}</h3>
              <p className="mt-3 max-w-[360px] text-[20px] leading-[1.6] tracking-[-0.02em] text-[#77777a]">{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- küçük ortak parçalar ---------- */

function Widget({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`absolute rounded-[18px] bg-white text-[#18181b] shadow-[0_12px_30px_-12px_rgba(14,116,144,0.35)] ${className}`}>
      {children}
    </div>
  );
}

function Tag({ tone, children }: { tone: "rose" | "green"; children: ReactNode }) {
  const cls = tone === "rose" ? "bg-rose-100 text-rose-500" : "bg-emerald-100 text-emerald-600";
  return <span className={`rounded-full px-1.5 py-[1px] text-[8px] font-semibold ${cls}`}>{children}</span>;
}

function Clock() {
  return (
    <svg viewBox="0 0 12 12" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
      <circle cx="6" cy="6" r="5" />
      <path d="M6 3.2V6l1.8 1.1" strokeLinecap="round" />
    </svg>
  );
}

function Swatches({ colors }: { colors: string[] }) {
  return (
    <span className="flex -space-x-1.5">
      {colors.map((c) => (
        <span key={c} className="size-[15px] rounded-full border-2 border-white" style={{ background: c }} />
      ))}
    </span>
  );
}

function OutfitRow({ name, time, date, tag, tone, colors, faded = false }: {
  name: string; time: string; date: string; tag: string; tone: "rose" | "green"; colors: string[]; faded?: boolean;
}) {
  return (
    <div className={`border-b border-zinc-100 py-3 last:border-0 ${faded ? "opacity-40" : ""}`}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold">{name}</span>
        <Tag tone={tone}>{tag}</Tag>
      </div>
      <div className="mt-1 flex items-center gap-1 text-[8.5px] text-zinc-500">
        <Clock />
        {time}
      </div>
      <div className="mt-1.5 flex items-center justify-between text-[8.5px] text-zinc-500">
        <span>{date}</span>
        <Swatches colors={colors} />
      </div>
    </div>
  );
}

function ListDot({ on = true }: { on?: boolean }) {
  return (
    <span className={`grid size-[13px] place-items-center rounded-full ${on ? "bg-sky-100" : "bg-zinc-100"}`}>
      <span className={`size-[6px] rounded-full ${on ? "bg-sky-400" : "bg-zinc-300"}`} />
    </span>
  );
}

/* ---------- 1. kart: plan listesi ---------- */

function PlannerVisual() {
  return (
    <>
      <Widget className="left-0 top-0 w-[52%] rounded-tl-none px-5 pb-2 pt-6">
        <div className="flex items-center justify-between text-[10px] font-semibold">
          <span>Bu haftanın kombinleri</span>
          <span className="text-[14px] font-light text-zinc-400">+</span>
        </div>
        <OutfitRow name="Ofis" time="08:30 - 18:00" date="Pazartesi" tag="Öncelikli" tone="rose" colors={["#1e3a5f", "#d6c7b0", "#7c4a2d"]} />
        <OutfitRow name="Akşam yemeği" time="19:30 - 22:00" date="Çarşamba" tag="Rahat" tone="green" colors={["#f5f5f4", "#8b6b4a", "#1f2937"]} />
        <OutfitRow name="Düğün" time="17:00 - 23:30" date="Cumartesi" tag="Öncelikli" tone="rose" colors={["#111827", "#e5e7eb", "#9f1239"]} />
      </Widget>

      <Widget className="bottom-[6%] right-[8%] w-[35%] px-4 py-4">
        <p className="text-[11px] font-semibold">Öne çıkan parçalar</p>
        <ul className="mt-3 space-y-[11px] text-[9.5px]">
          <li className="flex items-center gap-2"><ListDot />Lacivert blazer</li>
          <li className="flex items-center gap-2"><ListDot />Keten gömlek</li>
          <li className="flex items-center gap-2"><ListDot />Kahve chino</li>
          <li className="flex items-center gap-2 text-zinc-400"><ListDot on={false} />Taba loafer</li>
          <li className="flex items-center gap-2 text-zinc-400"><ListDot on={false} />Deri kemer</li>
        </ul>
      </Widget>

      <Widget className="bottom-[9%] left-[9%] flex w-[39%] items-center gap-3 px-3.5 py-3">
        <span className="grid size-[30px] place-items-center rounded-full border-2 border-sky-200 text-[11px] font-bold text-sky-500">5</span>
        <span className="text-[11px] font-semibold leading-tight">
          Hazırlanıyor
          <br />
          <span className="text-[9px] font-normal text-zinc-500">5 kombin</span>
        </span>
      </Widget>
    </>
  );
}

/* ---------- 2. kart: AI önerisi + takvim ---------- */

function WeatherVisual() {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  return (
    <>
      <Widget className="left-[18%] top-[12%] w-[64%] px-5 py-4">
        <div className="flex gap-3">
          <svg viewBox="0 0 24 24" width="22" height="22" className="shrink-0 text-sky-400" fill="currentColor" aria-hidden>
            <path d="M10 2l1.8 5.2L17 9l-5.2 1.8L10 16l-1.8-5.2L3 9l5.2-1.8L10 2zm8 11l.9 2.6 2.6.9-2.6.9L18 20l-.9-2.6-2.6-.9 2.6-.9L18 13z" />
          </svg>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <p className="text-[11px] font-semibold">AI Önerisi</p>
              <span className="text-[12px] leading-none text-zinc-400">×</span>
            </div>
            <p className="mt-1 text-[9.5px] leading-[1.5] text-zinc-500">
              Yarın öğleden sonra yağmur bekleniyor. Süet ayakkabı yerine botunu ve trençkotunu öne aldım.
            </p>
            <div className="mt-2 flex justify-end">
              <span className="rounded-full bg-sky-500 px-3 py-1 text-[9px] font-semibold text-white">Uygula</span>
            </div>
          </div>
        </div>
      </Widget>

      <Widget className="bottom-0 left-0 w-[46%] rounded-b-none rounded-l-none px-4 pb-0 pt-4">
        <div className="flex items-center justify-between text-[10px] font-semibold">
          <span>Plan</span>
          <span className="text-[14px] font-light text-zinc-400">+</span>
        </div>
        <OutfitRow name="Sunum günü" time="09:00 - 12:00" date="Salı" tag="Öncelikli" tone="rose" colors={["#1e3a5f", "#f5f5f4", "#3f3f46"]} />
        <OutfitRow name="Kahve buluşması" time="15:00 - 17:00" date="Perşembe" tag="Rahat" tone="green" colors={["#d6c7b0", "#57534e", "#fafaf9"]} />
        <OutfitRow name="Doğum günü" time="20:00 - 23:00" date="Cuma" tag="Öncelikli" tone="rose" colors={["#111827", "#9f1239", "#e5e7eb"]} faded />
      </Widget>

      <Widget className="bottom-0 right-0 w-[49%] rounded-b-none rounded-r-none px-4 pb-4 pt-4">
        <div className="flex items-center justify-between text-[10px] font-semibold">
          <span>Takvim</span>
          <span className="text-[14px] font-light text-zinc-400">+</span>
        </div>
        <div className="mt-3 flex items-center justify-between text-[9px] font-semibold">
          <span>Aralık 2026 <span className="text-sky-500">›</span></span>
          <span className="space-x-3 text-zinc-500">‹ ›</span>
        </div>
        <div className="mt-2 grid grid-cols-7 gap-y-2 text-center text-[9px]">
          {["PZ", "PT", "SA", "ÇA", "PE", "CU", "CT"].map((d) => (
            <span key={d} className="text-[7px] text-zinc-400">{d}</span>
          ))}
          <span /><span />
          {days.map((d) => (
            <span key={d} className={d === 7 ? "mx-auto grid size-[17px] place-items-center rounded-[5px] bg-sky-500 text-white" : ""}>
              {d}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between text-[8px] text-zinc-500">
          <span>Saat</span>
          <span className="rounded bg-zinc-100 px-1.5 py-0.5">07:30</span>
        </div>
      </Widget>
    </>
  );
}

/* ---------- 3. kart: parça ekleme formu ---------- */

function WardrobeVisual() {
  const rows: [string, ReactNode][] = [
    ["Açıklama", "Yünlü, tek düğmeli kesim..."],
    ["Mevsim", <Tag key="m" tone="green">Sonbahar / Kış</Tag>],
    ["Renk", <span key="r" className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-[#1e3a5f]" />Lacivert</span>],
    ["Kategori", "Dış giyim"],
    ["Uyum", "12 kombin"],
  ];
  return (
    <>
      <Widget className="left-[19%] top-[7%] flex w-[62%] items-center justify-between py-3 pl-4 pr-3">
        <span className="text-[10.5px] font-medium">
          Yeni parça: Lacivert blazer<span className="ml-px inline-block h-3 w-px translate-y-0.5 bg-zinc-800" />
        </span>
        <span className="rounded-full bg-sky-500 px-3 py-1 text-[9px] font-semibold text-white">Ekle</span>
      </Widget>

      <Widget className="bottom-0 left-[19%] top-[22%] w-[62%] rounded-b-none px-4 pt-5">
        <p className="text-[10px] font-semibold">Detaylar</p>
        <dl className="mt-2">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[42%_1fr] items-center border-b border-zinc-100 py-[11px] text-[9.5px]">
              <dt className="text-zinc-500">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </Widget>

      {/* askı ikonu */}
      <div className="absolute left-1/2 top-[62%] grid size-[28%] -translate-x-1/2 place-items-center rounded-[26px] bg-white/90 shadow-[0_12px_40px_-10px_rgba(14,116,144,0.45)]">
        <span className="grid size-[68%] place-items-center rounded-[22px] bg-gradient-to-b from-[#3cc2ff] to-[#1683f0] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]">
          <svg viewBox="0 0 24 24" width="58%" height="58%" fill="none" stroke="white" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 7.5a2 2 0 1 1 2-2c0 1-.8 1.5-2 2.3v1.4" />
            <path d="M12 9.2 3.6 15.4c-.8.6-.4 1.9.6 1.9h15.6c1 0 1.4-1.3.6-1.9L12 9.2Z" />
          </svg>
        </span>
      </div>
    </>
  );
}
