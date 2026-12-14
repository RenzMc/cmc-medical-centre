/**
 * Sumber data tunggal Klinik CMC Medical Centre.
 * Semua teks faktual di website berasal dari berkas ini agar mudah diaudit.
 */

export const clinic = {
  name: "Klinik CMC Medical Centre",
  shortName: "CMC Medical Centre",
  motto: "Be Healthy With Us",
  tagline: "Kesehatan Anda, Prioritas Kami.",
  address: {
    street: "Desa Jalatrang, RT 01 / RW 01",
    district: "Kecamatan Cipaku",
    regency: "Kabupaten Ciamis",
    province: "Jawa Barat",
  },
  landmarks: [
    "Dekat Kantor Pemerintahan Desa Jalatrang",
    "Menurut publikasi lokal, di belakang Masjid Besar Desa Jalatrang",
  ],
  accreditation: {
    body: "LASKESI",
    code: "32070300075",
    status: "Paripurna",
    validUntil: "28 Februari 2030",
    source: "https://laskesi.or.id/hasil-akreditasi-klinik/",
  },
  links: {
    linktree: "https://linktr.biz/klinikcmcmedicalcentre",
    maps: "https://www.google.com/maps/search/?api=1&query=Klinik+CMC+Medical+Centre+Jalatrang+Cipaku+Ciamis",
    mapsEmbed:
      "https://maps.google.com/maps?q=Klinik%20CMC%20Medical%20Centre%20Jalatrang%20Cipaku%20Ciamis&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
} as const;

/**
 * Layanan dan fasilitas digabung per ruang, sehingga setiap hal
 * hanya disebut satu kali di halaman.
 */
export type Room = {
  id: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  services: { name: string; detail: string }[];
};

export const rooms: Room[] = [
  {
    id: "igd",
    title: "Instalasi Gawat Darurat",
    summary: "Penanganan awal kondisi darurat dan stabilisasi sebelum rujukan, 24 jam setiap hari.",
    image: "/images/interior/igd.webp",
    alt: "Ilustrasi ruang IGD dengan tempat tidur pasien, troli tindakan, dan monitor",
    services: [{ name: "IGD 24 jam", detail: "Termasuk malam hari dan hari libur." }],
  },
  {
    id: "poli",
    title: "Ruang Poli",
    summary: "Pemeriksaan dan konsultasi untuk pasien rawat jalan, ibu, anak, dan keluarga.",
    image: "/images/interior/poli-umum.webp",
    alt: "Ilustrasi ruang poli umum dengan meja konsultasi dokter dan tempat tidur periksa",
    services: [
      { name: "Poli Umum", detail: "Konsultasi dokter umum, kontrol penyakit kronis, dan rujukan bila diperlukan." },
      { name: "Poli KIA", detail: "Pemeriksaan kehamilan, persalinan, perawatan nifas, dan pemeriksaan bayi baru lahir." },
      { name: "Konsultasi KB", detail: "Konsultasi dan pelayanan kontrasepsi." },
      { name: "Khitan", detail: "Dengan pendampingan tenaga kesehatan." },
      { name: "Akupuntur", detail: "Terapi pendamping." },
    ],
  },
  {
    id: "rawat-inap",
    title: "Rawat Inap",
    summary: "Perawatan bagi pasien yang memerlukan observasi dan pemantauan berkelanjutan.",
    image: "/images/interior/rawat-inap.webp",
    alt: "Ilustrasi ruang rawat inap dengan dua tempat tidur dan jendela besar",
    services: [{ name: "Ruang rawat inap", detail: "Pemantauan oleh tenaga kesehatan selama masa rawat." }],
  },
  {
    id: "penunjang",
    title: "Farmasi dan Laboratorium",
    summary: "Penunjang diagnosis dan penyerahan obat di lokasi yang sama.",
    image: "/images/interior/farmasi-lab.webp",
    alt: "Ilustrasi ruang farmasi dan laboratorium dengan rak obat dan mikroskop",
    services: [
      { name: "Laboratorium", detail: "Pemeriksaan penunjang sesuai layanan yang tersedia di klinik." },
      { name: "Instalasi Farmasi", detail: "Obat sesuai resep dokter, disertai informasi cara penggunaan." },
    ],
  },
];

export const programs = [
  {
    title: "Khitan gratis",
    description: "Tanpa biaya bagi anak yatim dan keluarga kurang mampu di sekitar klinik.",
  },
  {
    title: "Antar-jemput ambulans",
    description: "Tanpa biaya, untuk membantu pasien di wilayah sekitar menjangkau klinik.",
  },
] as const;

export const visitFlow = [
  {
    title: "Daftar",
    body: "Di meja resepsionis, dengan identitas dan kartu jaminan kesehatan bila ada. Tersedia ruang tunggu untuk pasien dan keluarga.",
  },
  {
    title: "Pemeriksaan awal",
    body: "Petugas mengukur tekanan darah, suhu, dan data dasar lainnya.",
  },
  {
    title: "Konsultasi dokter",
    body: "Dokter memeriksa keluhan dan menentukan tindakan atau pemeriksaan penunjang.",
  },
  {
    title: "Obat dan tindak lanjut",
    body: "Ambil resep di farmasi. Bila perlu, Anda menerima jadwal kontrol atau rujukan.",
  },
] as const;

export const serviceHours = [
  { label: "IGD", value: "24 jam, setiap hari" },
  { label: "Poli dan rawat jalan", value: "Setiap hari" },
  { label: "Administrasi", value: "Setiap hari layanan" },
] as const;

export const navLinks = [
  { href: "#tentang", label: "Tentang" },
  { href: "#layanan", label: "Layanan" },
  { href: "#bpjs", label: "BPJS & Program" },
  { href: "#kunjungan", label: "Kunjungan" },
] as const;

/** Bab perjalanan, berurutan dari atas ke bawah halaman (dipakai rel bab). */
export const chapters = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#layanan", label: "Layanan" },
  { href: "#bpjs", label: "BPJS" },
  { href: "#kunjungan", label: "Kunjungan" },
  { href: "#kontak", label: "Kontak" },
] as const;
