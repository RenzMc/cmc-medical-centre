# Sistem gerak: satu perjalanan scroll

Konsep: perjalanan pasien. Fasad -> resepsionis -> ruang layanan -> BPJS -> kunjungan -> kontak.
Benang lime (rel bab di kiri + garis seam di tiap bab) menyambung semuanya.

| Bab | Karakter | Berkas |
|---|---|---|
| Beranda | Kamera mendekati pintu, foto resepsionis terbuka | `components/hero/Hero.tsx` |
| Tentang | Foto resepsionis dari hero menyusut menjadi jendela (pin) | `lib/journey/about.ts` |
| Layanan | Foto ruang tersingkap lewat scrub, kata latar bergeser | `lib/journey/rooms.ts` |
| BPJS | "BPJS" dan "Umum" bertemu, jalan ambulans tergambar (pin) | `lib/journey/care.ts` |
| Kunjungan | Langkah menyala di benang, peta terbuka dari tirai | `lib/journey/visit.ts` |
| Kontak | Footer tersingkap seperti tirai | `lib/journey/footer.ts` |

Bersama: `lib/journey/core.ts` (SCRUB, `depth` via `data-depth`, `recede`, `enter`, `splitWords`),
`lib/journey/rail.ts`, `lib/journey/reveals.ts`, orkestrator `components/ui/Journey.tsx`.

Lapisan bersama: `components/ui/Layers.tsx` (latar, tengah, depan) digerakkan `depth()`;
`portal()` membuka tiap bab baru (Layanan, BPJS, Kunjungan) seperti ambang pintu.

## Mode (`html[data-scene]`, diset skrip di `<head>` sebelum cat pertama)
- `full`: lebar >= 900px dan tinggi >= 620px. Panggung berpin lewat CSS sticky (bukan pin spacer), jadi tanpa layout shift.
- `lite`: ponsel / layar pendek. Tanpa pin; jalan, benang, tirai peta tetap hidup.
- `off`: prefers-reduced-motion atau GSAP gagal. Komposisi diam, semua konten terlihat.

## Aturan
- Hanya transform, opacity, clip-path (+ variabel CSS pada elemen kecil). Tidak ada animasi layout.
- Keadaan awal timeline ditetapkan lewat `enter()` (set eksplisit): `fromTo` + stagger di dalam
  timeline hanya me-render elemen pertama.
- Elemen di panggung berpin tidak boleh memakai `data-reveal`; semuanya digerakkan timeline bab.
- Semua tween dibuat di dalam `gsap.matchMedia`, sehingga dibersihkan otomatis saat breakpoint berubah.
