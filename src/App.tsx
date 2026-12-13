import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Compass, HeartHandshake, ListOrdered } from 'lucide-react';
import { AlmarhumPanel } from './components/AlmarhumPanel';
import { HeroSection } from './components/HeroSection';
import { ReadingSettingsModal } from './components/ReadingSettingsModal';
import { SelamatanCalculator } from './components/SelamatanCalculator';
import { TahlilReader } from './components/TahlilReader';
import { TopBar, type ActiveSectionView } from './components/TopBar';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import { YasinReader } from './components/YasinReader';
import { DOA_TAHLIL_SECTION } from './data/doaTahlilData';
import { TAHLIL_SECTIONS } from './data/tahlilSequence';
import { TAWASUL_SECTION } from './data/tawasulData';
import type { AlmarhumProfile, ReadingPreferences } from './types/liturgy';

const PREFS_KEY = 'majlis_yasin_prefs_v1';
const PROFILE_KEY = 'majlis_yasin_active_profile_v1';
const SAVED_PROFILES_KEY = 'majlis_yasin_saved_profiles_v1';
const BOOKMARK_KEY = 'majlis_yasin_bookmark_ayat_v1';

const DEFAULT_PREFS: ReadingPreferences = {
  showLatin: true,
  showTranslation: true,
  arabicScale: 'normal',
  theme: 'dark',
};

