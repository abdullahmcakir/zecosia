import Image from "next/image";

/**
 * Hero'nun altındaki üç sütun: başlık → renkli görsel kartı → açıklama → link.
 * Kartlar dekupe nesne + doygun renkli, ışıklı zeminle kuruldu. Gerçek fotoğraf gelince `bg` yerine fotoğraf konabilir.
 */
const ITEMS = [
  {
    title: "Günlük kombin",
    text: "Havaya, takvimine ve ruh haline göre her sabah hazır, düşünmen gerekmeyen kombinler.",
    href: "#adimlar",
    img: "/v2/left-outfit.webp",
    imgClass: "absolute left-0 top-0 w-[78%]",
    bg: "radial-gradient(60% 55% at 55% 45%, #e8714f 0%, transparent 70%), repeating-linear-gradient(90deg, rgba(0,0,0,0.16) 0 26px, rgba(255,255,255,0.05) 26px 58px), linear-gradient(180deg, #a8341f 0%, #7d2112 100%)",
  },
  {
    title: "Renk ve kumaş uyumu",
    text: "Hangi renk hangisiyle gider, hangi kumaş hangi mevsime uyar. Zecosia senin yerine eşleştirir.",
    href: "#adimlar",
    img: "/v2/swatches.webp",
    imgClass: "relative w-[84%] rotate-3",
    bg: "radial-gradient(55% 50% at 70% 25%, #fff4dc 0%, transparent 70%), repeating-linear-gradient(90deg, rgba(255,255,255,0.18) 0 34px, rgba(0,0,0,0.03) 34px 70px), linear-gradient(180deg, #ecd9b8 0%, #d9b98a 100%)",
  },
  {
    title: "Dijital gardırop",
    text: "Dolabındaki her parça fotoğrafından tanınır, etiketlenir ve tek bir yerde düzenlenir.",
    href: "#adimlar",
    img: "/v2/hanger.webp",
    imgClass: "relative w-[78%] -rotate-[8deg] -translate-y-[6%]",
    bg: "radial-gradient(50% 45% at 30% 30%, #2c6f8f 0%, transparent 70%), linear-gradient(180deg, #0f4560 0%, #0a3247 62%, #e6928a 62%, #d77e76 100%)",
  },
];

export default function Services() {
  return (
    <section id="ozellikler" className="bg-[#eeebe5] px-6 py-24 lg:px-12">
      <div className="mx-auto max-w-[1160px]">
        <h2 className="font-serif text-[34px] leading-[1.08] tracking-[-0.03em] text-[#1c1c1a] sm:text-[44px]">
          Sabahlarına <em className="italic">saygı</em> duyan
          <br />
          bir gardırop
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-6">
          {ITEMS.map((it) => (
            <article key={it.title}>
              <h3 className="text-[18px] font-medium tracking-[-0.015em] text-[#1c1c1a] sm:text-[19px]">{it.title}</h3>
              <div
                className="group relative mt-5 grid aspect-[4/4.4] place-items-center overflow-hidden rounded-[14px]"
                style={{ background: it.bg }}
              >
                <div className={`origin-top-left transition-transform duration-700 ease-out group-hover:scale-[1.04] ${it.imgClass}`}>
                  <Image
                    src={it.img}
                    alt=""
                    width={900}
                    height={900}
                    sizes="(min-width: 1200px) 370px, (min-width: 768px) 30vw, 90vw"
                    className="h-auto w-full drop-shadow-[0_30px_35px_rgba(0,0,0,0.35)]"
                  />
                </div>
              </div>
              <p className="mt-6 max-w-[340px] text-[15px] leading-[1.6] text-[#6b6862]">{it.text}</p>
              <a
                href={it.href}
                className="mt-5 inline-block border-b border-[#1c1c1a] pb-0.5 text-[15px] font-medium text-[#1c1c1a] transition-opacity hover:opacity-60"
              >
                Detayları gör
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
