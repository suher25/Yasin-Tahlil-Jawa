import { useState } from 'react';
import { Trash2, UserPlus } from 'lucide-react';
import type { AlmarhumProfile, GenderTarget } from '../types/liturgy';

interface AlmarhumPanelProps {
  profile: AlmarhumProfile;
  onChangeProfile: (profile: AlmarhumProfile) => void;
  savedProfiles: AlmarhumProfile[];
  onSaveProfile: (profile: AlmarhumProfile) => void;
  onRemoveSavedProfile: (index: number) => void;
}

const GENDER_OPTIONS: { value: GenderTarget; label: string }[] = [
  { value: 'male', label: 'Almarhum (Bin)' },
  { value: 'female', label: 'Almarhumah (Binti)' },
  { value: 'plural', label: 'Banyak / Jamak' },
];

export function AlmarhumPanel({
  profile,
  onChangeProfile,
  savedProfiles,
  onSaveProfile,
  onRemoveSavedProfile,
}: AlmarhumPanelProps) {
  const [savedFeedback, setSavedFeedback] = useState(false);

  const handleSave = () => {
    if (!profile.name.trim()) return;
    onSaveProfile(profile);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 1800);
  };

  return (
    <div className="rounded-xl border border-stone-200 bg-[#F3EFE6]/60 p-5 dark:border-stone-800 dark:bg-[#151A17]">
      <h2 className="font-display text-xl font-semibold text-[#1C1917] dark:text-[#F2EFE9]">
        Nama Ahli Kubur (Khushushan)
      </h2>
      <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
        Isi nama yang didoakan agar lafal Tawasul dan Doa Arwah otomatis menyesuaikan dhamir
        (lahu / laha / lahum).
      </p>

      {/* Gender selector */}
      <div className="mt-4 grid grid-cols-3 gap-1 rounded-lg bg-stone-200/70 p-1 dark:bg-stone-800/90">
        {GENDER_OPTIONS.map((opt) => {
          const active = profile.gender === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChangeProfile({ ...profile, gender: opt.value })}
              className={`min-h-[36px] rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-white text-[#1C1917] shadow-xs dark:bg-[#1D2420] dark:text-[#F2EFE9]'
                  : 'text-stone-600 hover:text-[#1C1917] dark:text-stone-400 dark:hover:text-[#F2EFE9]'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <label
            htmlFor="almarhum-name"
            className="block text-xs font-medium text-stone-700 dark:text-stone-300"
          >
            {profile.gender === 'plural'
              ? 'Sebutan Jamak (mis. Para Leluhur Keluarga)'
              : profile.gender === 'female'
                ? 'Nama Almarhumah'
                : 'Nama Almarhum'}
          </label>
          <input
            id="almarhum-name"
            type="text"
            value={profile.name}
            onChange={(e) => onChangeProfile({ ...profile, name: e.target.value })}
            placeholder={
              profile.gender === 'female'
                ? 'Contoh: Ibu Hj. Siti Aminah'
                : profile.gender === 'plural'
                  ? 'Contoh: Keluarga Bani Ahmad'
                  : 'Contoh: Bapak H. Ahmad Sudirman'
            }
            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#14532D] focus:outline-none dark:border-stone-700 dark:bg-[#0D100E] dark:text-[#F2EFE9] dark:focus:border-[#4ADE80]"
          />
        </div>

        {profile.gender !== 'plural' && (
          <div>
            <label
              htmlFor="almarhum-parent"
              className="block text-xs font-medium text-stone-700 dark:text-stone-300"
            >
              {profile.gender === 'female' ? 'Binti (Nama Ayah)' : 'Bin (Nama Ayah)'}
            </label>
            <input
              id="almarhum-parent"
              type="text"
              value={profile.parentName}
              onChange={(e) => onChangeProfile({ ...profile, parentName: e.target.value })}
              placeholder="Contoh: H. Karso"
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#14532D] focus:outline-none dark:border-stone-700 dark:bg-[#0D100E] dark:text-[#F2EFE9] dark:focus:border-[#4ADE80]"
            />
          </div>
        )}

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleSave}
            disabled={!profile.name.trim()}
            className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#14532D] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-45 dark:bg-[#166534] dark:hover:bg-[#15803D] cursor-pointer disabled:cursor-not-allowed"
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{savedFeedback ? 'Tersimpan' : 'Simpan Nama'}</span>
          </button>
          {(profile.name || profile.parentName) && (
            <button
              type="button"
              onClick={() => onChangeProfile({ ...profile, name: '', parentName: '' })}
              className="min-h-[40px] rounded-lg border border-stone-300 px-3 py-2 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-200/60 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800 cursor-pointer"
            >
              Kosongkan
            </button>
          )}
        </div>
      </div>

      {savedProfiles.length > 0 && (
        <div className="mt-5 border-t border-stone-200 pt-4 dark:border-stone-800">
          <p className="text-xs font-medium text-stone-600 dark:text-stone-400">
            Daftar Tersimpan
          </p>
          <ul className="mt-2 divide-y divide-stone-200 dark:divide-stone-800">
            {savedProfiles.map((item, idx) => {
              const label =
                item.parentName && item.gender !== 'plural'
                  ? `${item.name} ${item.gender === 'female' ? 'binti' : 'bin'} ${item.parentName}`
                  : item.name;
              return (
                <li key={`${item.name}-${idx}`} className="flex items-center justify-between gap-2 py-2">
                  <button
                    type="button"
                    onClick={() => onChangeProfile(item)}
                    className="min-h-[36px] flex-1 truncate text-left text-xs font-medium text-[#1C1917] hover:text-[#14532D] dark:text-[#F2EFE9] dark:hover:text-[#86EFAC] cursor-pointer"
                  >
                    {label}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveSavedProfile(idx)}
                    aria-label={`Hapus ${label}`}
                    className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-stone-400 transition-colors hover:bg-stone-200/70 hover:text-red-700 dark:hover:bg-stone-800 dark:hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
