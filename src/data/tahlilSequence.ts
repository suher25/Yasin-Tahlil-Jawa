import type { TahlilSection } from '../types/liturgy';

export const TAHLIL_SECTIONS: TahlilSection[] = [
  {
    id: 'muawwidzat',
    indexLabel: '02. Al-Mu‘awwidzat & Pembuka Al-Baqarah',
    title: 'Surat-Surat Pendek & Awal Al-Baqarah',
    description:
      'Susunan surat pendek yang dibaca berurutan dengan kalimat tahlil dan takbir sebagai penyela di antara setiap surat.',
    items: [
      {
        id: 'al-ikhlas',
        title: 'Surat Al-Ikhlāṣ',
        role: 'bersama',
        repeatLabel: '3×',
        targetCount: 3,
        arabic:
          'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ قُلْ هُوَ اللّٰهُ اَحَدٌ ۝ اَللّٰهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُوْلَدْ ۝ وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ ۝',
        latin:
          'Bismillāhir-raḥmānir-raḥīm. Qul huwallāhu aḥad. Allāhuṣ-ṣamad. Lam yalid wa lam yūlad. Wa lam yakul lahū kufuwan aḥad.',
        translation:
          'Katakanlah (Muhammad): Dialah Allah Yang Maha Esa. Allah tempat bergantung segala sesuatu. Dia tidak beranak dan tidak pula diperanakkan, serta tidak ada sesuatu pun yang setara dengan-Nya.',
      },
      {
        id: 'tahlil-takbir-1',
        title: 'Tahlil & Takbir Penyela',
        role: 'bersama',
        repeatLabel: '1×',
        arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ',
        latin: 'Lā ilāha illallāhu wallāhu akbar, wa lillāhil-ḥamd.',
        translation: 'Tiada Tuhan selain Allah, Allah Mahabesar, dan segala puji hanya bagi Allah.',
      },
      {
        id: 'al-falaq',
        title: 'Surat Al-Falaq',
        role: 'bersama',
        repeatLabel: '1×',
        arabic:
          'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ قُلْ اَعُوْذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ اِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفّٰثٰتِ فِى الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ اِذَا حَسَدَ ۝',
        latin:
          'Bismillāhir-raḥmānir-raḥīm. Qul a‘ūdzu birabbil-falaq. Min syarri mā khalaq. Wa min syarri gāsiqin idzā waqab. Wa min syarrin-naffātsāti fil-‘uqad. Wa min syarri ḥāsidin idzā ḥasad.',
        translation:
          'Aku berlindung kepada Tuhan yang menguasai waktu subuh, dari kejahatan makhluk-Nya, kejahatan malam apabila gelap gulita, kejahatan tukang sihir pada buhul-buhulnya, serta kejahatan orang yang dengki apabila ia dengki.',
      },
      {
        id: 'tahlil-takbir-2',
        title: 'Tahlil & Takbir Penyela',
        role: 'bersama',
        repeatLabel: '1×',
        arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ',
        latin: 'Lā ilāha illallāhu wallāhu akbar, wa lillāhil-ḥamd.',
        translation: 'Tiada Tuhan selain Allah, Allah Mahabesar, dan segala puji hanya bagi Allah.',
      },
      {
        id: 'an-nas',
        title: 'Surat An-Nās',
        role: 'bersama',
        repeatLabel: '1×',
        arabic:
          'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ قُلْ اَعُوْذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ اِلٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِيْ يُوَسْوِسُ فِيْ صُدُوْرِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ ۝',
        latin:
          'Bismillāhir-raḥmānir-raḥīm. Qul a‘ūdzu birabbin-nās. Malikin-nās. Ilāhin-nās. Min syarril-waswāsil-khannās. Alladzī yuwaswisu fī ṣudūrin-nās. Minal-jinnati wan-nās.',
        translation:
          'Aku berlindung kepada Tuhan manusia, Raja manusia, Sembahan manusia, dari kejahatan bisikan setan yang bersembunyi, yang membisikkan keraguan ke dalam dada manusia, dari golongan jin maupun manusia.',
      },
      {
        id: 'tahlil-takbir-3',
        title: 'Tahlil & Takbir Penyela',
        role: 'bersama',
        repeatLabel: '1×',
        arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ وَلِلّٰهِ الْحَمْدُ',
        latin: 'Lā ilāha illallāhu wallāhu akbar, wa lillāhil-ḥamd.',
        translation: 'Tiada Tuhan selain Allah, Allah Mahabesar, dan segala puji hanya bagi Allah.',
      },
      {
        id: 'al-fatihah-tahlil',
        title: 'Surat Al-Fātiḥah',
        role: 'bersama',
        repeatLabel: '1×',
        arabic:
          'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ ۝ الرَّحْمٰنِ الرَّحِيْمِ ۝ مٰلِكِ يَوْمِ الدِّيْنِ ۝ اِيَّاكَ نَعْبُدُ وَاِيَّاكَ نَسْتَعِيْنُ ۝ اِهْدِنَا الصِّرَاطَ الْمُسْتَقِيْمَ ۝ صِرَاطَ الَّذِيْنَ اَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوْبِ عَلَيْهِمْ وَلَا الضَّاۤلِّيْنَ ۝ آمِيْنَ',
        latin:
          'Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-‘ālamīn. Ar-raḥmānir-raḥīm. Māliki yaumid-dīn. Iyyāka na‘budu wa iyyāka nasta‘īn. Ihdinaṣ-ṣirāṭal-mustaqīm. Ṣirāṭalladzīna an‘amta ‘alaihim gairil-magḍūbi ‘alaihim wa laḍ-ḍāllīn. Āmīn.',
        translation:
          'Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah Tuhan semesta alam. Hanya kepada-Mu kami menyembah dan memohon pertolongan. Tunjukilah kami jalan yang lurus.',
      },
      {
        id: 'al-baqarah-1-5',
        title: 'Awal Surat Al-Baqarah (Ayat 1–5)',
        role: 'bersama',
        repeatLabel: '1×',
        arabic:
          'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ الۤمّۤ ۝ ذٰلِكَ الْكِتٰبُ لَا رَيْبَ ۛ فِيْهِ ۛ هُدًى لِّلْمُتَّقِيْنَ ۝ الَّذِيْنَ يُؤْمِنُوْنَ بِالْغَيْبِ وَيُقِيْمُوْنَ الصَّلٰوةَ وَمِمَّا رَزَقْنٰهُمْ يُنْفِقُوْنَ ۝ وَالَّذِيْنَ يُؤْمِنُوْنَ بِمَآ اُنْزِلَ اِلَيْكَ وَمَآ اُنْزِلَ مِنْ قَبْلِكَ ۚ وَبِالْاٰخِرَةِ هُمْ يُوْقِنُوْنَ ۝ اُولٰۤىِٕكَ عَلٰى هُدًى مِّنْ رَّبِّهِمْ ۙ وَاُولٰۤىِٕكَ هُمُ الْمُفْلِحُوْنَ ۝',
        latin:
          'Bismillāhir-raḥmānir-raḥīm. Alif lām mīm. Dzālikal-kitābu lā raiba fīh, hudal lil-muttaqīn. Alladzīna yu’minūna bil-gaibi wa yuqīmūnaṣ-ṣalāta wa mimmā razaqnāhum yunfiqūn. Walladzīna yu’minūna bimā unzila ilaika wa mā unzila min qablik, wa bil-ākhirati hum yūqinūn. Ulā’ika ‘alā hudam mir rabbihim wa ulā’ika humul-mufliḥūn.',
        translation:
          'Alif Lām Mīm. Kitab (Al-Qur’an) ini tidak ada keraguan padanya, petunjuk bagi mereka yang bertakwa, yaitu mereka yang beriman kepada yang gaib, menegakkan salat, menginfakkan sebagian rezeki, serta meyakini akhirat. Mereka itulah orang-orang yang beruntung.',
      },
    ],
  },
  {
    id: 'ayat-kursi',
    indexLabel: '03. Ayat Tauhid, Ayat Kursi & Penutup Al-Baqarah',
    title: 'Ayat Kursi & Akhir Surat Al-Baqarah',
    description:
      'Rangkaian ayat pilihan tentang keesaan Allah, Ayat Kursi, dan doa penutup Surat Al-Baqarah beserta permohonan rahmat.',
    items: [
      {
        id: 'baqarah-163',
        title: 'Surat Al-Baqarah Ayat 163',
        role: 'bersama',
        arabic:
          'وَاِلٰهُكُمْ اِلٰهٌ وَّاحِدٌ ۚ لَآ اِلٰهَ اِلَّا هُوَ الرَّحْمٰنُ الرَّحِيْمُ',
        latin: 'Wa ilāhukum ilāhuw wāḥid, lā ilāha illā huwar-raḥmānur-raḥīm.',
        translation:
          'Dan Tuhan kamu adalah Tuhan Yang Maha Esa, tidak ada tuhan selain Dia, Yang Maha Pengasih lagi Maha Penyayang.',
      },
      {
        id: 'ayat-kursi-255',
        title: 'Ayat Kursi (Al-Baqarah: 255)',
        role: 'bersama',
        arabic:
          'اَللّٰهُ لَآ اِلٰهَ اِلَّا هُوَۚ اَلْحَيُّ الْقَيُّوْمُ ۚ لَا تَأْخُذُهٗ سِنَةٌ وَّلَا نَوْمٌۗ لَهٗ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِۗ مَنْ ذَا الَّذِيْ يَشْفَعُ عِنْدَهٗٓ اِلَّا بِاِذْنِهٖۗ يَعْلَمُ مَا بَيْنَ اَيْدِيْهِمْ وَمَا خَلْفَهُمْۚ وَلَا يُحِيْطُوْنَ بِشَيْءٍ مِّنْ عِلْمِهٖٓ اِلَّا بِمَا شَاۤءَۚ وَسِعَ كُرْسِيُّهُ السَّمٰوٰتِ وَالْاَرْضَۚ وَلَا يَـُٔوْدُهٗ حِفْظُهُمَاۚ وَهُوَ الْعَلِيُّ الْعَظِيْمُ',
        latin:
          'Allāhu lā ilāha illā huw, al-ḥayyul-qayyūm, lā ta’khudzuhū sinatuw wa lā naum, lahū mā fis-samāwāti wa mā fil-arḍ, man dzal-ladzī yasyfa‘u ‘indahū illā bi’idznih, ya‘lamu mā baina aidīhim wa mā khalfahum, wa lā yuḥīṭūna bisyai’im min ‘ilmihī illā bimā syā’, wasi‘a kursiyyuhus-samāwāti wal-arḍ, wa lā ya’ūduhū ḥifẓuhumā, wa huwal-‘aliyyul-‘aẓīm.',
        translation:
          'Allah, tidak ada tuhan selain Dia Yang Mahahidup lagi terus-menerus mengurus makhluk-Nya. Tidak mengantuk dan tidak tidur. Milik-Nya segala yang di langit dan di bumi. Kursi-Nya meliputi langit dan bumi, dan Dia tidak merasa berat memelihara keduanya. Dialah Yang Mahatinggi lagi Mahabesar.',
      },
      {
        id: 'baqarah-284-286',
        title: 'Akhir Surat Al-Baqarah (Ayat 284–286)',
        role: 'bersama',
        arabic:
          'لِلّٰهِ مَا فِى السَّمٰوٰتِ وَمَا فِى الْاَرْضِۗ وَاِنْ تُبْدُوْا مَا فِيْٓ اَنْفُسِكُمْ اَوْ تُخْفُوْهُ يُحَاسِبْكُمْ بِهِ اللّٰهُۗ فَيَغْفِرُ لِمَنْ يَّشَاۤءُ وَيُعَذِّبُ مَنْ يَّشَاۤءُۗ وَاللّٰهُ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ ۝ اٰمَنَ الرَّسُوْلُ بِمَآ اُنْزِلَ اِلَيْهِ مِنْ رَّبِّهٖ وَالْمُؤْمِنُوْنَۗ كُلٌّ اٰمَنَ بِاللّٰهِ وَمَلٰۤىِٕكَتِهٖ وَكُتُبِهٖ وَرُسُلِهٖۗ لَا نُفَرِّقُ بَيْنَ اَحَدٍ مِّنْ رُّسُلِهٖۗ وَقَالُوْا سَمِعْنَا وَاَطَعْنَا غُفْرَانَكَ رَبَّنَا وَاِلَيْكَ الْمَصِيْرُ ۝ لَا يُكَلِّفُ اللّٰهُ نَفْسًا اِلَّا وُسْعَهَاۗ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْۗ رَبَّنَا لَا تُؤَاخِذْنَآ اِنْ نَّسِيْنَآ اَوْ اَخْطَأْنَاۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَآ اِصْرًا كَمَا حَمَلْتَهٗ عَلَى الَّذِيْنَ مِنْ قَبْلِنَاۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهٖۚ وَاعْفُ عَنَّاۗ وَاغْفِرْ لَنَاۗ وَارْحَمْنَاۗ اَنْتَ مَوْلٰىنَا فَانْصُرْنَا عَلَى الْقَوْمِ الْكٰفِرِيْنَ ࣖ',
        latin:
          'Lillāhi mā fis-samāwāti wa mā fil-arḍ, wa in tubdū mā fī anfusikum au tukhfūhu yuḥāsibkum bihillāh, fayagfiru limay yasyā’u wa yu‘adzdzibu may yasyā’, wallāhu ‘alā kulli syai’in qadīr. Āmanar-rasūlu bimā unzila ilaihi mir rabbihī wal-mu’minūn, kullun āmana billāhi wa malā’ikatihī wa kutubihī wa rusulih, lā nufarriqu baina aḥadim mir rusulih, wa qālū sami‘nā wa aṭa‘nā gufrānaka rabbanā wa ilaikal-maṣīr. Lā yukallifullāhu nafsan illā wus‘ahā, lahā mā kasabat wa ‘alaihā maktasabat, rabbanā lā tu’ākhidznā in nasīnā au akhṭa’nā, rabbanā wa lā taḥmil ‘alainā iṣran kamā ḥamaltahū ‘alal-ladzīna min qablinā, rabbanā wa lā tuḥammilnā mā lā ṭāqata lanā bih, wa‘fu ‘annā wagfir lanā warḥamnā, anta maulānā fanṣurnā ‘alal-qaumil-kāfirīn.',
        translation:
          'Milik Allah segala yang di langit dan di bumi. Rasul dan orang-orang beriman telah beriman kepada Allah, malaikat-Nya, kitab-kitab-Nya, dan rasul-rasul-Nya. Allah tidak membebani seseorang melainkan sesuai kesanggupannya. Ya Tuhan kami, janganlah Engkau hukum kami jika kami lupa atau bersalah, maafkanlah kami, ampunilah kami, dan rahmatilah kami.',
      },
      {
        id: 'irhamna-7x',
        title: 'Permohonan Rahmat (Irḥamnā)',
        role: 'bersama',
        repeatLabel: '7×',
        targetCount: 7,
        arabic: 'اِرْحَمْنَا يَا أَرْحَمَ الرَّاحِمِينَ',
        latin: 'Irḥamnā yā arḥamar-rāḥimīn.',
        translation: 'Rahmatilah kami, wahai Dzat Yang Maha Penyayang di antara para penyayang.',
      },
      {
        id: 'hud-ahzab',
        title: 'Doa Rahmat & Penyucian Ahlul Bait (Hud: 73 & Al-Ahzab: 33)',
        role: 'bersama',
        arabic:
          'رَحْمَتُ اللّٰهِ وَبَرَكَاتُهُ عَلَيْكُمْ أَهْلَ الْبَيْتِ إِنَّهُ حَمِيدٌ مَجِيدٌ ۝ إِنَّمَا يُرِيدُ اللّٰهُ لِيُذْهِبَ عَنْكُمُ الرِّجْسَ أَهْلَ الْبَيْتِ وَيُطَهِّرَكُمْ تَطْهِيرًا',
        latin:
          'Raḥmatullāhi wa barakātuhū ‘alaikum ahlal-baiti innahū ḥamīdum majīd. Innamā yurīdullāhu liyudzhiba ‘ankumur-rijsa ahlal-baiti wa yuṭahhirakum taṭhīrā.',
        translation:
          'Rahmat Allah dan keberkahan-Nya tercurah kepada kalian, wahai ahlul bait. Sesungguhnya Allah Maha Terpuji lagi Maha Pemurah. Sesungguhnya Allah bermaksud hendak menghilangkan dosa dari kalian dan menyucikan kalian sebersih-bersihnya.',
      },
    ],
  },
  {
    id: 'sholawat-istighfar',
    indexLabel: '04. Sholawat Nabi & Istighfar',
    title: 'Sholawat Nabi & Pembuka Dzikir',
    description:
      'Bacaan sholawat yang menjadi ciri khas tahlilan di tanah Jawa sebelum memasuki inti dzikir kalimat tauhid.',
    items: [
      {
        id: 'ahzab-56',
        title: 'Perintah Bersholawat (Al-Ahzab: 56)',
        role: 'imam',
        arabic:
          'إِنَّ اللّٰهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا',
        latin:
          'Innallāha wa malā’ikatahū yuṣallūna ‘alan-nabī, yā ayyuhal-ladzīna āmanū ṣallū ‘alaihi wa sallimū taslīmā.',
        translation:
          'Sesungguhnya Allah dan para malaikat-Nya bersholawat untuk Nabi. Wahai orang-orang yang beriman, bersholawatlah kamu untuk Nabi dan ucapkanlah salam dengan penuh penghormatan.',
      },
      {
        id: 'sholawat-asadi',
        title: 'Sholawat As‘adi Makhlūqātika (Nūr, Syams, Badr)',
        role: 'bersama',
        repeatLabel: '3×',
        targetCount: 3,
        arabic:
          'اَللّٰهُمَّ صَلِّ أَفْضَلَ الصَّلَاةِ عَلَى أَسْعَدِ مَخْلُوقَاتِكَ نُورِ الْهُدَى (٢× شَمْسِ الضُّحَى / ٣× بَدْرِ الدُّجَى) سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ، عَدَدَ مَعْلُومَاتِكَ وَمِدَادَ كَلِمَاتِكَ كُلَّمَا ذَكَرَكَ الذَّاكِرُونَ وَغَفَلَ عَنْ ذِكْرِكَ الْغَافِلُونَ',
        latin:
          'Allāhumma ṣalli afḍalaṣ-ṣalāti ‘alā as‘adi makhlūqātika nūril-hudā (2× syamsiḍ-ḍuḥā / 3× badrid-dujā) sayyidinā Muḥammadin wa ‘alā āli sayyidinā Muḥammad, ‘adada ma‘lūmātika wa midāda kalimātika kullamā dzakarakadz-dzākirūna wa gafala ‘an dzikrikal-gāfilūn.',
        translation:
          'Ya Allah, limpahkanlah sholawat terbaik kepada makhluk-Mu yang paling mulia, cahaya petunjuk (matahari waktu duha / bulan purnama di kegelapan), junjungan kami Nabi Muhammad dan keluarganya, sebanyak pengetahuan-Mu dan tinta kalimat-Mu setiap kali orang-orang berdzikir mengingat-Mu atau lalai dari mengingat-Mu.',
        note: 'Pada putaran pertama dibaca “nūril-hudā”, putaran kedua “syamsiḍ-ḍuḥā”, dan putaran ketiga “badrid-dujā”.',
      },
      {
        id: 'ridha-sahabat',
        title: 'Salam untuk Para Sahabat & Hasbunallāh',
        role: 'bersama',
        arabic:
          'وَسَلِّمْ وَرَضِيَ اللّٰهُ تَبَارَكَ وَتَعَالَى عَنْ سَادَاتِنَا أَصْحَابِ رَسُولِ اللّٰهِ أَجْمَعِينَ ۝ حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيلُ نِعْمَ الْمَوْلَى وَنِعْمَ النَّصِيرُ ۝ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ',
        latin:
          'Wa sallim wa raḍiyallāhu tabāraka wa ta‘ālā ‘an sādātinā aṣḥābi rasūlillāhi ajma‘īn. Ḥasbunallāhu wa ni‘mal-wakīl, ni‘mal-maulā wa ni‘man-naṣīr. Wa lā ḥaula wa lā quwwata illā billāhil-‘aliyyil-‘aẓīm.',
        translation:
          'Semoga Allah melimpahkan salam dan rida kepada para sahabat Rasulullah seluruhnya. Cukuplah Allah menjadi penolong kami dan sebaik-baik pelindung. Tiada daya dan upaya melainkan dengan pertolongan Allah Yang Mahatinggi lagi Mahaagung.',
      },
      {
        id: 'istighfar-3x',
        title: 'Istighfar',
        role: 'bersama',
        repeatLabel: '3×',
        targetCount: 3,
        arabic: 'أَسْتَغْفِرُ اللّٰهَ الْعَظِيمَ',
        latin: 'Astaghfirullāhal-‘aẓīm.',
        translation: 'Aku memohon ampun kepada Allah Yang Mahaagung.',
      },
    ],
  },
  {
    id: 'dzikir-tahlil',
    indexLabel: '05. Inti Dzikir Tahlil & Tasbih',
    title: 'Kalimat Tahlil (Lā ilāha illallāh)',
    description:
      'Puncak bacaan tahlilan. Imam memimpin kalimat pembuka afdhaludz-dzikri, lalu jamaah membaca tahlil bersama-sama (lazimnya 33× atau 100×).',
    items: [
      {
        id: 'afdhaludz-dzikri',
        title: 'Afḍaludz-Dzikri (Pengantar Tahlil)',
        role: 'imam',
        arabic:
          'أَفْضَلُ الذِّكْرِ فَاعْلَمْ أَنَّهُ لَا إِلٰهَ إِلَّا اللّٰهُ حَيٌّ مَوْجُودٌ ۝ لَا إِلٰهَ إِلَّا اللّٰهُ حَيٌّ بَاقٍ ۝ لَا إِلٰهَ إِلَّا اللّٰهُ حَيٌّ مَعْبُودٌ',
        latin:
          'Afḍaludz-dzikri fa‘lam annahū: Lā ilāha illallāhu ḥayyum maujūd. Lā ilāha illallāhu ḥayyum bāq. Lā ilāha illallāhu ḥayyum ma‘būd.',
        translation:
          'Ketahuilah bahwa sebaik-baik dzikir adalah kalimat: Tiada Tuhan selain Allah yang Mahahidup lagi Maha Ada; Tiada Tuhan selain Allah yang Mahahidup lagi Kekal; Tiada Tuhan selain Allah yang Mahahidup lagi Maha Disembah.',
      },
      {
        id: 'tahlil-utama',
        title: 'Bacaan Tahlil Utama',
        role: 'bersama',
        repeatLabel: '33× / 100×',
        targetCount: 33,
        arabic: 'لَا إِلٰهَ إِلَّا اللّٰهُ',
        latin: 'Lā ilāha illallāh.',
        translation: 'Tiada Tuhan selain Allah.',
        note: 'Gunakan penghitung tasbih di bawah bacaan ini untuk memantau hitungan 33× atau 100× saat memimpin atau mengikuti tahlilan.',
      },
      {
        id: 'kalimat-tauhid',
        title: 'Penutup Kalimat Tauhid',
        role: 'bersama',
        arabic:
          'لَا إِلٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ، كَلِمَةُ حَقٍّ عَلَيْهَا نَحْيَا وَعَلَيْهَا نَمُوتُ وَبِهَا نُبْعَثُ إِنْ شَاءَ اللّٰهُ مِنَ الْآمِنِينَ',
        latin:
          'Lā ilāha illallāhu Muḥammadur-rasūlullāhi ṣallallāhu ‘alaihi wa sallam, kalimatu ḥaqqin ‘alaihā naḥyā wa ‘alaihā namūtu wa bihā nub‘atsu in syā’allāhu minal-āminīn.',
        translation:
          'Tiada Tuhan selain Allah, Nabi Muhammad adalah utusan Allah. Kalimat kebenaran yang dengannya kami hidup, dengannya kami wafat, dan dengannya pula kami dibangkitkan termasuk golongan orang-orang yang aman, insya Allah.',
      },
      {
        id: 'sholawat-tahlil',
        title: 'Sholawat Setelah Tahlil',
        role: 'bersama',
        repeatLabel: '2× + Penutup',
        targetCount: 3,
        arabic:
          'اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ، اَللّٰهُمَّ صَلِّ عَلَيْهِ وَسَلِّمْ ۝ اَللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ، يَا رَبِّ صَلِّ عَلَيْهِ وَسَلِّمْ',
        latin:
          'Allāhumma ṣalli ‘alā Muḥammad, Allāhumma ṣalli ‘alaihi wa sallim (2×). Allāhumma ṣalli ‘alā Muḥammad, yā rabbi ṣalli ‘alaihi wa sallim.',
        translation:
          'Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad, limpahkanlah rahmat dan salam kesejahteraan kepadanya.',
      },
      {
        id: 'tasbih-subhanallah',
        title: 'Tasbih Penyucian',
        role: 'bersama',
        repeatLabel: '33× / 3×',
        targetCount: 33,
        arabic: 'سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ، سُبْحَانَ اللّٰهِ الْعَظِيمِ',
        latin: 'Subḥānallāhi wa biḥamdihī, subḥānallāhil-‘aẓīm.',
        translation: 'Mahasuci Allah dengan segala puji bagi-Nya, Mahasuci Allah Yang Mahaagung.',
      },
      {
        id: 'sholawat-habibika',
        title: 'Sholawat Penutup Dzikir',
        role: 'bersama',
        repeatLabel: '3×',
        targetCount: 3,
        arabic:
          'اَللّٰهُمَّ صَلِّ عَلَى حَبِيبِكَ سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ وَبَارِكْ وَسَلِّمْ أَجْمَعِينَ',
        latin:
          'Allāhumma ṣalli ‘alā ḥabībika sayyidinā Muḥammadin wa ‘alā ālihī wa ṣaḥbihī wa bārik wa sallim ajma‘īn.',
        translation:
          'Ya Allah, limpahkanlah rahmat, keberkahan, dan keselamatan kepada kekasih-Mu junjungan kami Nabi Muhammad, keluarga, dan para sahabat beliau seluruhnya.',
      },
      {
        id: 'fatihah-sebelum-doa',
        title: 'Al-Fātiḥah Sebelum Doa Tahlil',
        role: 'imam',
        repeatLabel: '1×',
        arabic:
          'أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيمِ ۝ بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ ۝ اَلْحَمْدُ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ ... (الْفَاتِحَةُ)',
        latin:
          'A‘ūdzu billāhi minasy-syaiṭānir-rajīm. Bismillāhir-raḥmānir-raḥīm. Al-ḥamdu lillāhi rabbil-‘ālamīn... (membaca Surat Al-Fatihah hingga selesai).',
        translation:
          'Imam mengajak jamaah membaca Surat Al-Fatihah bersama-sama sebagai pengantar menuju Doa Tahlil & Doa Arwah.',
      },
    ],
  },
];
