import type { AlmarhumProfile, ReadingPreferences, TahlilSection } from '../types/liturgy';
import { resolveTahlilItemText } from '../utils/formatAlmarhum';
import { TasbihCounter } from './TasbihCounter';

interface TahlilReaderProps {
  section: TahlilSection;
  preferences: ReadingPreferences;
  almarhumProfile: AlmarhumProfile;
}

const ARABIC_SIZE_CLASS: Record<ReadingPreferences['arabicScale'], string> = {
  normal: 'text-2xl sm:text-[1.85rem] leading-[2.3]',
  large: 'text-3xl sm:text-[2.25rem] leading-[2.35]',
  xlarge: 'text-4xl sm:text-[2.65rem] leading-[2.4]',
};

function getRoleLabel(role?: 'imam' | 'jamaah' | 'bersama'): string | null {
  if (role === 'imam') return 'Dipimpin Imam / Modin';
  if (role === 'jamaah') return 'Dijawab Jamaah';
  if (role === 'bersama') return 'Dibaca Bersama';
  return null;
}

export function TahlilReader({
  section,
  preferences,
  almarhumProfile,
}: TahlilReaderProps) {
  return (
    <section aria-labelledby={`section-${section.id}`} className="py-8">
      {/* Section Header */}
      <div className="border-b border-stone-200 pb-5 dark:border-stone-800">
        <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
          {section.indexLabel}
        </p>
        <h2
          id={`section-${section.id}`}
          className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl dark:text-[#F2EFE9]"
        >
          {section.title}
        </h2>
        <p className="mt-2 max-w-prose text-sm leading-relaxed text-stone-600 dark:text-stone-300">
          {section.description}
        </p>
      </div>

      {/* Items List */}
      <div className="divide-y divide-stone-200/90 dark:divide-stone-800/90">
        {section.items.map((item, idx) => {
          const resolved = resolveTahlilItemText(item, almarhumProfile);
          const roleText = getRoleLabel(item.role);
          const showTasbih =
            item.id === 'tahlil-utama' || item.id === 'tasbih-subhanallah';

          return (
            <article key={item.id} className="py-7">
              {/* Unboxed Metadata + Title */}
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
                  {idx + 1}. {item.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                  {roleText && <span>{roleText}</span>}
                  {roleText && item.repeatLabel && <span aria-hidden="true">·</span>}
                  {item.repeatLabel && (
                    <span className="font-semibold tabular-nums text-[#854D0E] dark:text-[#FCD34D]">
                      {item.repeatLabel}
                    </span>
                  )}
                </div>
              </div>

              {/* Arabic Text */}
              <p
                className={`font-arabic mt-5 text-right text-[#1C1917] dark:text-[#F2EFE9] ${ARABIC_SIZE_CLASS[preferences.arabicScale]}`}
                lang="ar"
              >
                {resolved.arabic}
              </p>

              {/* Latin & Translation */}
              {(preferences.showLatin || preferences.showTranslation) && (
                <div className="mt-5 max-w-prose space-y-2.5">
                  {preferences.showLatin && (
                    <p className="text-[15px] leading-relaxed font-medium text-[#14532D] dark:text-[#86EFAC]">
                      {resolved.latin}
                    </p>
                  )}
                  {preferences.showTranslation && (
                    <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                      {resolved.translation}
                    </p>
                  )}
                </div>
              )}

              {/* Contextual Note (subtle hairline border, no border-l-4) */}
              {item.note && (
                <p className="mt-4 rounded-lg border border-stone-200 bg-[#F3EFE6]/60 px-4 py-2.5 text-xs leading-relaxed text-stone-600 dark:border-stone-800 dark:bg-[#151A17] dark:text-stone-400">
                  Catatan: {item.note}
                </p>
              )}

              {/* Interactive Tasbih Counter for Dzikir Tahlil & Subhanallah */}
              {showTasbih && (
                <TasbihCounter
                  title={item.title}
                  defaultTarget={item.targetCount ?? 33}
                />
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
