/** Referanstaki küçük "Read help doc ↗" butonu. */
export default function Pill({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <a
      href="#"
      className={`group/pill inline-flex items-center gap-[6px] rounded-[3px] px-[6px] py-[4px] font-[family-name:var(--font-ed-display)] text-[11px] font-medium leading-none transition-colors duration-300 ${
        dark
          ? "bg-ed-ink text-ed-cream hover:bg-black"
          : "bg-ed-cream text-ed-ink shadow-[0_0_0_1px_rgba(41,41,25,0.06)] hover:bg-white"
      }`}
    >
      {children}
      <svg
        width="8"
        height="8"
        viewBox="0 0 8 8"
        aria-hidden="true"
        className="transition-transform duration-300 group-hover/pill:-translate-y-[1px] group-hover/pill:translate-x-[1px]"
      >
        <path d="M2 6 L6 2 M2.5 2 H6 V5.5" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    </a>
  );
}
