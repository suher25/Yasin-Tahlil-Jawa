import { X } from 'lucide-react';
import type { AlmarhumProfile, ReadingPreferences } from '../types/liturgy';
import { AlmarhumPanel } from './AlmarhumPanel';

interface ReadingSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: ReadingPreferences;
  onUpdatePreferences: (partial: Partial<ReadingPreferences>) => void;
  almarhumProfile: AlmarhumProfile;
  onChangeAlmarhum: (profile: AlmarhumProfile) => void;
  savedProfiles: AlmarhumProfile[];
  onSaveProfile: (profile: AlmarhumProfile) => void;
  onRemoveSavedProfile: (index: number) => void;
}

export function ReadingSettingsModal({
  isOpen,
  onClose,
  preferences,
  onUpdatePreferences,
  almarhumProfile,
  onChangeAlmarhum,
  savedProfiles,
  onSaveProfile,
  onRemoveSavedProfile,
}: ReadingSettingsModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-t-2xl border border-stone-200 bg-[#FBF9F5] p-6 shadow-xl sm:rounded-2xl dark:border-stone-800 dark:bg-[#0D100E]">
        <div className="flex items-center justify-between border-b border-stone-200 pb-4 dark:border-stone-800">
          <h2
            id="settings-modal-title"
            className="font-display text-2xl font-semibold text-[#1C1917] dark:text-[#F2EFE9]"
          >
            Pengaturan Bacaan
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-stone-200/70 hover:text-[#1C1917] dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-[#F2EFE9] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Display Preferences */}
        <div className="mt-5 space-y-5">
          <div>
            <p className="text-xs font-semibold text-stone-600 dark:text-stone-400">
              Tema Tampilan
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onUpdatePreferences({ theme: 'light' })}
                className={`min-h-[44px] rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  preferences.theme === 'light'
                    ? 'border-[#14532D] bg-[#14532D] text-white'
                    : 'border-stone-300 bg-white text-stone-700 dark:border-stone-700 dark:bg-[#151A17] dark:text-stone-300'
                }`}
              >
                Terang (Kertas Kitab)
              </button>
              <button
                type="button"
                onClick={() => onUpdatePreferences({ theme: 'dark' })}
                className={`min-h-[44px] rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  preferences.theme === 'dark'
                    ? 'border-[#4ADE80]/60 bg-[#166534] text-white'
                    : 'border-stone-300 bg-white text-stone-700 dark:border-stone-700 dark:bg-[#151A17] dark:text-stone-300'
                }`}
              >
                Gelap (Nyaman Malam)
              </button>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-stone-600 dark:text-stone-400">
              Ukuran Huruf Arab
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'normal', label: 'Standar' },
                  { id: 'large', label: 'Besar' },
                  { id: 'xlarge', label: 'Jumbo' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdatePreferences({ arabicScale: opt.id })}
                  className={`min-h-[44px] rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                    preferences.arabicScale === opt.id
                      ? 'border-[#14532D] bg-[#14532D]/10 text-[#14532D] dark:border-[#4ADE80]/60 dark:bg-[#4ADE80]/15 dark:text-[#86EFAC]'
                      : 'border-stone-300 bg-white text-stone-700 dark:border-stone-700 dark:bg-[#151A17] dark:text-stone-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onUpdatePreferences({ showLatin: !preferences.showLatin })}
              className={`min-h-[44px] rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                preferences.showLatin
                  ? 'border-[#14532D] bg-[#14532D]/10 text-[#14532D] dark:border-[#4ADE80]/60 dark:bg-[#4ADE80]/15 dark:text-[#86EFAC]'
                  : 'border-stone-300 bg-white text-stone-600 dark:border-stone-700 dark:bg-[#151A17] dark:text-stone-400'
              }`}
            >
              Bacaan Latin: {preferences.showLatin ? 'Tampil' : 'Sembunyi'}
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdatePreferences({ showTranslation: !preferences.showTranslation })
              }
              className={`min-h-[44px] rounded-lg border px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                preferences.showTranslation
                  ? 'border-[#14532D] bg-[#14532D]/10 text-[#14532D] dark:border-[#4ADE80]/60 dark:bg-[#4ADE80]/15 dark:text-[#86EFAC]'
                  : 'border-stone-300 bg-white text-stone-600 dark:border-stone-700 dark:bg-[#151A17] dark:text-stone-400'
              }`}
            >
              Terjemah: {preferences.showTranslation ? 'Tampil' : 'Sembunyi'}
            </button>
          </div>

          {/* Almarhum Personalization (useful on mobile where sidebar is below) */}
          <AlmarhumPanel
            profile={almarhumProfile}
            onChangeProfile={onChangeAlmarhum}
            savedProfiles={savedProfiles}
            onSaveProfile={onSaveProfile}
            onRemoveSavedProfile={onRemoveSavedProfile}
          />
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] w-full rounded-lg bg-[#14532D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] dark:bg-[#166534] dark:hover:bg-[#15803D] cursor-pointer"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}
