export type ActiveSectionView = 'all' | 'tawasul' | 'yasin' | 'tahlil' | 'doa';

interface TopBarProps {
  activeView: ActiveSectionView;
  onSelectView: (view: ActiveSectionView) => void;
  onOpenSettings: () => void;
}

const NAV_ITEMS: { id: ActiveSectionView; label: string }[] = [
  { id: 'tawasul', label: 'Tawasul' },
  { id: 'yasin', label: 'Surat Yasin' },
  { id: 'tahlil', label: 'Tahlil' },
  { id: 'doa', label: 'Doa & Hitungan' },
];

export function TopBar({ activeView, onSelectView, onOpenSettings }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#FBF9F5]/95 backdrop-blur-md dark:border-stone-800/80 dark:bg-[#0D100E]/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectView('all')}
          className="font-display text-xl font-semibold tracking-tight text-[#1C1917] transition-colors hover:text-[#14532D] dark:text-[#F2EFE9] dark:hover:text-[#86EFAC] whitespace-nowrap shrink-0 cursor-pointer"
        >
          Majlis Yasin &amp; Tahlil
        </button>

        {/* Zone 2: 4 single-line text nav links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#14532D] dark:text-[#86EFAC]'
                    : 'text-stone-600 hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-[#F2EFE9]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-[#14532D] dark:bg-[#86EFAC]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenSettings}
            className="min-h-[40px] rounded-lg bg-[#14532D] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] dark:bg-[#166534] dark:hover:bg-[#15803D] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tampilan &amp; Nama
          </button>
        </div>
      </div>
    </header>
  );
}
