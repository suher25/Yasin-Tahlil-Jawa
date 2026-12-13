import type { TahlilSection } from '../types/liturgy';

export const DOA_TAHLIL_SECTION: TahlilSection = {
  id: 'doa-tahlil',
  indexLabel: '06. Doa Tahlil & Doa Arwah',
  title: 'Doa Tahlil Lengkap (Tradisi Jawa)',
  description:
    'Doa penutup majelis tahlilan untuk memohonkan rahmat, ampunan, dan kelapangan kubur bagi almarhum/almarhumah serta seluruh ahli kubur kaum muslimin.',
  items: [
    {
      id: 'doa-pembuka',
      title: 'Pembuka Doa (Hamdalah & Sholawat)',
      role: 'imam',
      arabic:
        'أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۝ بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ اَلْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ حَمْدَ الشَّاكِرِينَ حَمْدَ النَّاعِمِينَ حَمْدًا يُوَافِي نِعَمَهُ وَيُكَافِئُ مَزِيدَهُ، يَا رَبَّنَا لَكَ الْحَمْدُ كَمَا يَنْبَغِي لِجَلَالِ وَجْهِكَ وَعَظِيمِ سُلْطَانِكَ ۝ اَللّٰهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ',
      latin:
        'A‘ūdzu billāhi minasy-syaiṭānir-rajīm. Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-‘ālamīn, ḥamdasy-syākirīna ḥamdan-nā‘imīn, ḥamday yuwāfī ni‘amahū wa yukāfi’u mazīdah, yā rabbanā lakal-ḥamdu kamā yambagī lijalāli wajhika wa ‘aẓīmi sulṭānik. Allāhumma ṣalli wa sallim ‘alā sayyidinā Muḥammadin wa ‘alā āli sayyidinā Muḥammad.',
      translation:
        'Segala puji bagi Allah Tuhan semesta alam dengan pujian orang-orang yang bersyukur dan mendapat nikmat, pujian yang sepadan dengan nikmat-nikmat-Nya. Ya Allah, limpahkanlah sholawat dan salam kepada junjungan kami Nabi Muhammad dan keluarganya.',
    },
    {
      id: 'doa-hadiah-pahala',
      title: 'Doa Penyampaian Pahala Bacaan',
      role: 'imam',
      arabic:
        'اَللّٰهُمَّ تَقَبَّلْ وَأَوْصِلْ ثَوَابَ مَا قَرَأْنَاهُ مِنَ الْقُرْآنِ الْعَظِيمِ وَمَا هَلَّلْنَا وَمَا سَبَّحْنَا وَمَا اسْتَغْفَرْنَا وَمَا صَلَّيْنَا عَلَى سَيِّدِنَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ هَدِيَّةً وَاصِلَةً وَرَحْمَةً نَازِلَةً وَبَرَكَةً شَامِلَةً إِلَى حَضْرَةِ حَبِيبِنَا وَشَفِيعِنَا وَقُرَّةِ أَعْيُنِنَا سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ',
      latin:
        'Allāhumma taqabbal wa auṣil tsawāba mā qara’nāhu minal-qur’ānil-‘aẓīmi wa mā hallalnā wa mā sabbaḥnā wa mastagfarnā wa mā ṣallainā ‘alā sayyidinā Muḥammadin ṣallallāhu ‘alaihi wa sallama hadiyyatan wāṣilatan wa raḥmatan nāzilatan wa barakatan syāmilatan ilā ḥaḍrati ḥabībinā wa syafī‘inā wa qurrati a‘yuninā sayyidinā wa maulānā Muḥammadin ṣallallāhu ‘alaihi wa sallam.',
      translation:
        'Ya Allah, terimalah dan sampaikanlah pahala bacaan Al-Qur’an, tahlil, tasbih, istighfar, dan sholawat yang telah kami baca sebagai hadiah yang sampai, rahmat yang turun, dan berkah yang meliputi kepada junjungan kami Nabi Muhammad SAW.',
    },
    {
      id: 'doa-arwah-ahli-kubur',
      title: 'Doa Khusus untuk Almarhum / Almarhumah & Ahli Kubur',
      role: 'imam',
      arabic:
        'ثُمَّ إِلَى أَرْوَاحِ جَمِيعِ أَهْلِ الْقُبُورِ مِنَ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ، وَخُصُوصًا إِلَى رُوحِ {ALMARHUM_AR} ۝ اَللّٰهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ، وَأَكْرِمْ نُزُلَهُ، وَوَسِّعْ مَدْخَلَهُ، وَاغْسِلْهُ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِ مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، وَاجْعَلْ قَبْرَهُ رَوْضَةً مِنْ رِيَاضِ الْجِنَانِ، وَلَا تَجْعَلْ قَبْرَهُ حُفْرَةً مِنْ حُفَرِ النِّيرَانِ',
      arabicFemale:
        'ثُمَّ إِلَى أَرْوَاحِ جَمِيعِ أَهْلِ الْقُبُورِ مِنَ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ، وَخُصُوصًا إِلَى رُوحِ {ALMARHUM_AR} ۝ اَللّٰهُمَّ اغْفِرْ لَهَا وَارْحَمْهَا وَعَافِهَا وَاعْفُ عَنْهَا، وَأَكْرِمْ نُزُلَهَا، وَوَسِّعْ مَدْخَلَهَا، وَاغْسِلْهَا بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهَا مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، وَاجْعَلْ قَبْرَهَا رَوْضَةً مِنْ رِيَاضِ الْجِنَانِ، وَلَا تَجْعَلْ قَبْرَهَا حُفْرَةً مِنْ حُفَرِ النِّيرَانِ',
      arabicPlural:
        'ثُمَّ إِلَى أَرْوَاحِ جَمِيعِ أَهْلِ الْقُبُورِ مِنَ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ، وَخُصُوصًا إِلَى أَرْوَاحِ {ALMARHUM_AR} ۝ اَللّٰهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ وَعَافِهِمْ وَاعْفُ عَنْهُمْ، وَأَكْرِمْ نُزُلَهُمْ، وَوَسِّعْ مَدْخَلَهُمْ، وَاغْسِلْهُمْ بِالْمَاءِ وَالثَّلْجِ وَالْبَرَدِ، وَنَقِّهِمْ مِنَ الْخَطَايَا كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ، وَاجْعَلْ قُبُورَهُمْ رَوْضَةً مِنْ رِيَاضِ الْجِنَانِ، وَلَا تَجْعَلْ قُبُورَهُمْ حُفْرَةً مِنْ حُفَرِ النِّيرَانِ',
      latin:
        'Tsumma ilā arwāḥi jamī‘i ahlil-qubūri minal-muslimīna wal-muslimāt, wa khuṣūṣan ilā rūḥi {ALMARHUM_LATIN}. Allāhummagfir lahū warḥamhu wa ‘āfihī wa‘fu ‘anhu, wa akrim nuzulahū, wa wassi‘ madkhalahū, wagsilhu bil-mā’i wats-tsalji wal-barad, wa naqqihī minal-khaṭāyā kamā yunaqqaṭs-tsaubul-abyaḍu minad-danas, waj‘al qabrahū rauḍatan min riyāḍil-jinān, wa lā taj‘al qabrahū ḥufratan min ḥufarin-nīrān.',
      latinFemale:
        'Tsumma ilā arwāḥi jamī‘i ahlil-qubūri minal-muslimīna wal-muslimāt, wa khuṣūṣan ilā rūḥi {ALMARHUM_LATIN}. Allāhummagfir lahā warḥamhā wa ‘āfihā wa‘fu ‘anhā, wa akrim nuzulahā, wa wassi‘ madkhalahā, wagsilhā bil-mā’i wats-tsalji wal-barad, wa naqqihā minal-khaṭāyā kamā yunaqqaṭs-tsaubul-abyaḍu minad-danas, waj‘al qabrahā rauḍatan min riyāḍil-jinān, wa lā taj‘al qabrahā ḥufratan min ḥufarin-nīrān.',
      latinPlural:
        'Tsumma ilā arwāḥi jamī‘i ahlil-qubūri minal-muslimīna wal-muslimāt, wa khuṣūṣan ilā arwāḥi {ALMARHUM_LATIN}. Allāhummagfir lahum warḥamhum wa ‘āfihim wa‘fu ‘anhum, wa akrim nuzulahum, wa wassi‘ madkhalahum, wagsilhum bil-mā’i wats-tsalji wal-barad, wa naqqihim minal-khaṭāyā kamā yunaqqaṭs-tsaubul-abyaḍu minad-danas, waj‘al qubūrahum rauḍatan min riyāḍil-jinān, wa lā taj‘al qubūrahum ḥufratan min ḥufarin-nīrān.',
      translation:
        'Kemudian sampaikanlah pahala tersebut kepada arwah kaum muslimin dan muslimat, khususnya teruntuk {ALMARHUM_LATIN}. Ya Allah, ampunilah beliau, rahmatilah beliau, sejahterakanlah dan maafkanlah kesalahannya, muliakanlah tempat kembalinya, lapangkanlah kuburnya, bersihkanlah dari segala dosa, dan jadikanlah kuburnya taman di antara taman-taman surga.',
      translationFemale:
        'Kemudian sampaikanlah pahala tersebut kepada arwah kaum muslimin dan muslimat, khususnya teruntuk {ALMARHUM_LATIN}. Ya Allah, ampunilah beliau, rahmatilah beliau, sejahterakanlah dan maafkanlah kesalahannya, muliakanlah tempat kembalinya, lapangkanlah kuburnya, bersihkanlah dari segala dosa, dan jadikanlah kuburnya taman di antara taman-taman surga.',
      translationPlural:
        'Kemudian sampaikanlah pahala tersebut kepada arwah kaum muslimin dan muslimat, khususnya teruntuk {ALMARHUM_LATIN}. Ya Allah, ampunilah mereka, rahmatilah mereka, muliakanlah tempat kembali mereka, lapangkanlah kubur mereka, dan jadikanlah kubur mereka taman di antara taman-taman surga.',
    },
    {
      id: 'doa-rahmat-ampunan',
      title: 'Doa Kelapangan Kubur & Keselamatan Dunia Akhirat',
      role: 'imam',
      arabic:
        'اَللّٰهُمَّ أَنْزِلِ الرَّحْمَةَ وَالْمَغْفِرَةَ عَلَى أَهْلِ الْقُبُورِ مِنْ أَهْلِ لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ ۝ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ ۝ سُبْحَانَ رَبِّكَ رَبِّ الْعِزَّةِ عَمَّا يَصِفُونَ وَسَلَامٌ عَلَى الْمُرْسَلِينَ وَالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ ۝ الْفَاتِحَةُ',
      latin:
        'Allāhumma anzilir-raḥmata wal-magfirata ‘alā ahlil-qubūri min ahli lā ilāha illallāhu Muḥammadur-rasūlullāh. Rabbanā ātinā fid-dunyā ḥasanatan wa fil-ākhirati ḥasanatan wa qinā ‘adzāban-nār. Subḥāna rabbika rabbil-‘izzati ‘ammā yaṣifūn, wa salāmun ‘alal-mursalīn, wal-ḥamdu lillāhi rabbil-‘ālamīn. Al-Fātiḥah.',
      translation:
        'Ya Allah, turunkanlah rahmat dan ampunan kepada para ahli kubur yang mengucapkan Lā ilāha illallāh Muhammadur-rasūlullāh. Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat serta lindungilah kami dari siksa neraka. Mahasuci Tuhanmu Pemilik kemuliaan, kesejahteraan bagi para rasul, dan segala puji bagi Allah Tuhan semesta alam. Al-Fatihah.',
    },
  ],
};
