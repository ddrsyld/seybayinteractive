export const ITCH_IO_URL = 'https://aabdii.itch.io/seybab';

export const GAME_META = {
  title: 'SEYBAY',
  itchTitle: 'Seybay: the last outpost',
  tagline: 'Satu stempel, dua pilihan. Selamatkan pengungsi yang memelas, atau amankan keluargamu sendiri.',
  authors: 'Aabdii, Ramyuan, khaeez, Two_biib, dedybaik',
  engine: 'Unity Engine',
  platform: 'Khusus Windows',
  email: 'seybayinteractive@gmail.com',
  genre: 'Simulasi · 2D · Ekonomi · Narasi',
};

export type ArchetypeId =
  | 'elite'
  | 'academic'
  | 'industrial'
  | 'civilian'
  | 'underground'
  | 'dependent'
  | 'enforcer';

export interface ArchetypeInfo {
  id: ArchetypeId;
  name: string;
  role: string;
  socialTier: string;
  bribeStyle: string;
  auditRisk: string;
  description: string;
  sampleLine: string;
}

export const UNIQUE_SELLING_POINTS = [
  {
    id: 'audit',
    number: '01',
    title: 'Audit birokrasi berlapis',
    summary:
      'Pemeriksaan dokumen, status sosial faksi, dan aturan korporasi yang terus berubah membuat tiap keputusan stempel punya akibat jangka panjang.',
    detail: 'Syarat identitas, kelas tiket, dan izin faksi bertambah setiap hari shift.',
  },
  {
    id: 'bribery',
    number: '02',
    title: 'Suap non-tunai sesuai kasta',
    summary:
      'Tawaran warga tidak selalu berupa uang. Mulai dari kupon ransum, obat penurun panas untuk Kharisa dan Virly, hingga jalur tiket pasar gelap.',
    detail: 'Keputusan menerima atau menolak tawaran memengaruhi keluarga sekaligus risiko audit.',
  },
  {
    id: 'biocheck',
    number: '03',
    title: 'Pemeriksaan biologis',
    summary:
      'Pemindaian suhu tubuh dan paparan radiasi badai matahari di balik meja loket untuk memastikan tidak ada kontaminasi lolos ke koloni.',
    detail: 'Ambang batas suhu 39,5°C kerap berbenturan dengan kondisi warga yang tak punya tempat kembali.',
  },
] as const;

export const ARCHETYPES: ArchetypeInfo[] = [
  {
    id: 'elite',
    name: 'The Elite',
    role: 'Eksekutif dan investor Azura',
    socialTier: 'Kelas utama',
    bribeStyle: 'Otoritas akses dan rekomendasi bebas audit',
    auditRisk: 'Tinggi bila ditolak tanpa bukti kuat',
    description:
      'Pendana koloni Seybay yang terbiasa mendapat prioritas. Dokumen mereka sering tidak lengkap karena menganggap aturan loket tidak berlaku bagi mereka.',
    sampleLine: '“Nama saya ada di daftar dewan direksi. Yakin ingin menunda saya demi satu tanggal?”',
  },
  {
    id: 'academic',
    name: 'The Academic',
    role: 'Peneliti dan ilmuwan',
    socialTier: 'Kelas khusus',
    bribeStyle: 'Obat stabilisator dan data riset radiasi',
    auditRisk: 'Sedang',
    description:
      'Membawa sampel biologis dan cetak biru penting bagi kelangsungan koloni baru, meski sesekali menyembunyikan paparan radiasi demi menyelamatkan risetnya.',
    sampleLine: '“Tanpa benih ini, rumah kaca di Seybay tidak akan bertahan dua musim.”',
  },
  {
    id: 'industrial',
    name: 'The Industrial Worker',
    role: 'Teknisi dan buruh energi',
    socialTier: 'Kelas menengah',
    bribeStyle: 'Peralatan listrik dan voucher ransum shift',
    auditRisk: 'Rendah sampai sedang',
    description:
      'Tenaga kerja yang membangun kapal dan shelter di tengah suhu 43°C, tetapi paling sering tergeser ketika kuota mendadak diperketat.',
    sampleLine: '“Saya mengelas lambung kapal itu delapan bulan. Masa tiket saya kalah dengan investor?”',
  },
  {
    id: 'civilian',
    name: 'The Service & Civilian',
    role: 'Warga sipil biasa',
    socialTier: 'Kelas umum',
    bribeStyle: 'Barang pribadi dan simpanan makanan keluarga',
    auditRisk: 'Rendah',
    description:
      'Mayoritas antrean di pos perbatasan. Mereka menukar sisa tabungan seumur hidup demi selembar izin keluar dari bumi yang kian panas.',
    sampleLine: '“Paspor saya telat diperpanjang dua hari karena kantor distrik terbakar.”',
  },
  {
    id: 'underground',
    name: 'The Underground',
    role: 'Pasar gelap dan relawan',
    socialTier: 'Tidak terdaftar',
    bribeStyle: 'Diskon tiket keluarga dan stempel gelap',
    auditRisk: 'Sangat tinggi',
    description:
      'Jaringan penyelundup, peretas, dan relawan yang menentang monopoli Azura Corp. Mereka dapat mempercepat jalan Aldo atau menghancurkan kariernya.',
    sampleLine: '“Aku tahu kamu butuh empat tiket. Loloskan koperku, harga pasar gelap turun separuh.”',
  },
  {
    id: 'dependent',
    name: 'The Dependent',
    role: 'Keluarga dan anak-anak',
    socialTier: 'Pendamping rentan',
    bribeStyle: 'Tekanan moral tanpa imbalan materi',
    auditRisk: 'Rendah di aturan, berat di batin',
    description:
      'Anak-anak dan lansia yang mengingatkan Aldo pada Virly. Menolak mereka mematuhi buku aturan, namun meninggalkan beban batin.',
    sampleLine: '“Ibu saya sudah di dalam gerbang. Katanya petugas baik pasti mengizinkan saya menyusul.”',
  },
  {
    id: 'enforcer',
    name: 'The Enforcer',
    role: 'Internal audit Azura Corp',
    socialTier: 'Pengawas korporasi',
    bribeStyle: 'Pengurangan catatan peringatan bila patuh',
    auditRisk: 'Kritis',
    description:
      'Inspektur lapangan yang menyamar di tengah antrean. Satu kelalaian atau suap ceroboh di depan mereka langsung memicu pemeriksaan penuh.',
    sampleLine: '“Ini inspeksi acak. Tunjukkan ketegasan protokol Azura Corp tanpa kompromi.”',
  },
];

export const ROADMAP_PHASES = [
  {
    quarter: 'Q1 · Bulan 1–3',
    phase: 'Pre-Production',
    status: 'Tahap saat ini',
    summary: 'Finalisasi GDD, desain karakter dan arketipe, alur cerita utama, serta prototipe Windows di itch.io.',
  },
  {
    quarter: 'Q2 · Bulan 4–6',
    phase: 'Alpha Stage',
    status: 'Berikutnya',
    summary: 'Pengembangan sistem audit berlapis, fitur suap non-tunai, dan integrasi grafik piksel final.',
  },
  {
    quarter: 'Q3 · Bulan 7–9',
    phase: 'Beta & Demo',
    status: 'Rencana',
    summary: 'Uji coba pemain tertutup, perilisan demo di Steam, dan penyeimbangan aturan harian.',
  },
  {
    quarter: 'Q4 · Bulan 10–12',
    phase: 'Commercial Launch',
    status: 'Target rilis',
    summary: 'Peluncuran penuh Seybay di PC (Steam) beserta pembaruan konten cerita.',
  },
];
