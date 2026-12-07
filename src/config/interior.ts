/**
 * Tur interior hero — ruang demi ruang mengikuti gulir.
 *
 * Progres gulir hero (0–1) dibagi dua fase:
 *   0.00 – 0.44  fasad & pintu masuk (adegan 3D)
 *   0.44 – 1.00  tur interior (lapisan foto sinematik)
 *
 * Setiap ruang punya jendela progres sendiri; ruang-ruang saling
 * bertumpuk (crossfade) agar perpindahan terasa seperti kamera berjalan,
 * bukan sekadar ganti gambar.
 */

export type InteriorRoom = {
  id: string;
  index: string;
  name: string;
  kicker: string;
  body: string;
  image: string;
  /** Awal & akhir jendela progres ruang ini. */
  from: number;
  to: number;
};

/** Titik ketika lapisan interior mulai mengambil alih layar. */
export const INTERIOR_START = 0.44;

/** Panjang crossfade antar ruang, dalam satuan progres. */
export const ROOM_FADE = 0.03;

export const ROOMS: InteriorRoom[] = [
  {
    id: "resepsionis",
    index: "01",
    name: "Resepsionis",
    kicker: "Pendaftaran & ruang tunggu",
    body: "Titik pertama setiap kunjungan. Pendaftaran, administrasi, dan ruang tunggu pasien berada dalam satu alur yang tenang — tim kami membantu memastikan berkas dan langkah layanan Anda jelas sejak awal.",
    image: "/images/interior/resepsionis.webp",
    from: 0.44,
    to: 0.565,
  },
  {
    id: "koridor",
    index: "02",
    name: "Koridor",
    kicker: "Jalur menuju ruang layanan",
    body: "Koridor utama menghubungkan ruang tunggu dengan poli, IGD, rawat inap, farmasi, dan laboratorium — sehingga pasien dan keluarga mudah menemukan ruang yang dituju.",
    image: "/images/interior/koridor.webp",
    from: 0.565,
    to: 0.645,
  },
  {
    id: "igd",
    index: "03",
    name: "IGD 24 Jam",
    kicker: "Penanganan darurat",
    body: "Ruang penanganan awal untuk kondisi darurat, beroperasi 24 jam setiap hari. Tim medis siaga untuk stabilisasi sebelum tindakan atau rujukan lanjutan.",
    image: "/images/interior/igd.webp",
    from: 0.645,
    to: 0.735,
  },
  {
    id: "rawat-inap",
    index: "04",
    name: "Rawat Inap",
    kicker: "Perawatan & pemulihan",
    body: "Ruang perawatan untuk observasi dan pemulihan, dengan pendampingan tenaga medis selama masa rawat serta ruang yang mendukung istirahat pasien.",
    image: "/images/interior/rawat-inap.webp",
    from: 0.735,
    to: 0.825,
  },
  {
    id: "poli-umum",
    index: "05",
    name: "Poli Umum",
    kicker: "Konsultasi dokter",
    body: "Ruang konsultasi dokter umum untuk pemeriksaan, diagnosis awal, dan penentuan langkah berikutnya — termasuk rujukan bila memerlukan penanganan lebih lanjut.",
    image: "/images/interior/poli-umum.webp",
    from: 0.825,
    to: 0.915,
  },
  {
    id: "farmasi-lab",
    index: "06",
    name: "Farmasi & Laboratorium",
    kicker: "Obat & penunjang diagnosis",
    body: "Instalasi farmasi menyerahkan obat sesuai resep, berdampingan dengan laboratorium untuk pemeriksaan penunjang yang membantu menegakkan diagnosis.",
    image: "/images/interior/farmasi-lab.webp",
    from: 0.915,
    to: 1.0,
  },
];

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const smoothstep = (t: number) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};

/** Opasitas sebuah ruang pada progres tertentu (crossfade lembut). */
export function roomOpacity(room: InteriorRoom, progress: number, isLast: boolean): number {
  const p = clamp01(progress);
  const fadeIn = smoothstep((p - room.from) / ROOM_FADE);
  const fadeOut = isLast ? 1 : smoothstep((room.to - p) / ROOM_FADE);
  return clamp01(Math.min(fadeIn, fadeOut));
}

/** Posisi lokal 0–1 di dalam jendela ruang (untuk gerak Ken Burns). */
export function roomLocal(room: InteriorRoom, progress: number): number {
  const span = Math.max(0.0001, room.to - room.from);
  return clamp01((progress - room.from) / span);
}
