import type {
  AdminUser,
  BankMateriItem,
  BrandingSettings,
  DepartmentInfo,
  GalleryItem,
  NewsArticle,
  OprecApplicant,
  ProkerItem,
  ServiceTicket,
} from '../types';

export const SOP_MEDPART_URL =
  'https://drive.google.com/drive/folders/12SBqQFqVyeK9i_bzbTro2RyL-vx1qliX';

export const YOUTUBE_COMPRO_EMBED = 'https://www.youtube.com/embed/cKZoocJgU5c';
export const YOUTUBE_COMPRO_WATCH = 'https://www.youtube.com/watch?v=cKZoocJgU5c';

export const DEFAULT_BRANDING: BrandingSettings = {
  cabinetName: 'Kabinet Adyanala 2026',
  shortCabinet: 'Adyanala 2026',
  period: '2026–2027',
  primaryColor: '#0369A1',
  accentColor: '#38BDF8',
  tagline:
    'Ruang harmonisasi untuk kebebasan berekspresi, penyaluran aspirasi, dan kolaborasi nyata mahasiswa K3 Universitas Airlangga.',
  youtubeUrl: YOUTUBE_COMPRO_EMBED,
  oprecOpen: true,
  oprecDeadline: '15 Desember 2026 · 23:59 WIB',
  agendaLabel: 'AGENDA TERDEKAT',
  agendaTitle: 'Seminar Nasional K3 2026',
  agendaOrganizer: 'Kabinet Adyanala',
  agendaDatePlace: '05 Des 2026 · Vokasi UNAIR',
  agendaLink: '/proker',
  kahimaName: 'Gustyas Fahmi',
  kahimaRole: 'Ketua Himpunan · HIMA K3 UNAIR',
  kahimaQuote:
    'HIMA K3 bukan sekadar tempat menjalankan program kerja, melainkan rumah tumbuh bersama — tempat mahasiswa K3 bebas menyuarakan gagasan dan memberi dampak nyata bagi masyarakat.',
  kahimaPhotoUrl: '',
  wakahimaName: 'Kisa Audrey',
  wakahimaRole: 'Wakil Ketua Himpunan · HIMA K3 UNAIR',
  wakahimaQuote:
    'Sinergi antardepartemen, keterbukaan layanan digital, dan semangat kolaborasi menjadi kunci agar setiap langkah Kabinet Adyanala terasa dekat dan relevan bagi seluruh mahasiswa.',
  wakahimaPhotoUrl: '',
};

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    key: 'BPH',
    index: '[01]',
    title: 'Badan Pengurus Harian (BPH)',
    shortName: 'BPH',
    logo: '/logos/Kabinet.png',
    description:
      'Mengkoordinasikan arah strategis kabinet, tata kelola organisasi, serta evaluasi program kerja lintas departemen.',
    prokers: ['Welcome Party', 'Monev Triwulan', 'Sidang Pleno', 'Closing Party'],
  },
  {
    key: 'Sekben',
    index: '[02]',
    title: 'Sekretaris & Bendahara (Sekben)',
    shortName: 'Sekben',
    logo: '/logos/Sekben.png',
    description:
      'Menjamin tata kelola administrasi dan keuangan organisasi yang akuntabel, transparan, dan teratur.',
    prokers: ['Musma GD & AD/ART', 'Pelatihan Kesekretariatan dan Kebendaharaan'],
  },
  {
    key: 'Ilpres',
    index: '[03]',
    title: 'Keilmuan & Prestasi (Ilpres)',
    shortName: 'Ilpres',
    logo: '/logos/Ilpres.png',
    description:
      'Menyelenggarakan program kerja bidang keilmuan dan prestasi mahasiswa D-IV K3 UNAIR lingkup internal hingga eksternal.',
    prokers: [
      'Seminar Nasional K3',
      'OSH Synergy',
      'Training K3',
      'Paper Sharing & Learning',
      'Pojok Prestasi',
    ],
  },
  {
    key: 'PSDM',
    index: '[04]',
    title: 'Pengembangan SDM (PSDM)',
    shortName: 'PSDM',
    logo: '/logos/PSDM.png',
    description:
      'Berfokus pada pengelolaan dan penguatan hubungan internal organisasi serta pengembangan SDM mahasiswa K3 UNAIR.',
    prokers: [
      'SHIELD',
      'Pra-LKMM TD',
      'Dies Natalis',
      'Upgrading',
      'OSH Synergy',
      'Welcome Wisudawan',
    ],
  },
  {
    key: 'Hublu',
    index: '[05]',
    title: 'Hubungan Luar (Hublu)',
    shortName: 'Hublu',
    logo: '/logos/Hublu.png',
    description:
      'Menjalin dan menjaga hubungan strategis dengan mitra eksternal serta menjalankan pengabdian masyarakat dan kajian strategis.',
    prokers: ['WRP', 'OSH Welcoming', 'ONPOSH', 'Kastrat', 'K3 Roadshow'],
  },
  {
    key: 'Medinfo',
    index: '[06]',
    title: 'Media & Informasi (Medinfo)',
    shortName: 'Medinfo',
    logo: '/logos/Medinfo.png',
    description:
      'Mengelola branding, produksi konten desain grafis, video, dokumentasi visual, dan kanal komunikasi HIMA K3 UNAIR.',
    prokers: ['Design Creative', 'Media Creative', 'OSHFAIR', 'Video Production', 'Copy Writing'],
  },
  {
    key: 'Ekraf',
    index: '[07]',
    title: 'Ekonomi Kreatif (Ekraf)',
    shortName: 'Ekraf',
    logo: '/logos/Ekraf.png',
    description:
      'Penggerak perekonomian organisasi melalui produksi dan marketing merchandise serta pengembangan kewirausahaan mahasiswa K3.',
    prokers: ['Safemerch', 'OSHTEN'],
  },
  {
    key: 'Seniora',
    index: '[08]',
    title: 'Seni & Olahraga (Seniora)',
    shortName: 'Seniora',
    logo: '/logos/Seniora.png',
    description:
      'Wadah pengembangan minat dan bakat mahasiswa D-IV K3 UNAIR dalam bidang seni, kreativitas, dan olahraga.',
    prokers: ['OSH Cup', 'K3 Sport Cup', 'K3 Running Fest', 'Olahraga Rutin', 'Kelas Seni'],
  },
  {
    key: 'DPH',
    index: '[09]',
    title: 'Dewan Pengawas Himpunan (DPH)',
    shortName: 'DPH',
    logo: '/logos/Hima.png',
    description:
      'Menjalankan fungsi pengawasan independen terhadap kinerja pengurus, pelaksanaan proker, dan kanal pengaduan mahasiswa.',
    prokers: [
      'Pengawasan Kinerja Pengurus',
      'Evaluasi Program Kerja',
      'Sidang Pleno',
      'Kanal Pengaduan DPH',
    ],
  },
];

