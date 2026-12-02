import Link from "next/link";
import { locales, type Locale } from "@/i18n/config";

export default function LanguageSwitcher({ current }: { current: Locale }) {
  return (
    <ul className="flex gap-[3.72vw] md:gap-[2vw] lg:gap-[0.933vw]">
      {locales.map((l) => {
        const active = l === current;
        return (
          <li key={l}>
            <Link
              href={`/${l}`}
              aria-current={active ? "page" : undefined}
              className={[
                "relative text-[13px] uppercase leading-[1.2] lg:text-[clamp(10.5px,0.933vw,14px)]",
                // Alt çizgi: hover'da soldan sağa açılır, aktif dilde sabit ve kırmızı
                "after:absolute after:left-0 after:-bottom-[0.8vw] md:after:-bottom-[0.333vw] lg:after:-bottom-[0.2vw]",
                "after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-muted",
                "after:transition-[transform,background-color] after:duration-[600ms] after:ease-[var(--ease-expo)]",
                "hover:after:origin-left hover:after:scale-x-100",
                active
                  ? "pointer-events-none text-accent after:scale-x-100 after:bg-accent"
                  : "text-muted",
              ].join(" ")}
            >
              {l}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
