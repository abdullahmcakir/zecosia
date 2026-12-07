import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Yazı/görsel sırayla yer değiştiren üç satır. Görsellerin üstünde buzlu cam bilgi kartları var.
 * TODO: rakamlar ve iddialar yer tutucu. Yayından önce gerçek verilerle doğrula.
 */
export default function Showcase() {
  return (
    <section id="faydalar" className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto flex max-w-[1250px] flex-col gap-24 lg:gap-28">
        {/* 1: yazı solda, görsel sağda */}
        <Row
          title={<>Dolabını tanır,<br />tahmin yürütmez</>}
          text="Çoğu uygulama sana genel trendleri gösterir. Zecosia ise senin dolabındaki parçalardan, senin gününe göre kombin kurar. Alışveriş listesi yok, ezber öneri yok."
          extra={
            <ul className="space-y-4">
              {["Her parça fotoğraftan tanınır", "Renk ve kumaş otomatik etiketlenir", "Hava durumu ve takvimle uyumlu", "Zamanla tarzını öğrenir"].map((t) => (
                <li key={t} className="flex items-center gap-3.5 text-[18px] font-medium tracking-[-0.02em] text-[#0a0a0a]">
                  <CheckIcon />
                  {t}
                </li>
              ))}
            </ul>
          }
          media={
            <PhotoCard src="/showcase/flatlay.webp" alt="Mavi gömlek, kahve chino ve taba loafer'dan oluşan kombin">
              <Glass title="Bu hafta en çok giydiklerin" className="left-[12%] right-[12%] top-[20%]">
                <div className="flex h-[230px] items-end justify-between gap-4 px-5 pb-5 pt-4">
                  <Bar label="Mavi gömlek" value="5 kez" h="100%" strong />
                  <Bar label="Kahve chino" value="3 kez" h="42%" />
                  <Bar label="Loafer" value="2 kez" h="22%" />
                </div>
              </Glass>
            </PhotoCard>
          }
        />

        {/* 2: görsel solda, yazı sağda */}
        <Row
          reverse
          title={<>Tek uygulama,<br />bütün dolabın</>}
          text="Notlara, ekran görüntülerine, kaydedilmiş gönderilere dağılmış ilhamı topla. Dolabın, planların ve kombinlerin tek bir yerde, her sabah hazır."
          extra={
            <div className="grid grid-cols-2 gap-8">
              <Stat value="%49" text="Daha az “ne giysem” anı, ilk iki haftada." />
              <Stat value="%25" text="Daha az yeni alışveriş, elindekini kullanınca." />
            </div>
          }
          media={
            <div className="relative grid size-full place-items-center overflow-hidden rounded-[22px] bg-[radial-gradient(70%_60%_at_50%_45%,#e3f2fd_0%,#b5daf4_60%,#9ccbee_100%)]">
              <div className="float-y relative w-[56%]">
                <Image src="/showcase/loafers.webp" alt="Taba loafer" width={560} height={720} className="h-auto w-full drop-shadow-[0_30px_30px_rgba(30,64,120,0.35)]" />
              </div>
              <span className="absolute bottom-[12%] left-1/2 h-4 w-[40%] -translate-x-1/2 rounded-[50%] bg-[#1e3a5f]/25 blur-md" />
              <div className="absolute left-1/2 top-[52%] w-[46%] -translate-x-1/2 rounded-[14px] border border-white/25 bg-[#3a4656]/55 px-4 py-3.5 text-center text-white shadow-lg backdrop-blur-md">
                <Stars />
                <p className="mt-2 text-[15px] font-medium leading-[1.3] tracking-[-0.02em]">Dolabımın yarısını yeniden keşfettim</p>
              </div>
            </div>
          }
        />

        {/* 3: yazı solda, görsel sağda */}
        <Row
          title={<>Bilerek dışarıda<br />bıraktıklarımız</>}
          text="Sponsorlu ürün yok, sonsuz akış yok, “bunu da al” bildirimi yok. Sadece senin dolabın ve sana yakışan kombinler."
          extra={
            <div className="grid grid-cols-2 gap-8">
              <IconFeature icon={<LeafIcon />} title="Önce elindekiler" text="Yeni almak yerine dolabındaki parçaları öne çıkarır." />
              <IconFeature icon={<BadgeIcon />} title="Reklamsız" text="Öneriler satış için değil, senin için seçilir." />
            </div>
          }
          media={
            <PhotoCard src="/showcase/mirror.webp" alt="Aynada fotoğraf çeken, keten gömlek ve kahve pantolon giyen kişi" zoom={1.32}>
              <Glass title="Parça profili" className="left-[13%] right-[13%] top-[23%]">
                <div className="px-5 pb-2 pt-4">
                  <div className="flex gap-1.5">
                    <span className="h-[46px] flex-[4] rounded-[8px] bg-gradient-to-r from-white/80 to-white" />
                    <span className="h-[46px] flex-1 rounded-[8px] bg-white/25" />
                    <span className="h-[46px] flex-1 rounded-[8px] bg-white/15" />
                  </div>
                  <dl className="mt-3">
                    {[
                      ["Keten gömlek", "12 kombin"],
                      ["Lacivert triko", "9 kombin"],
                      ["Kahve chino", "8 kombin"],
                      ["Taba loafer", "6 kombin"],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between border-b border-white/15 py-2.5 text-[15px] last:border-0">
                        <dt className="text-white/85">{k}</dt>
                        <dd className="text-[13px] font-medium text-white">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Glass>
            </PhotoCard>
          }
        />
      </div>
    </section>
  );
}

/* ---------- yerleşim ---------- */

function Row({ title, text, extra, media, reverse = false }: {
  title: ReactNode; text: string; extra: ReactNode; media: ReactNode; reverse?: boolean;
}) {
  return (
    <div className="grid items-stretch gap-12 lg:grid-cols-2 lg:gap-[72px]">
      <div className={`flex flex-col justify-between gap-12 py-2 lg:py-6 ${reverse ? "lg:order-2" : ""}`}>
        <div>
          <h2 className="text-[36px] font-medium leading-[1.12] tracking-[-0.04em] text-[#0a0a0a] sm:text-[46px]">{title}</h2>
          <p className="mt-5 max-w-[540px] text-[17px] leading-[1.75] text-[#55555a]">{text}</p>
        </div>
        {extra}
      </div>
      <div className={`aspect-square w-full ${reverse ? "lg:order-1" : ""}`}>{media}</div>
    </div>
  );
}

function PhotoCard({ src, alt, zoom = 1, children }: { src: string; alt: string; zoom?: number; children: ReactNode }) {
  return (
    <div className="relative size-full overflow-hidden rounded-[22px] bg-zinc-200">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={{ transform: `scale(${zoom})` }} />
      {children}
    </div>
  );
}

/** Buzlu cam bilgi kartı */
function Glass({ title, className = "", children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={`absolute overflow-hidden rounded-[18px] border border-white/20 bg-[#2a2f38]/45 text-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.45)] backdrop-blur-xl ${className}`}>
      <p className="border-b border-white/15 px-5 py-4 text-[18px] font-medium tracking-[-0.02em]">{title}</p>
      {children}
    </div>
  );
}

function Bar({ label, value, h, strong = false }: { label: string; value: string; h: string; strong?: boolean }) {
  return (
    <div className="flex h-full flex-1 flex-col items-center justify-end">
      <span className={`mb-2 text-center text-[14px] font-semibold leading-tight ${strong ? "text-white" : "text-white/75"}`}>
        {value}
        <br />
        {label}
      </span>
      <span
        className={`block w-full rounded-[8px] ${strong ? "bg-gradient-to-b from-white to-white/80" : "bg-white/35"}`}
        style={{ height: `calc(${h} - 48px)`, minHeight: 22 }}
      />
    </div>
  );
}

function Stat({ value, text }: { value: string; text: string }) {
  return (
    <div>
      <p className="text-[38px] font-medium tracking-[-0.04em] text-[#0a0a0a]">{value}</p>
      <p className="mt-2 text-[16px] leading-[1.65] text-[#55555a]">{text}</p>
    </div>
  );
}

function IconFeature({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div>
      <span className="block text-[#0a0a0a]">{icon}</span>
      <p className="mt-4 text-[19px] font-medium tracking-[-0.02em] text-[#0a0a0a]">{title}</p>
      <p className="mt-2 text-[16px] leading-[1.65] text-[#55555a]">{text}</p>
    </div>
  );
}

/* ---------- ikonlar ---------- */

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className="shrink-0">
      <circle cx="12" cy="12" r="10" />
      <path d="m7.5 12.3 3 3 6-6.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 4C9 4 4 9.5 4 16c0 1.4.3 2.7.8 4 7-.3 15.2-4.6 15.2-16Z" />
      <path d="M4 20c3-5 7-8.5 12-11" />
    </svg>
  );
}

function BadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="4" y="3" width="13" height="17" rx="2.5" />
      <path d="M8 8h5M8 11.5h3" />
      <circle cx="17" cy="16" r="3" />
      <path d="m15.7 18.6-.7 2.9 2-1 2 1-.7-2.9" />
    </svg>
  );
}

function Stars() {
  return (
    <span className="flex justify-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" width="18" height="18" fill="#fbbf24" aria-hidden>
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}
