// TODO: mağaza sayfaları yayına girince gerçek linklerle değiştir
export const APP_STORE_URL = "#";
export const PLAY_STORE_URL = "#";

export default function StoreButtons({ className = "" }: { className?: string }) {
  return (
    <div id="indir" className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      <a
        href={APP_STORE_URL}
        className="btn-blue flex h-[52px] items-center gap-2.5 rounded-[12px] pl-4 pr-5 text-white transition-transform hover:-translate-y-0.5"
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden>
          <path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.7-1-2.7-4.1zM13.9 4.9c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z" />
        </svg>
        <span className="flex flex-col items-start leading-none">
          <span className="text-[10px] font-semibold">App Store&apos;dan</span>
          <span className="mt-0.5 text-[17px] font-semibold tracking-[-0.03em]">İndir</span>
        </span>
      </a>

      <a
        href={PLAY_STORE_URL}
        className="flex h-[52px] items-center gap-3 rounded-[12px] border border-black/10 bg-white pl-4 pr-5 text-[#111] shadow-[0_6px_20px_-8px_rgba(0,0,0,0.18),inset_0_-2px_0_rgba(0,0,0,0.04)] transition-transform hover:-translate-y-0.5"
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
          <path d="M3.6 1.8 13.8 12l3.1-3.1L5 2c-.5-.3-1-.3-1.4-.2Z" fill="#00f076" />
          <path d="M3.6 22.2 13.8 12l3.1 3.1L5 22c-.5.3-1 .3-1.4.2Z" fill="#f63448" />
          <path d="m16.9 8.9 3.5 2c.8.5.8 1.7 0 2.2l-3.5 2-3.1-3.1Z" fill="#ffd400" />
          <path d="M3.6 1.8c-.4.2-.6.6-.6 1.1v18.2c0 .5.2.9.6 1.1L13.8 12Z" fill="#00c3ff" />
        </svg>
        <span className="flex flex-col items-start leading-none">
          <span className="text-[10px] font-semibold">Google Play&apos;den</span>
          <span className="mt-0.5 text-[17px] font-medium tracking-[-0.03em]">İndir</span>
        </span>
      </a>
    </div>
  );
}
