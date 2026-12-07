# Klinik CMC Medical Centre — Landing Page

Landing page sinematik untuk **Klinik CMC Medical Centre**, Desa Jalatrang, Kecamatan Cipaku, Kabupaten Ciamis, Jawa Barat.

Halaman dibangun sebagai satu pengalaman scroll: panggung 3D yang dikendalikan scroll (eksterior → fasad → pintu masuk → resepsionis → lingkungan medis → penutup), lalu section konten Tentang, Layanan, Fasilitas, BPJS, Alur Kunjungan, Lokasi, dan Kontak.

## Tautan

- **Demo live:** <https://sites.super.myninja.ai/54e44089-da7d-4779-8283-3d45082b3a53/530b2281/index.html>
- **Repo:** <https://github.com/RenzMc/cmc-medical-centre>

## Stack

| Lapisan | Teknologi |
| --- | --- |
| Framework | Next.js 15.5.29 (App Router) |
| UI | React 19.1.10, TypeScript 5.9.3 |
| Styling | Tailwind CSS v4 (`@theme` tokens, tanpa file config) |
| 3D | three.js 0.180, @react-three/fiber 9.3, @react-three/drei 10.7 |
| Animasi | GSAP 3.13 + ScrollTrigger, Lenis 1.3 (smooth scroll) |

## Menjalankan

```bash
npm install
npm run dev          # http://localhost:3000
```

Build produksi (mode server):

```bash
npm run build
npm start
```

Build statis (folder `out/`, untuk S3/Pages/Netlify):

```bash
npm run build:static            # disajikan dari root domain
npm run build:static:subpath    # contoh: disajikan dari /demo/cmc
```

Bila di-host di sub-path, isi `CMC_BASE_PATH` dengan sub-path tersebut. Nilai ini
dipakai `next.config.ts` (untuk `_next/*`) dan `src/lib/asset.ts` (untuk referensi
aset manual seperti `/models/*.glb` dan `/images/*.jpg`).

## Struktur

```
src/
  app/                 layout, page, globals.css (design tokens)
  components/
    3d/                CinematicStage, CameraRig, ExteriorScene, ReceptionScene,
                       MedicalScene, Model, textures, SceneBoundary
    navigation/        Navbar + menu mobile
    sections/          About, Services, Facilities, Bpjs, VisitFlow, Location,
                       Contact, Marquee, Footer
    ui/                SmoothScroll, komponen kecil lain
  config/
    site.ts            SATU-SATUNYA sumber fakta klinik (alamat, layanan, kontak)
    camera.ts          keyframe jalur kamera + pembagian scene/world
  lib/asset.ts         prefix basePath untuk aset manual
public/
  models/              50 GLB teroptimasi (meshopt + WebP), ~15 MB
  images/              gambar pendukung & poster fallback
docs/
  ASSET-LICENSES.md    lisensi tiap aset 3D (CC0 1.0, Mint.gg)
  CONTENT-VERIFICATION.md  sumber tiap fakta + daftar data yang sengaja tidak dibuat
```

## Keamanan

Versi dependensi sengaja dikunci pada rilis yang sudah dipatch untuk
**CVE-2025-66478 / CVE-2025-55182 (React2Shell, CVSS 10.0)**:

- `next@15.5.29` (minimum patched di jalur 15.5.x: 15.5.7)
- `react@19.1.10` / `react-dom@19.1.10` (minimum patched di jalur 19.1.x: 19.1.2)

Jangan menurunkan versi di bawah angka tersebut. Vercel menolak deploy bila
mendeteksi Next.js yang rentan.

## Catatan penting

**Konten.** Semua fakta klinik berada di `src/config/site.ts`. Tidak ada nomor
telepon, nama dokter, harga, statistik, atau testimoni yang dikarang. Nomor yang
beredar di direktori desa tidak dipublikasikan karena belum dikonfirmasi resmi —
semua kontak diarahkan ke Linktree klinik. Rincian sumber dan daftar konfirmasi
yang masih dibutuhkan ada di `docs/CONTENT-VERIFICATION.md`.

**Visual 3D.** Bangunan, interior, furnitur, dan peralatan medis adalah model
pihak ketiga berlisensi **CC0 1.0** dari Mint.gg, diunduh dan dioptimasi lokal.
Model bangunan adalah representasi konseptual, **bukan** replika Klinik CMC
Medical Centre; panggung 3D tidak mereproduksi denah, jumlah ruang, atau fasad
sebenarnya. Identitas CMC dibawa oleh lapisan UI (tipografi, warna, panel teks)
dan aksen kapur/navy pada geometri. Lisensi per aset: `docs/ASSET-LICENSES.md`.

**Aksesibilitas & performa.** Tiga tingkat kualitas (`?q=high|medium|low`),
`prefers-reduced-motion` dihormati, poster fallback untuk perangkat tanpa WebGL,
dan `SceneBoundary` untuk kegagalan muat scene.
