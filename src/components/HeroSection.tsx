import type { ActiveSectionView } from './TopBar';

interface HeroSectionProps {
  onNavigate: (view: ActiveSectionView) => void;
}

const QUICK_CHAPTERS: {
  view: ActiveSectionView;
  index: string;
  title: string;
  meta: string;
}[] = [
  {
    view: 'tawasul',
    index: '01',
    title: 'Tawasul & Fatihah',
    meta: '5 Bacaan Pembuka',
  },
  {
    view: 'yasin',
    index: '02',
    title: 'Surat Yasin',
    meta: '83 Ayat Lengkap',
  },
  {
    view: 'tahlil',
    index: '03',
    title: 'Bacaan Tahlil',
    meta: 'Dzikir & Tasbih 33×',
  },
  {
    view: 'doa',
    index: '04',
    title: 'Doa & Hitungan',
    meta: 'Arwah & Selamatan',
  },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="border-b border-stone-200/80 dark:border-stone-800/80">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
              Tradisi Tahlilan Jawa · Arab, Latin &amp; Terjemah
            </p>
            <h1 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl dark:text-[#F2EFE9] [text-wrap:balance]">
              Bacaan Yasin, Tahlil &amp; Doa Arwah
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('yasin')}
              className="min-h-[40px] rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#166534] dark:bg-[#166534] dark:hover:bg-[#15803D] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Langsung ke Yasin
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tahlil')}
              className="min-h-[40px] rounded-lg border border-stone-300 bg-transparent px-4 py-2 text-xs font-medium text-[#1C1917] transition-colors hover:bg-stone-100 dark:border-stone-700 dark:text-[#F2EFE9] dark:hover:bg-stone-800/60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mulai Tahlil
            </button>
          </div>
        </div>

        {/* Compact 4-column chapter strip */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {QUICK_CHAPTERS.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => onNavigate(item.view)}
              className="group flex flex-col items-start rounded-lg border border-stone-200/90 bg-[#F3EFE6]/50 px-3.5 py-2.5 text-left transition-colors hover:border-[#14532D]/50 dark:border-stone-800 dark:bg-[#151A17] dark:hover:border-[#4ADE80]/40 cursor-pointer"
            >
              <span className="text-[11px] font-medium tabular-nums text-stone-500 dark:text-stone-400">
                {item.index} · {item.meta}
              </span>
              <span className="mt-0.5 text-sm font-semibold text-[#1C1917] transition-colors group-hover:text-[#14532D] dark:text-[#F2EFE9] dark:group-hover:text-[#86EFAC]">
                {item.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
