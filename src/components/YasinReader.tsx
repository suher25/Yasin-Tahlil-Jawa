import { useState } from 'react';
import { Bookmark, Check } from 'lucide-react';
import { YASIN_BISMILLAH, YASIN_VERSES } from '../data/yasinVerses';
import type { ReadingPreferences } from '../types/liturgy';

interface YasinReaderProps {
  preferences: ReadingPreferences;
  bookmarkedAyat: number | null;
  onToggleBookmark: (ayatNumber: number) => void;
}

const ARABIC_SIZE_CLASS: Record<ReadingPreferences['arabicScale'], string> = {
  normal: 'text-2xl sm:text-[1.85rem] leading-[2.3]',
  large: 'text-3xl sm:text-[2.25rem] leading-[2.35]',
  xlarge: 'text-4xl sm:text-[2.65rem] leading-[2.4]',
};

const QUICK_JUMP_AYATS = [1, 12, 28, 40, 58, 70, 83];

export function YasinReader({
  preferences,
  bookmarkedAyat,
  onToggleBookmark,
}: YasinReaderProps) {
  const [searchAyat, setSearchAyat] = useState('');

  const scrollToAyat = (ayatNumber: number) => {
    const el = document.getElementById(`yasin-ayat-${ayatNumber}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(searchAyat, 10);
    if (!Number.isNaN(num) && num >= 1 && num <= 83) {
      scrollToAyat(num);
    }
  };

  return (
    <section aria-labelledby="yasin-heading" className="py-8">
      {/* Editorial Chapter Heading */}
      <div className="border-b border-stone-200 pb-6 dark:border-stone-800">
        <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
          Surah ke-36 · Makkiyah · 83 Ayat · Juz 22–23
        </p>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="yasin-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl dark:text-[#F2EFE9]"
          >
            Surat Yāsīn (يس)
          </h2>
          <p className="font-arabic text-3xl text-[#14532D] dark:text-[#86EFAC]" lang="ar">
            سُورَةُ يٰسۤ
          </p>
        </div>

        {/* Quick Ayat Jump & Bookmark Resume */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-medium text-stone-500 dark:text-stone-400">
              Lompat ke Ayat:
            </span>
            {QUICK_JUMP_AYATS.map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => scrollToAyat(num)}
                className="min-h-[34px] rounded-md border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium tabular-nums text-stone-700 transition-colors hover:border-[#14532D] hover:text-[#14532D] dark:border-stone-700 dark:bg-[#151A17] dark:text-stone-300 dark:hover:border-[#86EFAC] dark:hover:text-[#86EFAC] cursor-pointer"
              >
                {num}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {bookmarkedAyat !== null && (
              <button
                type="button"
                onClick={() => scrollToAyat(bookmarkedAyat)}
                className="flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#14532D]/40 bg-[#14532D]/10 px-3 py-1 text-xs font-medium tabular-nums text-[#14532D] transition-colors hover:bg-[#14532D]/15 dark:border-[#4ADE80]/40 dark:bg-[#4ADE80]/15 dark:text-[#86EFAC] cursor-pointer"
              >
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Penanda: Ayat {bookmarkedAyat}</span>
              </button>
            )}

            <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5">
              <input
                type="number"
                min={1}
                max={83}
                value={searchAyat}
                onChange={(e) => setSearchAyat(e.target.value)}
                placeholder="1–83"
                aria-label="Nomor ayat tujuan"
                className="w-16 rounded-md border border-stone-300 bg-white px-2.5 py-1 text-xs tabular-nums text-[#1C1917] placeholder:text-stone-400 focus:border-[#14532D] focus:outline-none dark:border-stone-700 dark:bg-[#151A17] dark:text-[#F2EFE9]"
              />
              <button
                type="submit"
                className="min-h-[32px] rounded-md bg-stone-800 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-stone-700 dark:bg-stone-700 dark:hover:bg-stone-600 cursor-pointer"
              >
                Buka
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bismillah Opener */}
      <div className="border-b border-stone-200 py-8 text-center dark:border-stone-800">
        <p
          className={`font-arabic text-[#1C1917] dark:text-[#F2EFE9] ${ARABIC_SIZE_CLASS[preferences.arabicScale]}`}
          lang="ar"
        >
          {YASIN_BISMILLAH.arabic}
        </p>
        {preferences.showLatin && (
          <p className="mt-3 text-sm font-medium italic text-[#14532D] dark:text-[#86EFAC]">
            {YASIN_BISMILLAH.latin}
          </p>
        )}
        {preferences.showTranslation && (
          <p className="mx-auto mt-1.5 max-w-xl text-sm text-stone-600 dark:text-stone-400">
            {YASIN_BISMILLAH.translation}
          </p>
        )}
      </div>

      {/* Verses List */}
      <div className="divide-y divide-stone-200/90 dark:divide-stone-800/90">
        {YASIN_VERSES.map((verse) => {
          const isBookmarked = bookmarkedAyat === verse.number;
          return (
            <article
              key={verse.number}
              id={`yasin-ayat-${verse.number}`}
              className={`py-6 transition-colors ${
                isBookmarked ? 'bg-[#14532D]/[0.04] dark:bg-[#4ADE80]/[0.05] -mx-4 px-4 rounded-lg' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                {/* Verse number & bookmark button */}
                <div className="flex shrink-0 items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(verse.number)}
                    aria-label={
                      isBookmarked
                        ? `Hapus penanda ayat ${verse.number}`
                        : `Tandai ayat ${verse.number}`
                    }
                    className={`flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                      isBookmarked
                        ? 'border-[#14532D] bg-[#14532D] text-white dark:border-[#4ADE80] dark:bg-[#166534]'
                        : 'border-stone-300 bg-white text-stone-600 hover:border-[#14532D] hover:text-[#14532D] dark:border-stone-700 dark:bg-[#151A17] dark:text-stone-300 dark:hover:border-[#86EFAC] dark:hover:text-[#86EFAC]'
                    }`}
                  >
                    {isBookmarked ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      verse.number
                    )}
                  </button>
                </div>

                {/* Arabic text */}
                <p
                  className={`font-arabic flex-1 text-right text-[#1C1917] dark:text-[#F2EFE9] ${ARABIC_SIZE_CLASS[preferences.arabicScale]}`}
                  lang="ar"
                >
                  {verse.arabic}
                </p>
              </div>

              {/* Latin & Translation */}
              {(preferences.showLatin || preferences.showTranslation) && (
                <div className="mt-4 max-w-prose space-y-2 sm:pl-12">
                  {preferences.showLatin && (
                    <p className="text-[15px] leading-relaxed font-medium text-[#14532D] dark:text-[#86EFAC]">
                      {verse.latin}
                    </p>
                  )}
                  {preferences.showTranslation && (
                    <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300">
                      {verse.number}. {verse.translation}
                    </p>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Shadaqallahul-'azhim closing */}
      <div className="border-t border-stone-200 pt-6 text-center dark:border-stone-800">
        <p className="font-arabic text-2xl text-[#14532D] dark:text-[#86EFAC]" lang="ar">
          صَدَقَ اللّٰهُ الْعَظِيْمُ
        </p>
        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
          Ṣadaqallāhul-‘aẓīm · Maha Benar Allah dengan segala firman-Nya.
        </p>
      </div>
    </section>
  );
}
