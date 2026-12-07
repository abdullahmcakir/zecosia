/**
 * Dikey (9:16), beyaz fonlu kıyafet videosu. Video ortada tam yükseklikte durur;
 * mix-blend-multiply ile beyaz fon krem zemine karışır, böylece kenarlarda kutu görünmez.
 * Başlık kişinin iki yanına bölünür ki yazı videonun üstüne binmesin. Görselli koyu varyant: Hero.tsx (/v2).
 */
const HERO_VIDEO = "/v2/hero.mp4";
const HERO_POSTER = "/v2/hero-poster.webp";

export default function HeroVideo() {
  return (
    <section id="genel" className="relative h-svh min-h-[640px] overflow-hidden bg-[#f3efe8] text-[#1c1c1a]">
      <video
        src={HERO_VIDEO}
        poster={HERO_POSTER}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        className="absolute inset-0 size-full object-cover object-top mix-blend-multiply lg:inset-auto lg:bottom-0 lg:left-1/2 lg:h-[92%] lg:w-auto lg:-translate-x-1/2 lg:object-contain"
      />

      {/* Mobil: başlık alta, okunsun diye krem geçiş */}
      <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#f3efe8] via-[#f3efe8]/85 to-transparent lg:hidden" />

      <h1 className="fade-up pointer-events-none absolute inset-0 font-serif tracking-[-0.035em]">
        {/* Masaüstü: iki yana bölünmüş başlık */}
        <span className="absolute left-[5vw] top-[30%] hidden text-[clamp(64px,6.2vw,108px)] leading-[0.95] lg:block">
          Giyinmenin
          <br />
          geleceği
        </span>
        <span className="absolute right-[5vw] top-[52%] hidden text-right text-[clamp(64px,6.2vw,108px)] leading-[0.95] lg:block">
          tamamen
          <br />
          <em className="italic">kişisel</em>
        </span>

        {/* Mobil / tablet: altta ortalı */}
        <span className="absolute inset-x-6 bottom-14 block text-center text-[46px] leading-[0.98] sm:text-[64px] lg:hidden">
          Giyinmenin geleceği
          <br />
          tamamen <em className="italic">kişisel</em>
        </span>
      </h1>

      {/* Alt köşe etiketleri */}
      <span className="absolute bottom-8 left-[5vw] hidden text-[13px] font-semibold uppercase tracking-[0.14em] text-[#1c1c1a]/60 lg:block">
        Gardırop
      </span>
      <span className="absolute bottom-8 right-[5vw] hidden text-[13px] font-semibold uppercase tracking-[0.14em] text-[#1c1c1a]/60 lg:block">
        Stil
      </span>
    </section>
  );
}
