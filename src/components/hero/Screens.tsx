import { Bars, Dot, StatusBar } from "./Phone";

/** Arka (sol) telefon: koyu AI bildirim kartı + altında kombin listesi. */
export function AnalysisScreen() {
  return (
    <div className="flex h-full flex-col bg-[#f3f4f6]">
      <div className="rounded-b-[34px] bg-[#0e1013] pb-6 text-white">
        <StatusBar dark />
        <div className="px-6 pt-10">
          <div className="flex items-start gap-3">
            <span className="mt-1 grid size-[30px] shrink-0 place-items-center rounded-[9px] bg-gradient-to-b from-[#3cc2ff] to-[#1683f0]">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden>
                <path d="M4 16l5-5 4 3 7-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <p className="text-[19px] font-semibold tracking-[-0.02em]">Bugünün AI Önerisi</p>
              <p className="mt-0.5 text-[14px] text-white/70">Hava 14°, akşam yemeğin var.</p>
            </div>
          </div>
          <ul className="mt-4 space-y-2.5 pl-1 text-[15px]">
            <li className="flex items-center gap-2.5"><Dot color="#e11d63" />Keten gömlek</li>
            <li className="flex items-center gap-2.5"><Dot color="#16a34a" />Kahve chino</li>
            <li className="flex items-center gap-2.5"><Dot color="#52525b" />Taba loafer</li>
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <span className="rounded-full bg-[#0f5f80] py-2.5 text-center text-[15px] font-medium text-[#7fd6ff]">Gör</span>
            <span className="rounded-full bg-[#26292e] py-2.5 text-center text-[15px] font-medium text-white/85">Geç</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1.3fr_1fr] gap-3 p-4">
        <div className="rounded-[22px] bg-white p-4 text-[14px] text-[#27272a] shadow-sm">
          <p className="mb-3 font-semibold">Dolabından</p>
          <ul className="space-y-2.5">
            <li className="flex items-center gap-2"><Dot color="#38bdf8" />Lacivert triko</li>
            <li className="flex items-center gap-2"><Dot color="#38bdf8" />Trençkot</li>
            <li className="flex items-center gap-2 text-zinc-400"><Dot color="#d4d4d8" />Deri kemer</li>
            <li className="flex items-center gap-2 text-zinc-400"><Dot color="#d4d4d8" />Beyaz sneaker</li>
          </ul>
        </div>
        <div className="flex flex-col gap-3">
          <div className="rounded-[22px] bg-white p-3 shadow-sm">
            <Bars values={[70, 55, 85, 60, 95]} className="h-[70px]" />
          </div>
          <div className="flex items-center gap-2 rounded-[22px] bg-white p-3 shadow-sm">
            <span className="grid size-[30px] place-items-center rounded-full border-2 border-sky-300 text-[12px] font-bold text-sky-500">₺</span>
            <span className="text-[13px] font-semibold leading-tight">Hazır<br /><span className="font-normal text-zinc-400">5 kombin</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Ön (sağ) telefon: mavi AI kartı + öncelikli parçalar + kullanım halkası. */
export function DailyScreen() {
  return (
    <div className="flex h-full flex-col bg-[#f3f4f6]">
      <StatusBar />
      <div className="px-4 pt-7">
        <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#5ec8ff] via-[#7fd3ff] to-[#4fb5f5] p-5 text-white shadow-[0_10px_30px_-12px_rgba(56,189,248,0.8)]">
          <span className="pointer-events-none absolute -right-10 -top-12 size-44 rounded-full bg-white/25 blur-2xl" />
          <div className="flex items-center justify-between text-[14px]">
            <span className="flex items-center gap-1.5 font-medium">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden>
                <path d="M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm-2 8h14v9H5v-9Z" />
              </svg>
              7 Ara
            </span>
            <span className="rounded-full bg-white/25 px-2.5 py-1 text-[13px] font-semibold">AI Kombin</span>
          </div>
          <p className="mt-4 text-[15px] text-white/85">Bugünün analizi</p>
          <p className="mt-1 text-[23px] font-semibold leading-[1.15] tracking-[-0.02em]">
            Akşam için 3 kombin hazır.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 p-3.5">
        <div className="whitespace-nowrap rounded-[22px] bg-white p-3.5 text-[12.5px] text-[#27272a] shadow-sm">
          <p className="mb-3 text-[16px] font-semibold">Öne çıkanlar</p>
          <ul className="space-y-2.5">
            <li className="flex items-center gap-2"><Dot color="#38bdf8" />Keten gömlek</li>
            <li className="flex items-center gap-2"><Dot color="#38bdf8" />Kahve chino</li>
            <li className="flex items-center gap-2"><Dot color="#38bdf8" />Taba loafer</li>
            <li className="flex items-center gap-2 text-zinc-400"><Dot color="#d4d4d8" />Trençkot</li>
          </ul>
        </div>
        <div className="rounded-[22px] bg-white p-3.5 shadow-sm">
          <div className="flex items-center gap-2 whitespace-nowrap">
            <Ring value={30} />
            <span className="text-[14px] font-semibold leading-tight">
              Kullanılan
              <br />
              <span className="text-[12px] font-normal text-zinc-400">22 / 72 parça</span>
            </span>
          </div>
          <Bars values={[75, 55, 70, 80, 95, 60, 35]} className="mt-4 h-[62px] gap-[4px] [&>span]:w-[13px]" />
        </div>
      </div>
    </div>
  );
}

function Ring({ value }: { value: number }) {
  const r = 17;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative grid size-[42px] shrink-0 place-items-center">
      <svg viewBox="0 0 42 42" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="21" cy="21" r={r} fill="none" stroke="#e4e4e7" strokeWidth="3.5" />
        <circle cx="21" cy="21" r={r} fill="none" stroke="#f43f5e" strokeWidth="3.5" strokeLinecap="round" strokeDasharray={`${(value / 100) * c} ${c}`} />
      </svg>
      <span className="text-[11px] font-bold">{value}%</span>
    </span>
  );
}
