import { Moon, Sun } from 'lucide-react';
import type { ReadingPreferences } from '../types/liturgy';
import type { ActiveSectionView } from './TopBar';

interface WorkspaceToolbarProps {
  activeView: ActiveSectionView;
  onSelectView: (view: ActiveSectionView) => void;
  preferences: ReadingPreferences;
  onUpdatePreferences: (partial: Partial<ReadingPreferences>) => void;
}

const VIEW_TABS: { id: ActiveSectionView; label: string }[] = [
  { id: 'all', label: 'Urutan Lengkap' },
  { id: 'tawasul', label: 'Tawasul' },
  { id: 'yasin', label: 'Surat Yasin' },
  { id: 'tahlil', label: 'Tahlil' },
  { id: 'doa', label: 'Doa & Hitungan' },
];

export function WorkspaceToolbar({
  activeView,
  onSelectView,
  preferences,
  onUpdatePreferences,
}: WorkspaceToolbarProps) {
  const cycleArabicScale = (direction: 'smaller' | 'larger') => {
    const order: ReadingPreferences['arabicScale'][] = ['normal', 'large', 'xlarge'];
    const currentIndex = order.indexOf(preferences.arabicScale);
    const nextIndex =
      direction === 'larger'
        ? Math.min(order.length - 1, currentIndex + 1)
        : Math.max(0, currentIndex - 1);
    onUpdatePreferences({ arabicScale: order[nextIndex] });
  };

  return (
    <div className="border-b border-stone-200 bg-[#F3EFE6]/70 dark:border-stone-800 dark:bg-[#121614]">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        {/* Segmented section tabs */}
        <div
          role="tablist"
          aria-label="Bagian Bacaan"
          className="flex items-center gap-1 overflow-x-auto rounded-lg bg-stone-200/70 p-1 dark:bg-stone-800/80"
        >
          {VIEW_TABS.map((tab) => {
            const active = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectView(tab.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#1C1917] shadow-xs dark:bg-[#1D2420] dark:text-[#F2EFE9]'
                    : 'text-stone-600 hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-[#F2EFE9]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Reading controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onUpdatePreferences({ showLatin: !preferences.showLatin })}
            aria-pressed={preferences.showLatin}
            className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              preferences.showLatin
                ? 'border-[#14532D] bg-[#14532D]/10 text-[#14532D] dark:border-[#4ADE80]/45 dark:bg-[#4ADE80]/12 dark:text-[#86EFAC]'
                : 'border-stone-300 bg-white text-stone-600 hover:text-[#1C1917] dark:border-stone-700 dark:bg-[#151A17] dark:text-stone-400 dark:hover:text-[#F2EFE9]'
            }`}
          >
            Latin: {preferences.showLatin ? 'Aktif' : 'Sembunyi'}
          </button>

          <button
            type="button"
            onClick={() => onUpdatePreferences({ showTranslation: !preferences.showTranslation })}
            aria-pressed={preferences.showTranslation}
            className={`min-h-[36px] rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              preferences.showTranslation
                ? 'border-[#14532D] bg-[#14532D]/10 text-[#14532D] dark:border-[#4ADE80]/45 dark:bg-[#4ADE80]/12 dark:text-[#86EFAC]'
                : 'border-stone-300 bg-white text-stone-600 hover:text-[#1C1917] dark:border-stone-700 dark:bg-[#151A17] dark:text-stone-400 dark:hover:text-[#F2EFE9]'
            }`}
          >
            Terjemah: {preferences.showTranslation ? 'Aktif' : 'Sembunyi'}
          </button>

          <div
            className="flex items-center rounded-md border border-stone-300 bg-white dark:border-stone-700 dark:bg-[#151A17]"
            aria-label="Ukuran Huruf Arab"
          >
            <button
              type="button"
              onClick={() => cycleArabicScale('smaller')}
              disabled={preferences.arabicScale === 'normal'}
              className="min-h-[36px] px-2.5 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100 disabled:opacity-40 dark:text-stone-300 dark:hover:bg-stone-800 cursor-pointer disabled:cursor-not-allowed"
              title="Perkecil tulisan Arab"
            >
              A-
            </button>
            <span className="border-x border-stone-200 px-2 text-xs text-stone-500 dark:border-stone-700 dark:text-stone-400 whitespace-nowrap">
              {preferences.arabicScale === 'normal'
                ? 'Standar'
                : preferences.arabicScale === 'large'
                  ? 'Besar'
                  : 'Jumbo'}
            </span>
            <button
              type="button"
              onClick={() => cycleArabicScale('larger')}
              disabled={preferences.arabicScale === 'xlarge'}
              className="min-h-[36px] px-2.5 text-xs font-semibold text-stone-700 transition-colors hover:bg-stone-100 disabled:opacity-40 dark:text-stone-300 dark:hover:bg-stone-800 cursor-pointer disabled:cursor-not-allowed"
              title="Perbesar tulisan Arab"
            >
              A+
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              onUpdatePreferences({
                theme: preferences.theme === 'light' ? 'dark' : 'light',
              })
            }
            className="flex min-h-[36px] items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100 dark:border-stone-700 dark:bg-[#151A17] dark:text-stone-200 dark:hover:bg-stone-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {preferences.theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mode Gelap</span>
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mode Terang</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
