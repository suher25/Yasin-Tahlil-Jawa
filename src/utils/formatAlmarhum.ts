import type { AlmarhumProfile, TahlilReadingItem } from '../types/liturgy';

export function resolveTahlilItemText(
  item: TahlilReadingItem,
  profile: AlmarhumProfile
): { arabic: string; latin: string; translation: string } {
  const { gender, name, parentName } = profile;

  let rawArabic = item.arabic;
  let rawLatin = item.latin;
  let rawTranslation = item.translation;

  if (gender === 'female') {
    rawArabic = item.arabicFemale ?? item.arabic;
    rawLatin = item.latinFemale ?? item.latin;
    rawTranslation = item.translationFemale ?? item.translation;
  } else if (gender === 'plural') {
    rawArabic = item.arabicPlural ?? item.arabic;
    rawLatin = item.latinPlural ?? item.latin;
    rawTranslation = item.translationPlural ?? item.translation;
  }

  const trimmedName = name.trim();
  const trimmedParent = parentName.trim();

  let displayLatin = '';
  let displayArabic = '';

  if (trimmedName) {
    const connector = gender === 'female' ? 'binti' : gender === 'male' ? 'bin' : '';
    const prefix =
      gender === 'female'
        ? 'Almarhumah '
        : gender === 'male'
          ? 'Almarhum '
          : '';
    displayLatin = trimmedParent && connector
      ? `${prefix}${trimmedName} ${connector} ${trimmedParent}`
      : `${prefix}${trimmedName}`;
    displayArabic = displayLatin;
  } else {
    if (gender === 'female') {
      displayLatin = 'Almarhumah (sebut nama) binti (nama ayah)';
      displayArabic = 'فُلَانَةَ بِنْتِ فُلَانٍ';
    } else if (gender === 'plural') {
      displayLatin = 'para ahli kubur keluarga yang didoakan';
      displayArabic = 'مَنْ نَوَيْنَا لَهُمْ';
    } else {
      displayLatin = 'Almarhum (sebut nama) bin (nama ayah)';
      displayArabic = 'فُلَانٍ بْنِ فُلَانٍ';
    }
  }

  return {
    arabic: rawArabic.replace(/\{ALMARHUM_AR\}/g, displayArabic),
    latin: rawLatin.replace(/\{ALMARHUM_LATIN\}/g, displayLatin),
    translation: rawTranslation.replace(/\{ALMARHUM_LATIN\}/g, displayLatin),
  };
}