export const INITIAL_PROKERS: ProkerItem[] = [
  // BPH
  {
    id: 'pr-bph-1',
    name: 'Welcome Party',
    dept: 'BPH',
    timeline: 'Awal Periode 2026',
    status: 'Selesai',
    description:
      'Acara penyambutan fungsionaris baru HIMA K3 UNAIR untuk membangun chemistry dan komunikasi selama masa kepengurusan.',
  },
  {
    id: 'pr-bph-2',
    name: 'Sidang Pleno',
    dept: 'BPH',
    timeline: 'Awal & Pertengahan Periode',
    status: 'Selesai',
    description:
      'Koordinasi program kerja HIMA K3 UNAIR bersama pihak Prodi dan seluruh kepala departemen untuk menyepakati konsep proker satu periode.',
  },
  {
    id: 'pr-bph-3',
    name: 'Monev Triwulan',
    dept: 'BPH',
    timeline: 'Setiap 3 Bulan',
    status: 'Berjalan',
    description:
      'Agenda evaluasi 3 bulanan untuk transparansi progres dan kendala tiap departemen dalam menjalankan program kerja maupun agenda.',
  },
  {
    id: 'pr-bph-4',
    name: 'Closing Party',
    dept: 'BPH',
    timeline: 'Januari 2027',
    status: 'Mendatang',
    description:
      'Wadah apresiasi bagi seluruh fungsionaris HIMA K3 UNAIR yang telah menyelesaikan masa jabatannya selama satu periode.',
  },

  // Sekben
  {
    id: 'pr-sb-1',
    name: 'Musma GD & AD/ART',
    dept: 'Sekben',
    timeline: 'Awal Periode 2026',
    status: 'Selesai',
    description:
      'Pemaparan konsep program kerja masing-masing departemen serta perumusan Anggaran Dasar dan Anggaran Rumah Tangga HIMA K3 UNAIR.',
  },
  {
    id: 'pr-sb-2',
    name: 'Pelatihan Kesekretariatan dan Kebendaharaan',
    dept: 'Sekben',
    timeline: 'Semester Ganjil 2026',
    status: 'Selesai',
    description:
      'Pelatihan administratif bagi sekretaris dan bendahara departemen terkait penyusunan proposal, surat-menyurat, dan penyusunan LPJ.',
  },

  // Ilpres
  {
    id: 'pr-il-1',
    name: 'Seminar Nasional K3',
    dept: 'Ilpres',
    timeline: 'Desember 2026',
    status: 'Mendatang',
    description:
      'Seminar berbentuk talkshow formal menghadirkan pembicara best practice dan praktisi profesional K3 bagi mahasiswa umum hingga pekerja.',
    featured: true,
  },
  {
    id: 'pr-il-2',
    name: 'OSH Synergy',
    dept: 'Ilpres',
    timeline: 'Semester Genap 2026',
    status: 'Berjalan',
    description:
      'Forum interaktif berbagi pengalaman dunia kerja dan sinergi keilmuan K3 bersama narasumber alumni serta praktisi K3 UNAIR.',
  },
  {
    id: 'pr-il-3',
    name: 'Training K3',
    dept: 'Ilpres',
    timeline: 'Oktober 2026',
    status: 'Selesai',
    description:
      'Kegiatan pelatihan K3 bekerja sama dengan Perusahaan Jasa K3 (PJK3) untuk meningkatkan softskill, hardskill, dan kompetensi mahasiswa D-IV K3.',
  },
  {
    id: 'pr-il-4',
    name: 'Paper Sharing & Learning',
    dept: 'Ilpres',
    timeline: 'Semester Ganjil 2026',
    status: 'Berjalan',
    description:
      'Pengembangan hardskill mahasiswa D-IV K3 dalam kepenulisan Karya Tulis Ilmiah (KTI) serta peningkatan kemampuan berpikir kritis dan ilmiah.',
  },
  {
    id: 'pr-il-5',
    name: 'Pojok Prestasi',
    dept: 'Ilpres',
    timeline: 'Sepanjang Periode',
    status: 'Berjalan',
    description:
      'Agenda informasi beasiswa, pembinaan lomba, Sinau Bareng, K3 Corner, Sobat K3, Bank Materi, pendataan MAWAPRES, dan pembinaan ELPT.',
  },

  // PSDM
  {
    id: 'pr-ps-1',
    name: 'SHIELD',
    dept: 'PSDM',
    timeline: 'September 2026',
    status: 'Selesai',
    description:
      'Safety and Health Introduction Education and Learning Development — masa orientasi dan pengenalan prodi bagi mahasiswa baru D-IV K3.',
    featured: true,
  },
  {
    id: 'pr-ps-2',
    name: 'Pra-LKMM TD',
    dept: 'PSDM',
    timeline: 'Oktober 2026',
    status: 'Selesai',
    description:
      'Program kerja kaderisasi untuk mencetak kader yang memiliki dasar pengetahuan kepemimpinan dan manajemen organisasi yang baik.',
  },
  {
    id: 'pr-ps-3',
    name: 'Dies Natalis',
    dept: 'PSDM',
    timeline: 'November 2026',
    status: 'Berjalan',
    description:
      'Peringatan hari jadi Program Studi D-IV Keselamatan dan Kesehatan Kerja (K3) UNAIR sebagai bentuk rasa syukur.',
  },
  {
    id: 'pr-ps-4',
    name: 'Upgrading',
    dept: 'PSDM',
    timeline: '2x Per Periode',
    status: 'Berjalan',
    description:
      'Program peningkatan softskill berorganisasi serta membangun chemistry dan solidaritas fungsionaris HIMA K3 UNAIR.',
  },
  {
    id: 'pr-ps-5',
    name: 'OSH Synergy',
    dept: 'PSDM',
    timeline: 'Semester Ganjil 2026',
    status: 'Berjalan',
    description:
      'Wadah kebersamaan, komunikasi, dan penguatan ikatan kekeluargaan antar angkatan mahasiswa D-IV K3 UNAIR.',
  },
  {
    id: 'pr-ps-6',
    name: 'Welcome Wisudawan',
    dept: 'PSDM',
    timeline: 'Setiap Periode Wisuda',
    status: 'Berjalan',
    description:
      'Agenda penyambutan dan arak-arakan seremonial kelulusan kakak tingkat sebagai apresiasi dan penguat kekeluargaan antar angkatan.',
  },

  // Hublu
  {
    id: 'pr-hb-1',
    name: 'WRP',
    dept: 'Hublu',
    timeline: 'Sepanjang Periode',
    status: 'Berjalan',
    description:
      'Work Relation Program — wadah studi banding dan sharing yang menghubungkan HIMA K3 UNAIR dengan HIMA serta ormawa universitas lain.',
  },
  {
    id: 'pr-hb-2',
    name: 'OSH Welcoming',
    dept: 'Hublu',
    timeline: 'Semester Ganjil 2026',
    status: 'Berjalan',
    description:
      'Pengenalan Prodi D-IV K3 UNAIR secara interaktif melalui kombinasi seminar dan lab tour bagi siswa SMA/SMK sederajat.',
  },
  {
    id: 'pr-hb-3',
    name: 'ONPOSH',
    dept: 'Hublu',
    timeline: 'Oktober 2026',
    status: 'Selesai',
    description:
      'Devotion Public Occupational Safety & Health — program kerja abdi desa berbasis 4 pilar (kesehatan, lingkungan, pendidikan, ekonomi) dan implementasi K3.',
    featured: true,
  },
  {
    id: 'pr-hb-4',
    name: 'Kastrat',
    dept: 'Hublu',
    timeline: 'Sepanjang Periode',
    status: 'Berjalan',
    description:
      'Kajian Aksi Strategis — agenda untuk membentuk pola pikir proaktif mahasiswa K3 terhadap isu masyarakat dan lingkungan pemerintahan.',
  },
  {
    id: 'pr-hb-5',
    name: 'K3 Roadshow',
    dept: 'Hublu',
    timeline: 'Semester Genap 2026',
    status: 'Selesai',
    description:
      'Sosialisasi offline mendatangi langsung sekolah SMA/SMK sederajat untuk memperkenalkan Program Studi D-IV K3 UNAIR.',
  },

  // Medinfo
  {
    id: 'pr-mi-1',
    name: 'Design Creative',
    dept: 'Medinfo',
    timeline: 'Sepanjang Periode',
    status: 'Berjalan',
    description:
      'Divisi perancangan dan pengembangan desain visual untuk informasi, promosi, dan identitas kegiatan HIMA K3 secara estetis dan konsisten.',
  },
  {
    id: 'pr-mi-2',
    name: 'Media Creative',
    dept: 'Medinfo',
    timeline: 'Sepanjang Periode',
    status: 'Berjalan',
    description:
      'Divisi produksi dan pengolahan konten media sosial serta dokumentasi visual kegiatan HIMA K3 UNAIR.',
  },
  {
    id: 'pr-mi-3',
    name: 'OSHFAIR',
    dept: 'Medinfo',
    timeline: 'Semester Ganjil 2026',
    status: 'Berjalan',
    description:
      'Program publikasi dan pameran informasi keselamatan dan kesehatan kerja di bawah naungan Departemen Media & Informasi.',
    featured: true,
  },
  {
    id: 'pr-mi-4',
    name: 'Video Production',
    dept: 'Medinfo',
    timeline: 'Sepanjang Periode',
    status: 'Berjalan',
    description:
      'Produksi video Company Profile, after movie, dan konten video kreatif HIMA K3 UNAIR.',
  },
  {
    id: 'pr-mi-5',
    name: 'Copy Writing',
    dept: 'Medinfo',
    timeline: 'Sepanjang Periode',
    status: 'Berjalan',
    description:
      'Pengembangan ide, konsep pesan, artikel, dan naskah publikasi persuasif yang selaras dengan desain visual dan konten video.',
  },

  // Ekraf
  {
    id: 'pr-ek-1',
    name: 'Safemerch',
    dept: 'Ekraf',
    timeline: 'Sepanjang Periode',
    status: 'Berjalan',
    description:
      'Produksi dan pemasaran merchandise K3, penyediaan jaket himpunan, serta kebutuhan proker seperti plakat dan banner.',
  },
  {
    id: 'pr-ek-2',
    name: 'OSHTEN',
    dept: 'Ekraf',
    timeline: 'Semester Ganjil 2026',
    status: 'Berjalan',
    description:
      'Workshop dan seminar kewirausahaan untuk mengembangkan skill entrepreneurship khususnya bagi mahasiswa K3 UNAIR.',
  },

  // Seniora
  {
    id: 'pr-sn-1',
    name: 'OSH Cup',
    dept: 'Seniora',
    timeline: 'Semester Ganjil 2026',
    status: 'Berjalan',
    description:
      'Program kerja wadah perlombaan non-akademik khususnya bidang olahraga dan ketangkasan K3.',
  },
  {
    id: 'pr-sn-2',
    name: 'K3 Sport Cup',
    dept: 'Seniora',
    timeline: 'November 2026',
    status: 'Berjalan',
    description:
      'Event perlombaan olahraga internal yang diikuti oleh mahasiswa aktif Program Studi Keselamatan dan Kesehatan Kerja (K3).',
  },
  {
    id: 'pr-sn-3',
    name: 'K3 Running Fest',
    dept: 'Seniora',
    timeline: 'Desember 2026',
    status: 'Mendatang',
    description:
      'Program kerja baru untuk mewadahi potensi dan minat mahasiswa dalam bidang olahraga lari (running).',
  },
  {
    id: 'pr-sn-4',
    name: 'Olahraga Rutin',
    dept: 'Seniora',
    timeline: 'Rutin Mingguan',
    status: 'Berjalan',
    description:
      'Latihan rutin olahraga (Olgarut) untuk pemenuhan kebugaran dan pengembangan bakat mahasiswa K3 UNAIR.',
  },
  {
    id: 'pr-sn-5',
    name: 'Kelas Seni',
    dept: 'Seniora',
    timeline: 'Sepanjang Periode',
    status: 'Berjalan',
    description:
      'Agenda wadah bakat seni dan latihan musik/band mahasiswa K3 UNAIR untuk mengisi penampilan di proker-proker HIMA K3.',
  },

  // DPH
  {
    id: 'pr-dph-1',
    name: 'Pengawasan & Evaluasi Program Kerja',
    dept: 'DPH',
    timeline: 'Sepanjang Periode',
    status: 'Berjalan',
    description:
      'Fungsi pengawasan independen Dewan Pengawas Himpunan terhadap kinerja seluruh departemen, BPH, dan pelaksanaan program kerja.',
  },
];

