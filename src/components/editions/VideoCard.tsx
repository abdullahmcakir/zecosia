import Painting from "./Painting";

/** Referanstaki küçük video kartı (oynat düğmeli). Gerçek video gelene kadar görsel kare gösterir. */
export default function VideoCard({
  tone,
  label,
  src,
  position = "50% 50%",
  className = "",
}: {
  tone: number;
  label: string;
  /** Kapak karesi (örn. tablonun bir detayı) */
  src?: string;
  position?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`group/video relative block aspect-video overflow-hidden ${className}`}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          className="absolute inset-0 h-full w-full scale-[2.2] object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover/video:scale-[2.28]"
          style={{ objectPosition: position, transformOrigin: position }}
        />
      ) : (
        <Painting
          tone={tone}
          className="absolute inset-0 transition-transform duration-700 ease-[var(--ease-expo)] group-hover/video:scale-[1.03]"
        />
      )}
      <span className="absolute left-1/2 top-1/2 flex h-[38px] w-[38px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[4px] bg-white/25 backdrop-blur-md transition-colors duration-300 group-hover/video:bg-white/40">
        <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true">
          <path d="M1 1 L11 7 L1 13 Z" fill="white" />
        </svg>
      </span>
    </button>
  );
}
