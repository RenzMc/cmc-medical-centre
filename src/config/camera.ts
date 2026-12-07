/**
 * Jalur kamera sinematik.
 * `at` = posisi dalam progres scroll 0..1 pada panggung 3D.
 * Satuan posisi/target = meter (dunia 3D).
 *
 * Ada tiga "dunia" yang dipakai bergantian di balik tirai transisi:
 *   - eksterior  : scene 01–03 (aerial → fasad → pintu masuk)
 *   - interior   : scene 04 (resepsionis & ruang tunggu)
 *   - medis      : scene 05 (lingkungan layanan medis)
 * Lalu kamera kembali ke aerial untuk scene 06 (penutup).
 */

export type CameraKey = {
  at: number;
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
};

export const CAMERA_KEYS: CameraKey[] = [
  /* 01 — Aerial */
  { at: 0.0, pos: [0, 19, 46], target: [-5, 6.2, -4], fov: 36 },
  { at: 0.12, pos: [0, 17, 41], target: [-4, 6, -4], fov: 36 },

  /* 02 — Pendekatan fasad */
  { at: 0.3, pos: [0, 14, 34], target: [-3, 5.6, -3], fov: 38 },
  { at: 0.42, pos: [9, 15, 33], target: [0, 4.6, -2], fov: 40 },

  /* 03 — Menuju pintu masuk (berhenti di luar fasad, tidak menembus bangunan) */
  { at: 0.52, pos: [7, 9, 25], target: [0, 4.2, -1], fov: 44 },
  { at: 0.6, pos: [3.6, 6, 19], target: [0, 4, 0], fov: 47 },
  { at: 0.66, pos: [1.4, 4.6, 15.6], target: [0, 3.6, 0.4], fov: 50 },
  { at: 0.7, pos: [0.2, 4, 13.2], target: [0, 3.4, 0.6], fov: 52 },

  /* 04 — Resepsionis (dunia interior) */
  { at: 0.705, pos: [0, 1.75, 7.2], target: [0, 1.6, -4], fov: 56 },
  { at: 0.78, pos: [0.5, 1.72, 6.4], target: [0, 1.55, -4.2], fov: 55 },
  { at: 0.84, pos: [0.3, 1.7, 5.7], target: [0, 1.5, -4.4], fov: 54 },

  /* 05 — Lingkungan medis (dunia studio) */
  { at: 0.845, pos: [0, 1.95, 9.4], target: [0, 1, 0], fov: 40 },
  { at: 0.88, pos: [4.4, 2.3, 8.2], target: [0, 1, 0], fov: 38 },
  { at: 0.92, pos: [1.2, 2.5, 7.2], target: [0, 1, 0], fov: 38 },

  /* 06 — Kembali ke aerial (penutup) */
  { at: 0.925, pos: [0, 20, 46], target: [0, 6, -3], fov: 35 },
  { at: 1.0, pos: [0, 16, 40], target: [0, 6, -3], fov: 34 },
];

/** Progres saat dunia interior menggantikan eksterior (tertutup tirai). */
export const INTERIOR_START = 0.7;
/** Progres saat dunia medis menggantikan interior (tertutup tirai). */
export const MEDICAL_START = 0.84;
/** Progres saat kamera kembali ke dunia eksterior (tertutup tirai). */
export const ENDING_START = 0.92;

/** Titik-titik tirai transisi; dipakai untuk menghitung opasitas veil. */
export const VEIL_POINTS = [INTERIOR_START, MEDICAL_START, ENDING_START];

export type StageScene = {
  id: number;
  label: string;
  start: number;
  end: number;
};

export const STAGE_SCENES: StageScene[] = [
  { id: 1, label: "Eksterior", start: 0.0, end: 0.3 },
  { id: 2, label: "Fasad", start: 0.3, end: 0.52 },
  { id: 3, label: "Pintu Masuk", start: 0.52, end: 0.7 },
  { id: 4, label: "Resepsionis", start: 0.7, end: 0.84 },
  { id: 5, label: "Lingkungan Medis", start: 0.84, end: 0.92 },
  { id: 6, label: "Penutup", start: 0.92, end: 1.0 },
];

/** Dunia 3D mana yang sedang aktif pada progres tertentu. */
export type World = "exterior" | "interior" | "medical";

export function worldAt(p: number): World {
  if (p >= MEDICAL_START && p < ENDING_START) return "medical";
  if (p >= INTERIOR_START && p < MEDICAL_START) return "interior";
  return "exterior";
}

function smoothstep(t: number) {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
}

export function sampleCamera(progress: number): {
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
} {
  const p = Math.min(1, Math.max(0, progress));

  let i = 0;
  while (i < CAMERA_KEYS.length - 2 && p > CAMERA_KEYS[i + 1].at) i++;

  const a = CAMERA_KEYS[i];
  const b = CAMERA_KEYS[i + 1];
  const span = Math.max(b.at - a.at, 1e-5);
  const t = smoothstep((p - a.at) / span);

  return {
    pos: [
      a.pos[0] + (b.pos[0] - a.pos[0]) * t,
      a.pos[1] + (b.pos[1] - a.pos[1]) * t,
      a.pos[2] + (b.pos[2] - a.pos[2]) * t,
    ],
    target: [
      a.target[0] + (b.target[0] - a.target[0]) * t,
      a.target[1] + (b.target[1] - a.target[1]) * t,
      a.target[2] + (b.target[2] - a.target[2]) * t,
    ],
    fov: a.fov + (b.fov - a.fov) * t,
  };
}