export const BANK_MATERI: BankMateriItem[] = [
  {
    year: '2026',
    label: 'Bank Materi 2026',
    description: 'Modul kuliah terbaru, panduan praktikum K3, slide dosen, dan bank soal angkatan 2026.',
    url: 'https://drive.google.com/drive/folders/1aN2_k9N8aGMDWVlWk-2g8H2nHI5XtfPa',
  },
  {
    year: '2025',
    label: 'Bank Materi 2025',
    description: 'Arsip materi Higiene Industri, Ergonomi, K3 Konstruksi, dan soal UTS/UAS 2025.',
    url: 'https://drive.google.com/drive/folders/1eRkNl7L-Vd6fxtPy12jcMe6UEMaTTZ0C?usp=sharing',
  },
  {
    year: '2024',
    label: 'Bank Materi 2024',
    description: 'Kumpulan diktat praktikum lab, regulasi K3 (UU No. 1 Tahun 1970 & PP 50/2012), dan catatan 2024.',
    url: 'https://drive.google.com/drive/folders/1GuNd-YqjmUkSCgjybmldYL2KYcg6WTBj',
  },
  {
    year: '2023',
    label: 'Bank Materi 2023',
    description: 'Referensi arsip mata kuliah dasar K3, laporan praktikum, dan soal ujian angkatan 2023.',
    url: 'https://drive.google.com/drive/folders/1ju4jnOISYklAECHKazFOm00W4pPoT0bv',
  },
];

