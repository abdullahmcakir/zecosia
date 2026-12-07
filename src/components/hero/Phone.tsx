import type { ReactNode } from "react";

/** Saf CSS iPhone çerçevesi: metalik kenar, siyah bezel, Dynamic Island. */
export default function Phone({
  children,
  className = "",
  style,
  island = true,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  island?: boolean;
}) {
  return (
    <div
      className={`relative w-[330px] rounded-[58px] bg-gradient-to-b from-[#e9e9ec] via-[#c9c9ce] to-[#a9a9b0] p-[3px] shadow-[0_40px_80px_-20px_rgba(15,23,42,0.35),0_20px_40px_-25px_rgba(15,23,42,0.4)] ${className}`}
      style={style}
    >
      <div className="rounded-[55px] bg-[#0b0b0c] p-[11px]">
        <div className="relative h-[690px] overflow-hidden rounded-[45px] bg-white">
          {island && (
            <div className="absolute left-1/2 top-[11px] z-20 h-[32px] w-[108px] -translate-x-1/2 rounded-full bg-black">
              <span className="absolute right-[12px] top-1/2 size-[11px] -translate-y-1/2 rounded-full bg-[#1a1d2b] ring-2 ring-[#0d0f18]" />
            </div>
          )}
          {children}
        </div>
      </div>
      {/* yan tuşlar */}
      <span className="absolute -left-[3px] top-[130px] h-[30px] w-[4px] rounded-l bg-[#b8b8be]" />
      <span className="absolute -left-[3px] top-[180px] h-[56px] w-[4px] rounded-l bg-[#b8b8be]" />
      <span className="absolute -left-[3px] top-[250px] h-[56px] w-[4px] rounded-l bg-[#b8b8be]" />
      <span className="absolute -right-[3px] top-[200px] h-[86px] w-[4px] rounded-r bg-[#b8b8be]" />
    </div>
  );
}

export function StatusBar({ dark = false }: { dark?: boolean }) {
  const c = dark ? "text-white" : "text-black";
  return (
    <div className={`relative z-10 flex items-center justify-between px-8 pt-[17px] text-[15px] font-semibold ${c}`}>
      <span>09:45</span>
      <span className="flex items-center gap-1.5">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor" aria-hidden>
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor" aria-hidden>
          <path d="M7.5 2.2c2.1 0 4 .8 5.4 2.2l1.1-1.1A9.2 9.2 0 0 0 7.5.6 9.2 9.2 0 0 0 1 3.3l1.1 1.1a7.6 7.6 0 0 1 5.4-2.2Zm0 3.1c1.2 0 2.4.5 3.2 1.3l1.1-1.1a6.1 6.1 0 0 0-8.6 0l1.1 1.1c.8-.8 2-1.3 3.2-1.3Zm0 3.1c-.4 0-.8.2-1.1.5L7.5 10l1.1-1.1c-.3-.3-.7-.5-1.1-.5Z" />
        </svg>
        <span className="relative h-[11px] w-[22px] rounded-[3px] bg-current">
          <span className="absolute -right-[3px] top-1/2 h-[4px] w-[2px] -translate-y-1/2 rounded-r bg-current opacity-50" />
        </span>
      </span>
    </div>
  );
}

/** Turkuaz bar grafiği (kullanım / haftalık giyim). */
export function Bars({ values, className = "" }: { values: number[]; className?: string }) {
  return (
    <div className={`flex items-end gap-[6px] ${className}`}>
      {values.map((v, i) => (
        <span
          key={i}
          className="w-[17px] rounded-full bg-gradient-to-b from-[#3ee0cf] to-[#11b3a4]"
          style={{ height: `${v}%` }}
        />
      ))}
    </div>
  );
}

export function Dot({ color }: { color: string }) {
  return (
    <span className="grid size-[15px] shrink-0 place-items-center rounded-full" style={{ background: color }}>
      <span className="ml-[1px] block size-0 border-y-[3.5px] border-l-[5px] border-y-transparent border-l-white" />
    </span>
  );
}