const DEFAULT_PROFILE: AlmarhumProfile = {
  name: '',
  parentName: '',
  gender: 'male',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ActiveSectionView>('all');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [preferences, setPreferences] = useState<ReadingPreferences>(() =>
    readStorage(PREFS_KEY, DEFAULT_PREFS)
  );
  const [almarhumProfile, setAlmarhumProfile] = useState<AlmarhumProfile>(() =>
    readStorage(PROFILE_KEY, DEFAULT_PROFILE)
  );
  const [savedProfiles, setSavedProfiles] = useState<AlmarhumProfile[]>(() =>
    readStorage(SAVED_PROFILES_KEY, [])
  );
  const [bookmarkedAyat, setBookmarkedAyat] = useState<number | null>(() =>
    readStorage(BOOKMARK_KEY, null)
  );

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [preferences.theme]);

  // Persist states
  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage quota errors
    }
  }, [preferences]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_KEY, JSON.stringify(almarhumProfile));
    } catch {
      // Ignore
    }
  }, [almarhumProfile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_PROFILES_KEY, JSON.stringify(savedProfiles));
    } catch {
      // Ignore
    }
  }, [savedProfiles]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarkedAyat));
    } catch {
      // Ignore
    }
  }, [bookmarkedAyat]);

  const handleUpdatePreferences = (partial: Partial<ReadingPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...partial }));
  };

  const handleSelectView = (view: ActiveSectionView) => {
    setActiveView(view);
    const workspaceEl = document.getElementById('reading-workspace');
    if (workspaceEl) {
      workspaceEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSaveProfile = (profile: AlmarhumProfile) => {
    const trimmedName = profile.name.trim();
    if (!trimmedName) return;
    setSavedProfiles((prev) => {
      const exists = prev.some(
        (p) =>
          p.name.toLowerCase() === trimmedName.toLowerCase() &&
          p.parentName.toLowerCase() === profile.parentName.trim().toLowerCase() &&
          p.gender === profile.gender
      );
      if (exists) return prev;
      return [{ ...profile, name: trimmedName, parentName: profile.parentName.trim() }, ...prev];
    });
  };

  const handleRemoveSavedProfile = (index: number) => {
    setSavedProfiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleToggleBookmark = (ayatNumber: number) => {
    setBookmarkedAyat((prev) => (prev === ayatNumber ? null : ayatNumber));
  };

  const showTawasul = activeView === 'all' || activeView === 'tawasul';
  const showYasin = activeView === 'all' || activeView === 'yasin';
  const showTahlil = activeView === 'all' || activeView === 'tahlil';
  const showDoa = activeView === 'all' || activeView === 'doa';

  return (
    <div className="min-h-screen bg-[#FBF9F5] pb-16 text-[#1C1917] transition-colors md:pb-0 dark:bg-[#0D100E] dark:text-[#F2EFE9]">
      <TopBar
        activeView={activeView}
        onSelectView={handleSelectView}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main>
        <HeroSection onNavigate={handleSelectView} />

        <div id="reading-workspace" className="scroll-mt-16">
          <WorkspaceToolbar
            activeView={activeView}
            onSelectView={setActiveView}
            preferences={preferences}
            onUpdatePreferences={handleUpdatePreferences}
          />

          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
              {/* Primary Reading Column */}
              <div className="lg:col-span-8">
                {showTawasul && (
                  <TahlilReader
                    section={TAWASUL_SECTION}
                    preferences={preferences}
                    almarhumProfile={almarhumProfile}
                  />
                )}

                {activeView === 'tawasul' && (
                  <div className="border-t border-stone-200 pt-6 dark:border-stone-800">
                    <button
                      type="button"
                      onClick={() => handleSelectView('yasin')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] dark:bg-[#166534] dark:hover:bg-[#15803D] cursor-pointer"
                    >
                      <span>Lanjut ke Surat Yasin</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {showYasin && (
                  <YasinReader
                    preferences={preferences}
                    bookmarkedAyat={bookmarkedAyat}
                    onToggleBookmark={handleToggleBookmark}
                  />
                )}

                {activeView === 'yasin' && (
                  <div className="border-t border-stone-200 pt-6 dark:border-stone-800">
                    <button
                      type="button"
                      onClick={() => handleSelectView('tahlil')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] dark:bg-[#166534] dark:hover:bg-[#15803D] cursor-pointer"
                    >
                      <span>Lanjut ke Bacaan Tahlil</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {showTahlil &&
                  TAHLIL_SECTIONS.map((section) => (
                    <TahlilReader
                      key={section.id}
                      section={section}
                      preferences={preferences}
                      almarhumProfile={almarhumProfile}
                    />
                  ))}

                {activeView === 'tahlil' && (
                  <div className="border-t border-stone-200 pt-6 dark:border-stone-800">
                    <button
                      type="button"
                      onClick={() => handleSelectView('doa')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#166534] dark:bg-[#166534] dark:hover:bg-[#15803D] cursor-pointer"
                    >
                      <span>Lanjut ke Doa Tahlil &amp; Arwah</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {showDoa && (
                  <>
                    <TahlilReader
                      section={DOA_TAHLIL_SECTION}
                      preferences={preferences}
                      almarhumProfile={almarhumProfile}
                    />
                    <SelamatanCalculator />
                  </>
                )}
              </div>

              {/* Right Sidebar Rail: Personalization & Urutan Majelis */}
              <aside className="space-y-6 lg:sticky lg:top-20 lg:col-span-4">
                <AlmarhumPanel
                  profile={almarhumProfile}
                  onChangeProfile={setAlmarhumProfile}
                  savedProfiles={savedProfiles}
                  onSaveProfile={handleSaveProfile}
                  onRemoveSavedProfile={handleRemoveSavedProfile}
                />

                <div className="rounded-xl border border-stone-200 bg-[#F3EFE6]/60 p-5 dark:border-stone-800 dark:bg-[#151A17]">
                  <h2 className="font-display text-xl font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
                    Urutan Majelis Tahlilan
                  </h2>
                  <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
                    Alur bacaan tahlil yang lazim dibaca di kampung, musala, dan masjid di Jawa.
                  </p>
                  <ol className="mt-4 divide-y divide-stone-200 text-xs dark:divide-stone-800">
                    {[
                      { view: 'tawasul' as const, label: '01. Tawasul & Hadiah Fatihah' },
                      { view: 'yasin' as const, label: '02. Surat Yasin (83 Ayat)' },
                      { view: 'tahlil' as const, label: '03. Al-Ikhlas, Al-Falaq, An-Nas & Al-Fatihah' },
                      { view: 'tahlil' as const, label: '04. Al-Baqarah, Ayat Kursi & Sholawat' },
                      { view: 'tahlil' as const, label: '05. Istighfar, Tahlil 33× & Tasbih' },
                      { view: 'doa' as const, label: '06. Doa Tahlil, Doa Arwah & Hitungan Selamatan' },
                    ].map((step) => (
                      <li key={step.label}>
                        <button
                          type="button"
                          onClick={() => handleSelectView(step.view)}
                          className="flex min-h-[40px] w-full items-center justify-between py-2 text-left font-medium text-stone-700 transition-colors hover:text-[#14532D] dark:text-stone-300 dark:hover:text-[#86EFAC] cursor-pointer"
                        >
                          <span>{step.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-50" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-stone-200 bg-[#F3EFE6]/50 py-7 dark:border-stone-800 dark:bg-[#121614]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-xs text-stone-500 sm:flex-row sm:items-center sm:px-6 lg:px-8 dark:text-stone-400">
          <p className="font-display text-base font-medium text-[#1C1917] dark:text-[#F2EFE9]">
            Majlis Yasin &amp; Tahlil
          </p>
          <p>
            Bacaan Yasin, Tahlil, Doa Arwah &amp; Hitungan Selamatan Jawa · Semoga bermanfaat bagi
            jamaah dan ahli kubur.
          </p>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Quick-Nav (<= 15% viewport height) */}
      <nav
        aria-label="Navigasi Cepat Ponsel"
        className="fixed bottom-0 left-0 right-0 z-30 grid h-14 grid-cols-4 border-t border-stone-200 bg-[#FBF9F5]/95 backdrop-blur-md md:hidden dark:border-stone-800 dark:bg-[#0D100E]/95"
      >
        {(
          [
            { id: 'tawasul', label: 'Tawasul', Icon: Compass },
            { id: 'yasin', label: 'Yasin', Icon: BookOpen },
            { id: 'tahlil', label: 'Tahlil', Icon: ListOrdered },
            { id: 'doa', label: 'Doa', Icon: HeartHandshake },
          ] as const
        ).map(({ id, label, Icon }) => {
          const isActive = activeView === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelectView(id)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#14532D] dark:text-[#86EFAC]'
                  : 'text-stone-500 dark:text-stone-400'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      <ReadingSettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        preferences={preferences}
        onUpdatePreferences={handleUpdatePreferences}
        almarhumProfile={almarhumProfile}
        onChangeAlmarhum={setAlmarhumProfile}
        savedProfiles={savedProfiles}
        onSaveProfile={handleSaveProfile}
        onRemoveSavedProfile={handleRemoveSavedProfile}
      />
    </div>
  );
}
