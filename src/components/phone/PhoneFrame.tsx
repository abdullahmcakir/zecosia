/**
 * Telefon çerçevesi (tamamen CSS) + durum çubuğu. Ekran içeriği `children` olarak gelir;
 * ekranın içinde yazı boyutları ekran genişliğine oranlı verilebilsin diye container (cqw) tanımlı.
 * Yükseklik dışarıdan verilir (h-*), genişlik oranla hesaplanır.
 */
export default function PhoneFrame({
  children,
  className = "",
  screen = "bg-[#f6f5f2]",
  titanium,
  darkStatus = false,
  time = "07:30",
}: {
  children: React.ReactNode;
  className?: string;
  /** Ekran arka planı sınıfı */
  screen?: string;
  /** Kenar rengi (titanyum); verilmezse koyu gri */
  titanium?: string;
  /** Koyu ekranlarda durum çubuğu yazıları beyaz olsun */
  darkStatus?: boolean;
  time?: string;
}) {
  const edge = titanium ?? "#3a3a3c";
  return (
    <div
      className={`relative aspect-[9/19.5] rounded-[14%/6.5%] bg-[#111] ${className}`}
      style={{ boxShadow: `0 40px 80px -30px rgba(0,0,0,0.5), inset 0 0 0 2px ${edge}` }}
      aria-hidden="true"
    >
      {/* Yan tuşlar */}
      <span className="absolute -left-[1.2%] top-[22%] h-[6%] w-[1.2%] rounded-l" style={{ background: edge }} />
      <span className="absolute -left-[1.2%] top-[30%] h-[9%] w-[1.2%] rounded-l" style={{ background: edge }} />
      <span className="absolute -right-[1.2%] top-[27%] h-[12%] w-[1.2%] rounded-r" style={{ background: edge }} />

      <div
        className={`absolute inset-x-[3.6%] inset-y-[1.7%] flex flex-col overflow-hidden rounded-[12%/5.6%] [container-type:inline-size] ${
          darkStatus ? "text-white" : "text-black"
        } ${screen}`}
      >
        {/* Durum çubuğu + dinamik ada */}
        <div
          className={`relative z-30 flex h-[6.5%] shrink-0 items-center justify-between px-[8%] pt-[2%] text-[4.4cqw] font-semibold ${
            darkStatus ? "text-white" : "text-black"
          }`}
        >
          <span>{time}</span>
          <span className="absolute left-1/2 top-[22%] h-[52%] w-[31%] -translate-x-1/2 rounded-full bg-black" />
          <span className="flex items-center gap-[1.5cqw]">
            <SignalIcon />
            <BatteryIcon />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

function SignalIcon() {
  return (
    <svg viewBox="0 0 18 12" className="h-[3cqw] w-auto" fill="currentColor">
      <rect x="0" y="8" width="3" height="4" rx="1" />
      <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
      <rect x="10" y="3" width="3" height="9" rx="1" />
      <rect x="15" y="0" width="3" height="12" rx="1" />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <svg viewBox="0 0 27 13" className="h-[3.2cqw] w-auto">
      <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity="0.4" />
      <rect x="2" y="2" width="17" height="9" rx="2" fill="currentColor" />
      <rect x="24.5" y="4" width="2" height="5" rx="1" fill="currentColor" opacity="0.4" />
    </svg>
  );
}
