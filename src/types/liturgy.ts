export type GenderTarget = 'male' | 'female' | 'plural';

export interface AlmarhumProfile {
  name: string;
  parentName: string;
  gender: GenderTarget;
}

export interface YasinVerse {
  number: number;
  arabic: string;
  latin: string;
  translation: string;
}

export interface TahlilReadingItem {
  id: string;
  title: string;
  subtitle?: string;
  repeatLabel?: string;
  targetCount?: number;
  role?: 'imam' | 'jamaah' | 'bersama';
  arabic: string;
  latin: string;
  translation: string;
  note?: string;
  /** Optional variant overrides when targeting male/female/plural almarhum */
  arabicFemale?: string;
  latinFemale?: string;
  translationFemale?: string;
  arabicPlural?: string;
  latinPlural?: string;
  translationPlural?: string;
}

export interface TahlilSection {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  items: TahlilReadingItem[];
}

export interface ReadingPreferences {
  showLatin: boolean;
  showTranslation: boolean;
  arabicScale: 'normal' | 'large' | 'xlarge';
  theme: 'light' | 'dark';
}
