/**
 * Geçici manken silueti (placeholder).
 * Gerçek turntable videoları gelince kullanılmayacak — bkz. Turntable.tsx
 */

export type Outfit = {
  /** pants: üst + pantolon, dress: elbise, coat: uzun palto + pantolon */
  kind: "pants" | "dress" | "coat";
  top: string;
  bottom: string;
  shoes?: string;
  skin?: string;
  hair?: string;
};

export default function Figure({ outfit }: { outfit: Outfit }) {
  const {
    kind,
    top,
    bottom,
    shoes = "#1d1d1d",
    skin = "#d9b59c",
    hair = "#3a2a22",
  } = outfit;

  return (
    <svg viewBox="0 0 40 120" className="h-full w-full" aria-hidden="true">
      {/* Saç + baş */}
      <ellipse cx="20" cy="9" rx="5.2" ry="6.2" fill={skin} />
      <path d="M14.6 8.5 Q15 2 20 2.4 Q25.4 2.2 25.4 8.5 Q23 5.6 20 5.8 Q17 5.6 14.6 8.5 Z" fill={hair} />
      {/* Boyun */}
      <rect x="18.2" y="14" width="3.6" height="4" fill={skin} />

      {/* Alt (bacaklar) */}
      {kind !== "dress" && (
        <path d="M13.4 52 L26.6 52 L27.6 111 L22 111 L20 62 L18 111 L12.4 111 Z" fill={bottom} />
      )}

      {/* Üst (gövde + kollar) */}
      {kind === "pants" && (
        <path
          d="M14 18 L26 18 L30 22 L32.5 50 L29.6 50.6 L27 30 L26.6 54 L13.4 54 L13 30 L10.4 50.6 L7.5 50 L10 22 Z"
          fill={top}
        />
      )}
      {kind === "dress" && (
        <>
          <path d="M16 106 L18.4 106 L18.6 111 L16 111 Z M21.6 106 L24 106 L24 111 L21.4 111 Z" fill={skin} />
          <path
            d="M14 18 L26 18 L29.5 22 L32 48 L29.4 48.6 L27 30 L26.6 44 L31 100 Q20 104 9 100 L13.4 44 L13 30 L10.6 48.6 L8 48 L10.5 22 Z"
            fill={top}
          />
        </>
      )}
      {kind === "coat" && (
        <path
          d="M13.6 18 L26.4 18 L30.6 22 L33 56 L30 56.6 L27.6 32 L29.6 92 L22 92 L20 36 L18 92 L10.4 92 L12.4 32 L10 56.6 L7 56 L9.4 22 Z"
          fill={top}
        />
      )}

      {/* Ayakkabılar */}
      <path d="M11.6 111 L18.4 111 L18.6 115 L10.6 115 Z M21.6 111 L28.4 111 L29.4 115 L21.4 115 Z" fill={shoes} />
    </svg>
  );
}
