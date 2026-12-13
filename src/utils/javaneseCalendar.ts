const HARI = ['Ahad', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'] as const;
const PASARAN = ['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon'] as const;

const BULAN_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const;

// Anchor: 17 Agustus 1945 adalah hari Jumat Legi
const ANCHOR_UTC_MS = Date.UTC(1945, 7, 17);
const MS_PER_DAY = 86_400_000;

export interface JavaneseDateInfo {
  isoDate: string;
  hari: string;
  pasaran: string;
  weton: string;
  formattedDate: string;
}

export interface SelamatanMilestone {
  key: string;
  name: string;
  javaneseName: string;
  offsetDays: number;
  dateInfo: JavaneseDateInfo;
  description: string;
}

export function getJavaneseDateInfo(dateStr: string): JavaneseDateInfo {
  const [year, month, day] = dateStr.split('-').map(Number);
  const targetUtcMs = Date.UTC(year, month - 1, day);
  const diffDays = Math.round((targetUtcMs - ANCHOR_UTC_MS) / MS_PER_DAY);

  // Anchor is Jumat (index 5 in HARI) and Legi (index 0 in PASARAN)
  const hariIdx = (((5 + diffDays) % 7) + 7) % 7;
  const pasaranIdx = ((diffDays % 5) + 5) % 5;

  const hari = HARI[hariIdx];
  const pasaran = PASARAN[pasaranIdx];

  return {
    isoDate: dateStr,
    hari,
    pasaran,
    weton: `${hari} ${pasaran}`,
    formattedDate: `${day} ${BULAN_ID[month - 1]} ${year}`,
  };
}

export function addDaysToIsoDate(dateStr: string, days: number): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const target = new Date(Date.UTC(year, month - 1, day + days));
  const y = target.getUTCFullYear();
  const m = String(target.getUTCMonth() + 1).padStart(2, '0');
  const d = String(target.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateSelamatanMilestones(deathDateIso: string): SelamatanMilestone[] {
  if (!deathDateIso || !/^\d{4}-\d{2}-\d{2}$/.test(deathDateIso)) {
    return [];
  }

  // Dalam tradisi hitungan selamatan Jawa, hari wafat (geblak) dihitung sebagai hari ke-1.
  // Maka 3 hari = +2 hari kalender, 7 hari = +6 hari, 40 hari = +39 hari, dst.
  const definitions = [
    {
      key: 'geblak',
      name: 'Geblak (Hari Wafat)',
      javaneseName: 'Dino Kapisan',
      dayCount: 1,
      description: 'Tahlilan malam pertama setelah pemakaman.',
    },
    {
      key: 'telung_dino',
      name: '3 Hari',
      javaneseName: 'Nelung Dino',
      dayCount: 3,
      description: 'Selamatan hari ketiga sejak wafat.',
    },
    {
      key: 'pitung_dino',
      name: '7 Hari',
      javaneseName: 'Mitung Dino',
      dayCount: 7,
      description: 'Tahlilan malam ketujuh (biasanya tujuh malam berturut-turut selesai di sini).',
    },
    {
      key: 'patang_puluh',
      name: '40 Hari',
      javaneseName: 'Matang Puluh Dino',
      dayCount: 40,
      description: 'Selamatan empat puluh hari.',
    },
    {
      key: 'nyatus',
      name: '100 Hari',
      javaneseName: 'Nyatus Dino',
      dayCount: 100,
      description: 'Selamatan seratus hari.',
    },
    {
      key: 'pendak_pisan',
      name: '1 Tahun (Hijriah / 354 Hari)',
      javaneseName: 'Pendak Pisan',
      dayCount: 354,
      description: 'Peringatan setahun pertama menurut hitungan tahun Jawa/Hijriah (354 hari).',
    },
    {
      key: 'pendak_pindo',
      name: '2 Tahun (Hijriah / 708 Hari)',
      javaneseName: 'Pendak Pindo',
      dayCount: 708,
      description: 'Peringatan dua tahun menurut hitungan tahun Jawa/Hijriah (708 hari).',
    },
    {
      key: 'nyewu',
      name: '1000 Hari',
      javaneseName: 'Nyewu Dino',
      dayCount: 1000,
      description: 'Selamatan seribu hari (puncak rangkaian haul awal dalam tradisi Jawa).',
    },
  ];

  return definitions.map((def) => {
    const offset = def.dayCount - 1;
    const iso = addDaysToIsoDate(deathDateIso, offset);
    return {
      key: def.key,
      name: def.name,
      javaneseName: def.javaneseName,
      offsetDays: def.dayCount,
      dateInfo: getJavaneseDateInfo(iso),
      description: def.description,
    };
  });
}
