/**
 * Referanstaki serif başlıkların ilk harfi kaligrafik ve iri ("Insights", "The AI-powered…").
 * Gerçek HWCigars fontu gelene kadar: ilk harf Instrument Serif italik ve iri, kalanı Instrument Serif.
 */
export default function Swash({ text }: { text: string }) {
  const [first, ...rest] = Array.from(text);
  return (
    <>
      <span
        aria-hidden="true"
        className="relative top-[0.04em] mr-[0.01em] inline-block font-[family-name:var(--font-ed-serif)] text-[1.32em] italic leading-[0] tracking-[-0.02em]"
      >
        {first}
      </span>
      <span aria-hidden="true">{rest.join("")}</span>
      <span className="sr-only">{text}</span>
    </>
  );
}
