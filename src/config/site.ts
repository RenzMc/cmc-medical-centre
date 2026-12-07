/**
 * SUMBER DATA TUNGGAL — Klinik CMC Medical Centre
 *
 * Semua teks faktual di website berasal dari berkas ini agar mudah diaudit.
 * Setiap klaim yang belum terverifikasi diberi penanda `needsConfirmation`
 * dan ditampilkan di UI dengan catatan konfirmasi — bukan diklaim sebagai fakta.
 */

export const clinic = {
  name: "Klinik CMC Medical Centre",
  shortName: "CMC Medical Centre",
  monogram: "CMC",
  motto: "Be Healthy With Us",
  tagline: "Kesehatan Anda, Prioritas Kami.",

  address: {
    street: "Desa Jalatrang, RT 01 / RW 01",
    district: "Kecamatan Cipaku",
    regency: "Kabupaten Ciamis",
    province: "Jawa Barat",
    country: "Indonesia",
    full: "Desa Jalatrang, Kecamatan Cipaku, Kabupaten Ciamis, Jawa Barat",
    mapsQuery: "Klinik CMC Medical Centre Jalatrang Cipaku Ciamis",
  },

  landmarks: [
    "Berada di wilayah Desa Jalatrang, Kecamatan Cipaku",
    "Dekat dengan Kantor Pemerintahan Desa Jalatrang",
    "Publikasi lokal menyebutkan lokasi di belakang Masjid Besar Desa Jalatrang",
  ],

  accreditation: {
    body: "LASKESI",
    code: "32070300075",
    status: "Paripurna",
    validUntil: "28 Februari 2030",
    province: "Jawa Barat",
    regency: "Ciamis",
    source: "https://laskesi.or.id/hasil-akreditasi-klinik/",
    note: "Tercatat dalam publikasi hasil akreditasi LASKESI. Status dan masa berlaku perlu dikonfirmasi ulang kepada pihak klinik sebelum digunakan untuk klaim resmi.",
  },

  links: {
    linktree: "https://linktr.biz/klinikcmcmedicalcentre",
    maps: "https://www.google.com/maps/search/?api=1&query=Klinik+CMC+Medical+Centre+Jalatrang+Cipaku+Ciamis",
    mapsEmbed:
      "https://maps.google.com/maps?q=Klinik%20CMC%20Medical%20Centre%20Jalatrang%20Cipaku%20Ciamis&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },

  /**
   * Nomor kontak: direktori desa mencantumkan 082130998477 dan 081322061434.
   * Nomor tersebut BELUM dikonfirmasi sebagai nomor resmi layanan, sehingga
   * tidak dipakai sebagai tombol telepon/WhatsApp. Semua kontak diarahkan ke
   * tautan resmi (Linktree) yang memuat WhatsApp, Instagram, TikTok, dan lokasi.
   */
  contactNote:
    "Nomor telepon dan WhatsApp resmi tersedia melalui tautan resmi klinik. Kami tidak menampilkan nomor yang belum dikonfirmasi untuk menghindari kesalahan penghubung.",

  stats: [
    { value: "24", unit: "Jam", label: "Layanan IGD" },
    { value: "Paripurna", unit: "", label: "Status akreditasi LASKESI" },
    { value: "8", unit: "+", label: "Layanan kesehatan" },
    { value: "1", unit: "", label: "Lokasi di Ciamis" },
  ],
} as const;

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
  group: "Rawat" | "Ibu & Anak" | "Penunjang" | "Tindakan";
};

export const services: Service[] = [
  {
    id: "poli-umum",
    title: "Poli Umum",
    description:
      "Pemeriksaan dan konsultasi kesehatan oleh dokter umum untuk keluhan sehari-hari, kontrol penyakit kronis, serta rujukan bila diperlukan.",
    icon: "stethoscope",
    group: "Rawat",
  },
  {
    id: "rawat-jalan",
    title: "Rawat Jalan",
    description:
      "Pelayanan rawat jalan sesuai jam layanan poli. Pasien dapat datang langsung maupun membuat janji melalui kontak resmi klinik.",
    icon: "walk",
    group: "Rawat",
  },
  {
    id: "rawat-inap",
    title: "Rawat Inap",
    description:
      "Perawatan pasien yang memerlukan observasi dan pemantauan berkelanjutan di ruang rawat inap klinik.",
    icon: "bed",
    group: "Rawat",
  },
  {
    id: "igd",
    title: "IGD 24 Jam",
    description:
      "Instalasi Gawat Darurat yang beroperasi 24 jam untuk penanganan awal kondisi darurat dan stabilisasi sebelum rujukan.",
    icon: "emergency",
    group: "Rawat",
  },
  {
    id: "poli-kia",
    title: "Poli KIA",
    description:
      "Kesehatan ibu dan anak: pemeriksaan kehamilan, persalinan, perawatan nifas, serta pemeriksaan bayi baru lahir.",
    icon: "mother",
    group: "Ibu & Anak",
  },
  {
    id: "kb",
    title: "Konsultasi KB",
    description:
      "Konsultasi dan pelayanan kontrasepsi untuk membantu keluarga merencanakan kehamilan secara terarah.",
    icon: "shield",
    group: "Ibu & Anak",
  },
  {
    id: "lab",
    title: "Laboratorium",
    description:
      "Pemeriksaan penunjang laboratorium untuk membantu penegakan diagnosis. Jenis pemeriksaan mengikuti layanan yang tersedia di klinik.",
    icon: "flask",
    group: "Penunjang",
  },
  {
    id: "farmasi",
    title: "Instalasi Farmasi",
    description:
      "Penyediaan dan penyerahan obat sesuai resep dokter, dengan informasi penggunaan obat dari petugas farmasi.",
    icon: "pill",
    group: "Penunjang",
  },
  {
    id: "khitan",
    title: "Khitan",
    description:
      "Layanan khitan dengan pendampingan tenaga kesehatan. Tersedia program khitan gratis bagi anak yatim dan keluarga kurang mampu.",
    icon: "care",
    group: "Tindakan",
  },
  {
    id: "akupuntur",
    title: "Akupuntur",
    description:
      "Terapi akupuntur sebagai layanan pendamping, diberikan oleh tenaga yang menangani layanan ini di klinik.",
    icon: "needle",
    group: "Tindakan",
  },
];

