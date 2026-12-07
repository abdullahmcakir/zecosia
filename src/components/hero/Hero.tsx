import StoreButtons from "@/components/StoreButtons";
import Phone from "./Phone";
import { AnalysisScreen, DailyScreen } from "./Screens";

// TODO: gerçek kullanıcı fotoğrafları ve gerçek rakamlar gelince güncelle (şimdilik yer tutucu)
const AVATARS = [
  { initials: "AY", bg: "from-amber-200 to-orange-400" },
  { initials: "EK", bg: "from-rose-200 to-pink-400" },
  { initials: "MD", bg: "from-zinc-300 to-zinc-500" },
  { initials: "SB", bg: "from-violet-200 to-fuchsia-400" },
  { initials: "CT", bg: "from-sky-200 to-blue-400" },
];
const RATING = "4.8";
const DOWNLOADS = "500B+ indirme";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-[150px] sm:pt-[180px]">
      <div className="mx-auto flex max-w-[760px] flex-col items-center px-6 text-center">
        {/* Sosyal kanıt */}
        <div className="fade-up flex items-center gap-3" style={{ animationDelay: "0ms" }}>
          <div className="flex -space-x-2.5">
            {AVATARS.map((a) => (
              <span
                key={a.initials}
                className={`grid size-[34px] place-items-center rounded-full border-2 border-white bg-gradient-to-br ${a.bg} text-[10px] font-semibold text-white shadow-sm`}
              >
                {a.initials}
              </span>
            ))}
          </div>
          <div className="text-left leading-tight">
            <div className="flex items-center gap-[3px]">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 20 20" width="15" height="15" fill="#fbbf24" aria-hidden>
                  <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8L10 1.5z" />
                </svg>
              ))}
              <span className="ml-1 text-[13px] font-medium text-[#111]">{RATING}</span>
            </div>
            <p className="mt-0.5 text-[13px] text-[#555]">{DOWNLOADS}</p>
          </div>
        </div>

        {/* Başlık: ilk satır gri, ikinci satır siyah */}
        <h1 className="fade-up mt-8 text-[36px] font-semibold leading-[1.08] tracking-[-0.045em] sm:text-[50px] lg:text-[58px]" style={{ animationDelay: "80ms" }}>
          <span className="block text-[#77777a]">Gardırobunu tanıyan</span>
          <span className="block text-[#0a0a0a]">kişisel stilistin.</span>
        </h1>

        <p className="fade-up mt-5 max-w-[420px] text-[16px] leading-[1.6] tracking-[-0.01em] text-[#6b6b70] sm:text-[17px]" style={{ animationDelay: "160ms" }}>
          Kıyafetlerini bir kez ekle. Zecosia her sabah gününe uygun kombini hazırlasın.
        </p>

        <StoreButtons className="fade-up mt-8" />
      </div>

      {/* Telefonlar: alttan kırpılır, arkadaki sola yatık, öndeki hafif sağa */}
      <div className="relative mx-auto mt-20 h-[440px] max-w-[1100px] sm:h-[480px]">
        <div className="phones-in absolute left-1/2 top-0 flex -translate-x-1/2 scale-[0.72] items-start sm:scale-100" style={{ transformOrigin: "top center" }}>
          <Phone
            className="relative z-0 -mr-[70px] mt-[30px]"
            style={{ transform: "perspective(1800px) rotateX(16deg) rotateY(22deg) rotateZ(-15deg)", transformOrigin: "center top" }}
          >
            <AnalysisScreen />
          </Phone>
          <Phone
            className="relative z-10"
            style={{ transform: "perspective(1800px) rotateX(12deg) rotateY(-6deg) rotateZ(4deg)", transformOrigin: "center top" }}
          >
            <DailyScreen />
          </Phone>
        </div>
        {/* alt kenarda yumuşak geçiş */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-white to-transparent" />
      </div>
    </section>
  );
}
