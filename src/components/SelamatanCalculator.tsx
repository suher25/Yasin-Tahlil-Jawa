import { useMemo, useState } from 'react';
import { Calendar } from 'lucide-react';
import {
  calculateSelamatanMilestones,
  getJavaneseDateInfo,
} from '../utils/javaneseCalendar';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function SelamatanCalculator() {
  const [deathDate, setDeathDate] = useState<string>(getTodayIso);

  const deathInfo = useMemo(() => getJavaneseDateInfo(deathDate), [deathDate]);
  const milestones = useMemo(
    () => calculateSelamatanMilestones(deathDate),
    [deathDate]
  );

  return (
    <section aria-labelledby="selamatan-heading" className="py-8">
      <div className="border-b border-stone-200 pb-5 dark:border-stone-800">
        <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
          Tradisi Penanggalan Jawa · Hari &amp; Pasaran (Weton)
        </p>
        <h2
          id="selamatan-heading"
          className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl dark:text-[#F2EFE9]"
        >
          Hitungan Selamatan Jawa (Geblak – 1000 Hari)
        </h2>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-stone-600 dark:text-stone-300">
          Masukkan tanggal wafat (geblak) untuk menghitung jatuhnya malam 3 hari, 7 hari, 40 hari,
          100 hari, pendak pisan, pendak pindo, hingga 1000 hari beserta weton pasaran Jawanya.
        </p>
      </div>

      {/* Input Date Bar */}
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 rounded-xl border border-stone-200 bg-[#F3EFE6]/60 p-5 dark:border-stone-800 dark:bg-[#151A17]">
        <div>
          <label
            htmlFor="death-date-input"
            className="flex items-center gap-1.5 text-xs font-medium text-stone-700 dark:text-stone-300"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tanggal Wafat (Geblak)</span>
          </label>
          <input
            id="death-date-input"
            type="date"
            value={deathDate}
            onChange={(e) => setDeathDate(e.target.value)}
            className="mt-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm tabular-nums text-[#1C1917] focus:border-[#14532D] focus:outline-none dark:border-stone-700 dark:bg-[#0D100E] dark:text-[#F2EFE9] dark:focus:border-[#4ADE80]"
          />
        </div>

        <div className="text-left sm:text-right">
          <p className="text-xs text-stone-500 dark:text-stone-400">Weton Hari Wafat</p>
          <p className="font-display mt-0.5 text-2xl font-semibold text-[#14532D] dark:text-[#86EFAC]">
            {deathInfo.weton}
          </p>
          <p className="text-xs tabular-nums text-stone-600 dark:text-stone-400">
            {deathInfo.formattedDate}
          </p>
        </div>
      </div>

      {/* Milestones Table */}
      <div className="mt-6 overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-stone-200 bg-[#F3EFE6]/70 text-xs font-semibold text-stone-600 dark:border-stone-800 dark:bg-[#151A17] dark:text-stone-400">
              <th className="px-4 py-3">Peringatan</th>
              <th className="px-4 py-3">Istilah Jawa</th>
              <th className="px-4 py-3">Weton</th>
              <th className="px-4 py-3">Tanggal Masehi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
            {milestones.map((m) => (
              <tr
                key={m.key}
                className="transition-colors hover:bg-stone-100/60 dark:hover:bg-stone-800/30"
              >
                <td className="px-4 py-3.5 font-medium text-[#1C1917] dark:text-[#F2EFE9]">
                  <div>{m.name}</div>
                  <div className="mt-0.5 text-xs font-normal text-stone-500 dark:text-stone-400">
                    {m.description}
                  </div>
                </td>
                <td className="px-4 py-3.5 text-stone-700 dark:text-stone-300 whitespace-nowrap">
                  {m.javaneseName}
                </td>
                <td className="px-4 py-3.5 font-semibold text-[#14532D] dark:text-[#86EFAC] whitespace-nowrap">
                  {m.dateInfo.weton}
                </td>
                <td className="px-4 py-3.5 tabular-nums text-stone-700 dark:text-stone-300 whitespace-nowrap">
                  {m.dateInfo.formattedDate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