export const INITIAL_NEWS: NewsArticle[] = [];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    label: 'OKTOBER 2026 · PSDM & ILPRES',
    title: 'SHIELD & Praktik Pemadaman Kebakaran PJK3',
    description:
      'Orientasi mahasiswa baru & simulasi tanggap darurat api Fakultas Vokasi UNAIR.',
    imageUrl: '',
    theme: 'dark',
    featured: true,
    order: 0,
  },
  {
    id: 'gal-2',
    label: 'HUBLU SOSMAS · NOV 2026',
    title: 'ONPOSH: Pengabdian Desa Berbasis 4 Pilar K3',
    description: '',
    imageUrl: '',
    theme: 'light',
    featured: false,
    order: 1,
  },
  {
    id: 'gal-3',
    label: 'SENIORA & EKRAF · 2026',
    title: 'K3 Sport Cup & Workshop Kewirausahaan OSHTEN',
    description: '',
    imageUrl: '',
    theme: 'slate',
    featured: false,
    order: 2,
  },
];

export const INITIAL_TICKETS: ServiceTicket[] = [];

export const INITIAL_OPREC_APPLICANTS: OprecApplicant[] = [];

export const INITIAL_ADMIN_USERS: AdminUser[] = [
  {
    id: 'u-1',
    name: 'Gustyas Fahmi Syarifudin',
    email: 'kahima@himak3unair.org',
    role: 'Super Admin',
    dept: 'BPH',
  },
  {
    id: 'u-2',
    name: 'Admin Medinfo',
    email: 'medinfo@himak3unair.org',
    role: 'Admin Medinfo',
    dept: 'Medinfo',
  },
  {
    id: 'u-3',
    name: 'Admin Hublu',
    email: 'hublu@himak3unair.org',
    role: 'Admin Hublu',
    dept: 'Hublu',
  },
  {
    id: 'u-4',
    name: 'Nurlaili Fitria',
    email: 'dph@himak3unair.org',
    role: 'Admin DPH',
    dept: 'DPH',
  },
];
