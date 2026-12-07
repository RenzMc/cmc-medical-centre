/**
 * Jalur kamera sinematik untuk hero.
 *
 * Prinsip: bangunan selebar 26 m tidak boleh terpotong. Dengan fov 30 pada
 * layar 16:9, lebar pandang ≈ 0,86 × jarak — jadi jarak ≥ 34 m untuk
 * menampilkan fasad utuh dengan margin.
 *
 * `at` adalah progres gulir 0–1 pada section hero.
 */

export type CameraKey = {
  at: number;
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
};

export const CAMERA_KEYS: CameraKey[] = [
  // 1. Pembuka lebar — fasad utuh di sisi kanan, ruang untuk judul.
  { at: 0.0, pos: [26, 8.8, 48], target: [-8, 4.1, 0], fov: 30 }, // fasad utuh, judul di kiri
  // 2. Dorong pelan ke arah fasad.
  { at: 0.18, pos: [23, 8.2, 45], target: [-6.5, 4.0, 0],  fov: 30 },
  // 3. Papan nama utuh, sedikit menyudut.
  { at: 0.38, pos: [9.5, 5.4, 34], target: [0.6, 4.5, 4.5], fov: 30 },
  // 4. Pintu masuk — kanopi hijau di kiri fasad.
  { at: 0.58, pos: [-0.5, 3.5, 21.5], target: [-5.6, 2.6, 4.5], fov: 34 },
  // 5. Sudut tiga perempat kiri — memperlihatkan kedalaman & pagar biru.
  { at: 0.78, pos: [-16, 3.6, 21], target: [-6.5, 2.9, 2.5], fov: 36 },
  // 6. Tarik mundur, memperlihatkan seluruh tapak.
  { at: 0.9, pos: [-11, 5.6, 31], target: [-2, 3.5, 0], fov: 33 },
  // 7. Fasad utuh, simetris — bingkai penutup.
  { at: 1.0, pos: [0, 5.8, 40], target: [0, 3.7, 0], fov: 30 },
];

export const STAGE_LABELS = [
  { at: 0.0, label: "Fasad" },
  { at: 0.22, label: "Papan Nama" },
  { at: 0.38, label: "Pintu Masuk" },
  // Fase tur interior — ruang demi ruang.
  { at: 0.44, label: "Resepsionis" },
  { at: 0.565, label: "Koridor" },
  { at: 0.645, label: "IGD 24 Jam" },
  { at: 0.735, label: "Rawat Inap" },
  { at: 0.825, label: "Poli Umum" },
  { at: 0.915, label: "Farmasi & Lab" },
];

const smooth = (t: number) => t * t * (3 - 2 * t);

export function sampleCamera(progress: number): {
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
} {
  const p = Math.min(1, Math.max(0, progress));

  let i = 0;
  while (i < CAMERA_KEYS.length - 2 && p > CAMERA_KEYS[i + 1].at) i += 1;

  const a = CAMERA_KEYS[i];
  const b = CAMERA_KEYS[i + 1];
  const span = Math.max(0.0001, b.at - a.at);
  const t = smooth(Math.min(1, Math.max(0, (p - a.at) / span)));

  const lerp = (x: number, y: number) => x + (y - x) * t;

  return {
    pos: [lerp(a.pos[0], b.pos[0]), lerp(a.pos[1], b.pos[1]), lerp(a.pos[2], b.pos[2])],
    target: [
      lerp(a.target[0], b.target[0]),
      lerp(a.target[1], b.target[1]),
      lerp(a.target[2], b.target[2]),
    ],
    fov: lerp(a.fov, b.fov),
  };
}
