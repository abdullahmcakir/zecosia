"use client";

import { useState } from "react";

// TODO: cevapları ürün ekibiyle doğrula. Özellikle ücretlendirme ve gizlilik cevapları yer tutucu.
const FAQS = [
  {
    q: "Zecosia tam olarak ne yapıyor?",
    a: "Dolabındaki parçaları tanır ve havaya, takvimine ve tarzına göre her gün giyebileceğin kombinler önerir. Yeni bir şey almanı değil, zaten sahip olduklarını daha iyi kullanmanı hedefler.",
  },
  {
    q: "Dolabımı eklemek ne kadar sürer?",
    a: "Her parça için tek bir fotoğraf yeterli. Renk, kumaş ve kategori otomatik tanınır; çoğu kişi ilk kombinini birkaç dakika içinde alır. Dolabının tamamını bir anda eklemen de gerekmez.",
  },
  {
    q: "Fotoğraflarım ve verilerim güvende mi?",
    a: "Fotoğrafların yalnızca sana öneri hazırlamak için kullanılır ve başkalarıyla paylaşılmaz. Dilediğin zaman hesabını ve tüm verilerini silebilirsin.",
  },
  {
    q: "Zecosia ücretli mi?",
    a: "Uygulamayı ücretsiz indirip temel özellikleri hemen kullanmaya başlayabilirsin. Ek özellikler için seçenekler uygulama içinde açıkça gösterilir.",
  },
  {
    q: "Hangi cihazlarda kullanabilirim?",
    a: "Zecosia iPhone ve Android telefonlarda çalışır. App Store veya Google Play üzerinden indirebilirsin.",
  },
  {
    q: "Öneriler zamanla değişiyor mu?",
    a: "Evet. Giydiğin, beğendiğin ve geçtiğin her kombin bir sonraki öneriyi şekillendirir. Yeni parça ekledikçe ve mevsim değiştikçe öneriler de seninle birlikte değişir.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="sss" className="bg-[#f6f4f0] px-6 py-24 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[780px]">
        <h2 className="text-center font-serif text-[48px] leading-none tracking-[-0.03em] text-[#1c1c1a] sm:text-[60px]">SSS</h2>

        <ul className="mt-14 space-y-4 sm:mt-16">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="rounded-[16px] bg-[#e3ded6]">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`sss-${i}`}
                  className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left sm:px-7"
                >
                  <span className="text-[17px] font-medium leading-[1.35] tracking-[-0.015em] text-[#1c1c1a] sm:text-[19px]">{f.q}</span>
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-full bg-[#f7f5f1] text-[#1c1c1a] transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    aria-hidden
                  >
                    <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                      <path d="M8 3v10M3 8h10" />
                    </svg>
                  </span>
                </button>
                <div
                  id={`sss-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[620px] px-6 pb-7 text-[15px] leading-[1.7] text-[#6b6862] sm:px-7">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
