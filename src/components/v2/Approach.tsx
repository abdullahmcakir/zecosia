import Image from "next/image";

/**
 * Services'ın altındaki iki satırlık bölüm: görsel ↔ metin, sonra metin ↔ görsel.
 * Zemin Services'ın kum renginden aşağıya doğru soğuk griye kayar.
 */
export default function Approach() {
  return (
    <section className="bg-[linear-gradient(180deg,#eeebe5_0%,#e6e6e2_45%,#c9d0d3_100%)] px-6 pb-28 pt-8 lg:px-12">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-24 md:gap-28">
        {/* Satır 1: görsel solda */}
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          <div className="relative aspect-[635/765] overflow-hidden rounded-[18px] bg-[#3a332c]">
            {/* Polaroid çerçevesi kırpılsın diye büyütüldü */}
            <Image
              src="/showcase/mirror.webp"
              alt="Aynada fotoğraf çeken, krem gömlek ve lacivert kazaklı kadın"
              fill
              sizes="(min-width: 768px) 520px, 90vw"
              className="scale-[1.32] object-cover object-[50%_45%]"
            />
          </div>

          <div className="max-w-[440px]">
            <h2 className="font-serif text-[34px] leading-[1.08] tracking-[-0.03em] text-[#1c1c1a] sm:text-[40px]">
              Her şey <em className="italic">senin</em> dolabına göre tasarlandı
            </h2>
            <p className="mt-5 text-[15px] leading-[1.65] text-[#6b6862]">
              Hazır trend listeleri ya da başkalarının stili yerine Zecosia, gerçekten sahip olduğun parçalarla çalışır.
              Yoğun sabahlarda, mevsim değişiminde ve dolabın büyüdükçe.
            </p>
            <ArrowButton href="#adimlar" label="Hemen başla" />

            {/* TODO: gerçek kullanıcı yorumu ile değiştir */}
            <figure className="mt-12 rounded-[16px] bg-[#deddd8] p-6">
              <blockquote className="text-[15px] font-medium leading-[1.55] text-[#1c1c1a]">
                &ldquo;Dolabımda olduğunu unuttuğum parçaları yeniden giymeye başladım. En büyük fark hız değil,
                kapıdan çıkarken hissettiğim güven oldu.&rdquo;
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-[10px] bg-[#1c1c1a] font-serif text-[15px] text-white">
                  EK
                </span>
                <span className="leading-tight">
                  <span className="block text-[14px] font-medium text-[#1c1c1a]">Elif K.</span>
                  <span className="mt-1 block text-[13px] text-[#6b6862]">Erken erişim kullanıcısı</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Satır 2: metin solda, görsel sağda */}
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          <div className="order-2 max-w-[440px] md:order-1">
            <h2 className="font-serif text-[34px] leading-[1.08] tracking-[-0.03em] text-[#1c1c1a] sm:text-[40px]">
              Kimse kıyafetsizlikten değil, <em className="italic">kararsızlıktan</em> geç kalır
            </h2>
            <p className="mt-5 text-[15px] leading-[1.65] text-[#6b6862]">
              Dolap doludur ama sabah aynanın karşısında hiçbir şey birbirine uymaz. Zecosia parçalarını tanır, gününe bakar
              ve kararı senin yerine saniyeler içinde verir. Ekstra uygulama, tablo ya da not tutmadan.
            </p>
            <ArrowButton href="#adimlar" label="Nasıl çalışır" />

            <ul className="mt-12 space-y-3 rounded-[16px] bg-[#1d2321] p-6 text-[15px] font-medium text-white">
              {["Dolabındaki her parça tek ekranda", "Havaya ve takvime göre öneriler", "Tekrara düşmeyen kombinler"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="size-2.5 shrink-0 rounded-[2px] bg-[#d9f53b]" />
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="relative order-1 aspect-[635/765] overflow-hidden rounded-[18px] bg-[radial-gradient(70%_60%_at_40%_35%,#cfc3ea_0%,#b6a6d9_60%,#a495cc_100%)] md:order-2">
            <Image
              src="/v2/statue.webp"
              alt=""
              width={760}
              height={1170}
              sizes="(min-width: 768px) 460px, 80vw"
              className="absolute bottom-0 left-1/2 h-auto w-[72%] -translate-x-1/2 translate-y-[3%] drop-shadow-[0_30px_40px_rgba(40,20,70,0.35)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="group mt-8 inline-flex items-center gap-4 rounded-[14px] bg-[#f6f5f1] py-1.5 pl-5 pr-1.5 text-[15px] font-medium text-[#1c1c1a] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-white"
    >
      {label}
      <span className="grid size-9 place-items-center rounded-[10px] bg-[#d9f53b] transition-transform duration-300 group-hover:translate-x-0.5">
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </span>
    </a>
  );
}
