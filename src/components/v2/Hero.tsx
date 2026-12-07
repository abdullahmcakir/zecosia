import Image from "next/image";

/** Koyu, sinematik hero: sıcak tonlu fotoğraf + yavaş yakınlaşma. Video varyantı: HeroVideo.tsx (/v2/video). */
const HERO_IMAGE = "/v2/hero-mood.webp";

export default function Hero() {
  return (
    <section id="genel" className="relative h-svh min-h-[640px] overflow-hidden bg-[#2a211b] text-white">
      <Image
        src={HERO_IMAGE}
        alt="Keten gömlek ve lacivert triko giymiş, aynada fotoğraf çeken bir kişi"
        fill
        priority
        sizes="100vw"
        className="hero-drift object-cover object-[50%_30%]"
      />

      {/* Okunabilirlik: sıcak ton + kenar karartması */}
      <div className="absolute inset-0 bg-[#3b2a1f]/35" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_50%,transparent_0%,rgba(20,14,10,0.45)_100%)]" />

      {/* Yan etiketler */}
      <span className="absolute left-6 top-1/2 hidden -translate-y-1/2 text-[15px] font-bold uppercase tracking-[0.12em] sm:block lg:left-10">
        Gardırop
      </span>
      <span className="absolute right-6 top-1/2 hidden -translate-y-1/2 text-[15px] font-bold uppercase tracking-[0.12em] sm:block lg:right-14">
        Stil
      </span>

      {/* Başlık */}
      <div className="relative flex h-full items-center justify-center px-6">
        <h1 className="fade-up text-center font-serif text-[48px] leading-[0.98] tracking-[-0.035em] [text-shadow:0_2px_30px_rgba(0,0,0,0.25)] sm:text-[72px] lg:text-[96px]">
          Giyinmenin geleceği
          <br />
          tamamen kişisel
        </h1>
      </div>
    </section>
  );
}