export type Facility = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const facilities: Facility[] = [
  {
    id: "igd",
    title: "Instalasi Gawat Darurat",
    description: "Ruang penanganan awal dengan akses 24 jam dan jalur rujukan.",
    icon: "emergency",
  },
  {
    id: "ranap",
    title: "Ruang Rawat Inap",
    description: "Tempat perawatan dengan pemantauan tenaga kesehatan.",
    icon: "bed",
  },
  {
    id: "farmasi",
    title: "Instalasi Farmasi",
    description: "Penyerahan obat resep dengan konsultasi penggunaan obat.",
    icon: "pill",
  },
  {
    id: "poli",
    title: "Ruang Poli",
    description: "Ruang pemeriksaan untuk layanan poli umum dan poli KIA.",
    icon: "stethoscope",
  },
  {
    id: "lab",
    title: "Laboratorium",
    description: "Pemeriksaan penunjang untuk membantu diagnosis dokter.",
    icon: "flask",
  },
  {
    id: "tunggu",
    title: "Ruang Tunggu",
    description: "Area tunggu pasien dan keluarga dengan akses yang mudah dijangkau.",
    icon: "chair",
  },
];

export const programs = [
  {
    id: "khitan-gratis",
    title: "Khitan Gratis",
    description:
      "Program khitan tanpa biaya bagi anak yatim dan keluarga kurang mampu, sebagai bentuk kepedulian klinik terhadap masyarakat sekitar.",
    note: "Kuota, jadwal, dan persyaratan mengikuti ketentuan yang berlaku di klinik.",
    tag: "Program Sosial",
  },
  {
    id: "ambulans",
    title: "Antar-Jemput Ambulans",
    description:
      "Layanan antar-jemput menggunakan ambulans tanpa biaya untuk membantu pasien menjangkau fasilitas kesehatan.",
    note: "Cakupan wilayah, ketersediaan unit, dan ketentuan layanan perlu dikonfirmasi kepada pihak klinik.",
    tag: "Akses Layanan",
  },
];

export const bpjsInfo = {
  title: "Penerimaan Pasien BPJS & Umum",
  body: "Berdasarkan publikasi Pemerintah Desa Jalatrang (13 April 2026), Klinik CMC Medical Centre melayani peserta BPJS Kesehatan sekaligus pasien umum.",
  points: [
    "Pasien peserta BPJS Kesehatan dan pasien umum dapat mendaftar di klinik.",
    "Jenis layanan yang ditanggung BPJS mengikuti ketentuan dan rujukan yang berlaku.",
    "Untuk memastikan status kepesertaan dan rujukan, konfirmasikan terlebih dahulu melalui kontak resmi klinik.",
  ],
  disclaimer:
    "Halaman ini tidak menyatakan bahwa seluruh layanan otomatis ditanggung BPJS. Cakupan jaminan ditentukan oleh ketentuan BPJS Kesehatan dan verifikasi di fasilitas kesehatan.",
};

export const visitFlow = [
  {
    step: "01",
    title: "Datang & daftar",
    body: "Lakukan pendaftaran di meja resepsionis dengan membawa identitas dan kartu jaminan kesehatan bila ada.",
  },
  {
    step: "02",
    title: "Pemeriksaan awal",
    body: "Petugas melakukan pengukuran dasar seperti tekanan darah dan suhu sebelum pemeriksaan dokter.",
  },
  {
    step: "03",
    title: "Konsultasi dokter",
    body: "Dokter memeriksa keluhan, menegakkan diagnosis, dan menentukan tindakan atau pemeriksaan penunjang.",
  },
  {
    step: "04",
    title: "Obat & tindak lanjut",
    body: "Resep diambil di instalasi farmasi. Bila perlu, dokter memberikan jadwal kontrol atau rujukan.",
  },
];

export const serviceHours = [
  { label: "IGD", value: "Buka 24 jam, setiap hari" },
  { label: "Rawat jalan / poli", value: "Sesuai jam layanan poli — konfirmasi melalui kontak resmi" },
  { label: "Rawat inap", value: "Berdasarkan indikasi medis dan ketersediaan ruang" },
  { label: "Administrasi", value: "Mengikuti jam operasional layanan pendaftaran" },
];

export const navLinks = [
  { href: "#tentang", label: "Tentang" },
  { href: "#layanan", label: "Layanan" },
  { href: "#fasilitas", label: "Fasilitas" },
  { href: "#bpjs", label: "BPJS" },
  { href: "#alur", label: "Alur" },
  { href: "#lokasi", label: "Lokasi" },
  { href: "#kontak", label: "Kontak" },
];
