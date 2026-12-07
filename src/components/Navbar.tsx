const LINKS = [
  { href: "#faydalar", label: "Faydalar" },
  { href: "#ozellikler", label: "Özellikler" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#fiyatlar", label: "Fiyatlar" },
  { href: "#sss", label: "SSS" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:top-6">
      <nav className="mx-auto flex h-[60px] max-w-[1000px] items-center justify-between rounded-[18px] bg-[#3b3b3d]/95 pl-3 pr-2.5 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.35)] ring-1 ring-white/5 backdrop-blur-md sm:h-[68px] sm:pl-3.5">
        <a href="#" className="flex items-center gap-2.5">
          <Logo />
          <span className="text-[22px] font-semibold tracking-[-0.03em] text-white sm:text-[25px]">Zecosia</span>
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-[17px] font-medium tracking-[-0.02em] text-white/90 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#indir" className="btn-blue rounded-[13px] px-4 py-2.5 text-[16px] font-semibold tracking-[-0.02em] text-white sm:px-5 sm:text-[18px]">
          Uygulamayı indir
        </a>
      </nav>
    </header>
  );
}

/** Geçici logo: mavi gradyan kare içinde beyaz "Z" kıvrımı. Gerçek logo gelince değiştir. */
export function Logo({ size = 42 }: { size?: number }) {
  return (
    <span
      className="grid place-items-center rounded-[11px] bg-gradient-to-b from-[#3cc2ff] to-[#1683f0] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_2px_6px_rgba(22,131,240,0.4)]"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 24 24" width={size * 0.58} height={size * 0.58} fill="none" aria-hidden>
        <path d="M6 6.5h11L7 17.5h11" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
