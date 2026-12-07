# ASSET-LICENSES.md — Klinik CMC Medical Centre

Dokumen ini mencatat **seluruh aset 3D** yang digunakan pada landing page Klinik CMC Medical Centre,
beserta sumber, lisensi, dan status penggunaan komersialnya.

## Ringkasan

| Item | Nilai |
|---|---|
| Total aset 3D | 49 model |
| Format akhir | GLB (glTF 2.0 binary), kompresi geometri **meshopt**, tekstur **WebP** |
| Lisensi | **CC0 1.0 Universal (Public Domain Dedication)** — 100% aset |
| Penggunaan komersial | Diizinkan untuk seluruh aset |
| Kewajiban atribusi | Tidak ada (atribusi tetap dicantumkan sebagai praktik baik) |
| Sumber | [Mint.gg Free 3D Models](https://mint.gg/free-3d-models) — katalog publik, tanpa akun, unduhan langsung |
| Ukuran total | 15 MB (setelah optimasi, dari 93 MB berkas asli) |

## Pernyataan Lisensi

Seluruh model diunduh dari katalog publik Mint.gg yang mendistribusikan aset di bawah
**Creative Commons Zero v1.0 Universal (CC0 1.0)**. CC0 melepaskan karya ke domain publik:
penggunaan pribadi maupun komersial, modifikasi, dan redistribusi diizinkan **tanpa kewajiban atribusi**.

Kami **tidak mengklaim hak cipta** atas model 3D mana pun di atas. Hak cipta tetap milik kreator asli.
Atribusi di bawah ini disediakan secara sukarela untuk transparansi dan penghormatan terhadap kreator.

> Catatan: metadata `creator` pada katalog Mint.gg tidak selalu mencantumkan nama perorangan.
> Karena itu kolom "Kreator" diisi dengan penyedia katalog. Nama kreator individual dapat dilihat
> pada halaman sumber masing-masing aset.

## Catatan Penting Mengenai Representasi Bangunan

Model `hospital-building` adalah **bangunan rumah sakit generik (konseptual)**, **bukan** gedung
Klinik CMC Medical Centre yang sebenarnya. Model ini digunakan sebagai representasi visual
konseptual untuk pengalaman 3D. Website tidak menyatakan bahwa model tersebut adalah bangunan fisik
klinik. Foto bangunan asli (jika tersedia dari pihak klinik) harus menggantikan atau melengkapi
representasi ini pada revisi berikutnya.

## Proses Optimasi

Seluruh berkas asli (2,3 MB rata-rata) dioptimasi dengan `gltf-transform`:

1. `weld` — menggabungkan vertex duplikat
2. `prune` — membuang data tak terpakai
3. `textureCompress` — tekstur ke WebP, maksimum 1024 px
4. `meshopt` — kompresi geometri (dekoder: `MeshoptDecoder` dari `three-stdlib`)

Hasil: **93 MB → 15 MB (-84%)** tanpa perubahan siluet yang berarti.

---

## A. Eksterior & Lingkungan

| # | Aset | Berkas lokal | Sumber (Mint.gg) | Kreator | Format | Lisensi | Komersial | Atribusi | Tri | Ukuran |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Hospital Building | `public/models/exterior/hospital-building.glb` | [hospital-building](https://mint.gg/free-3d-models/hospital-building) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,690 | 415 KB |
| 2 | Large City Hospital | `public/models/exterior/large-city-hospital.glb` | [large-city-hospital](https://mint.gg/free-3d-models/large-city-hospital) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,522 | 417 KB |
| 3 | Modern School Building | `public/models/exterior/modern-school-building.glb` | [modern-school-building](https://mint.gg/free-3d-models/modern-school-building) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 18,934 | 347 KB |
| 4 | Asphalt Road Segment | `public/models/exterior/asphalt-road-segment.glb` | [asphalt-road-segment](https://mint.gg/free-3d-models/asphalt-road-segment) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,740 | 185 KB |
| 5 | Concrete Street Planter | `public/models/exterior/concrete-street-planter.glb` | [concrete-street-planter](https://mint.gg/free-3d-models/concrete-street-planter) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,708 | 404 KB |
| 6 | Park Bench | `public/models/exterior/park-bench.glb` | [park-bench](https://mint.gg/free-3d-models/park-bench) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,578 | 284 KB |
| 7 | Concrete Sphere Bollard | `public/models/exterior/concrete-sphere-bollard.glb` | [concrete-sphere-bollard](https://mint.gg/free-3d-models/concrete-sphere-bollard) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,942 | 137 KB |
| 8 | Green Grass Clump | `public/models/exterior/green-grass-clump.glb` | [green-grass-clump](https://mint.gg/free-3d-models/green-grass-clump) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 18,910 | 389 KB |
| 9 | Boxwood Hedge Section | `public/models/exterior/boxwood-hedge-section.glb` | [boxwood-hedge-section](https://mint.gg/free-3d-models/boxwood-hedge-section) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,430 | 396 KB |
| 10 | Round Green Bush | `public/models/exterior/round-green-bush.glb` | [round-green-bush](https://mint.gg/free-3d-models/round-green-bush) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,150 | 463 KB |
| 11 | Mango Tree | `public/models/exterior/mango-tree.glb` | [mango-tree](https://mint.gg/free-3d-models/mango-tree) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,430 | 399 KB |
| 12 | Teak Tree | `public/models/exterior/teak-tree.glb` | [teak-tree](https://mint.gg/free-3d-models/teak-tree) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 18,650 | 372 KB |
| 13 | Banyan Tree | `public/models/exterior/banyan-tree.glb` | [banyan-tree](https://mint.gg/free-3d-models/banyan-tree) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,024 | 541 KB |
| 14 | Palm Tree Cluster | `public/models/exterior/palm-tree-cluster.glb` | [palm-tree-cluster](https://mint.gg/free-3d-models/palm-tree-cluster) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,028 | 446 KB |
| 15 | Italian Cypress Tree | `public/models/exterior/italian-cypress-tree.glb` | [italian-cypress-tree](https://mint.gg/free-3d-models/italian-cypress-tree) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 18,498 | 418 KB |
| 16 | Magenta Bougainvillea Plant | `public/models/exterior/magenta-bougainvillea-plant.glb` | [magenta-bougainvillea-plant](https://mint.gg/free-3d-models/magenta-bougainvillea-plant) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,308 | 481 KB |
| 17 | White Ambulance | `public/models/exterior/white-ambulance.glb` | [white-ambulance](https://mint.gg/free-3d-models/white-ambulance) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,396 | 308 KB |
| 18 | Beige Sedan Car | `public/models/exterior/beige-sedan-car.glb` | [beige-sedan-car](https://mint.gg/free-3d-models/beige-sedan-car) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,594 | 318 KB |
| 19 | Black SUV | `public/models/exterior/black-suv.glb` | [black-suv](https://mint.gg/free-3d-models/black-suv) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,974 | 332 KB |
| 20 | City Transit Bus | `public/models/exterior/city-transit-bus.glb` | [city-transit-bus](https://mint.gg/free-3d-models/city-transit-bus) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,446 | 301 KB |


## B. Interior (Resepsionis, Ruang Tunggu, Ruang Periksa)

| # | Aset | Berkas lokal | Sumber (Mint.gg) | Kreator | Format | Lisensi | Komersial | Atribusi | Tri | Ukuran |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Open Plan Office Interior | `public/models/interior/open-plan-office-interior.glb` | [open-plan-office-interior](https://mint.gg/free-3d-models/open-plan-office-interior) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,290 | 398 KB |
| 2 | Hospital Waiting Room Chairs | `public/models/interior/hospital-waiting-room-chairs.glb` | [hospital-waiting-room-chairs](https://mint.gg/free-3d-models/hospital-waiting-room-chairs) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,812 | 291 KB |
| 3 | Wooden Office Desk | `public/models/interior/wooden-office-desk.glb` | [wooden-office-desk](https://mint.gg/free-3d-models/wooden-office-desk) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,078 | 194 KB |
| 4 | Executive Leather Office Chair | `public/models/interior/executive-leather-office-chair.glb` | [executive-leather-office-chair](https://mint.gg/free-3d-models/executive-leather-office-chair) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,796 | 234 KB |
| 5 | Sideboard Buffet Cabinet | `public/models/interior/sideboard-buffet-cabinet.glb` | [sideboard-buffet-cabinet](https://mint.gg/free-3d-models/sideboard-buffet-cabinet) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,648 | 199 KB |
| 6 | Tall White Bookcase | `public/models/interior/tall-white-bookcase.glb` | [tall-white-bookcase](https://mint.gg/free-3d-models/tall-white-bookcase) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,368 | 349 KB |
| 7 | Wooden Console Table | `public/models/interior/wooden-console-table.glb` | [wooden-console-table](https://mint.gg/free-3d-models/wooden-console-table) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,082 | 189 KB |
| 8 | Office Water Cooler | `public/models/interior/office-water-cooler.glb` | [office-water-cooler](https://mint.gg/free-3d-models/office-water-cooler) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,182 | 175 KB |
| 9 | Potted Monstera Plant | `public/models/interior/potted-monstera-plant.glb` | [potted-monstera-plant](https://mint.gg/free-3d-models/potted-monstera-plant) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,280 | 336 KB |
| 10 | Potted Areca Palm | `public/models/interior/potted-areca-palm.glb` | [potted-areca-palm](https://mint.gg/free-3d-models/potted-areca-palm) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,744 | 505 KB |
| 11 | Potted Snake Plant | `public/models/interior/potted-snake-plant.glb` | [potted-snake-plant](https://mint.gg/free-3d-models/potted-snake-plant) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 18,572 | 265 KB |


## C. Peralatan Medis

| # | Aset | Berkas lokal | Sumber (Mint.gg) | Kreator | Format | Lisensi | Komersial | Atribusi | Tri | Ukuran |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Adjustable Hospital Bed | `public/models/medical/adjustable-hospital-bed.glb` | [adjustable-hospital-bed](https://mint.gg/free-3d-models/adjustable-hospital-bed) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,814 | 280 KB |
| 2 | Hospital Exam Table | `public/models/medical/hospital-exam-table.glb` | [hospital-exam-table](https://mint.gg/free-3d-models/hospital-exam-table) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,666 | 193 KB |
| 3 | Hospital Patient Monitor | `public/models/medical/hospital-patient-monitor.glb` | [hospital-patient-monitor](https://mint.gg/free-3d-models/hospital-patient-monitor) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,174 | 176 KB |
| 4 | Hospital Privacy Screen | `public/models/medical/hospital-privacy-screen.glb` | [hospital-privacy-screen](https://mint.gg/free-3d-models/hospital-privacy-screen) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,390 | 260 KB |
| 5 | Medical Crash Cart | `public/models/medical/medical-crash-cart.glb` | [medical-crash-cart](https://mint.gg/free-3d-models/medical-crash-cart) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,942 | 287 KB |
| 6 | Medical Ventilator Machine | `public/models/medical/medical-ventilator-machine.glb` | [medical-ventilator-machine](https://mint.gg/free-3d-models/medical-ventilator-machine) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,800 | 221 KB |
| 7 | Portable Medical Defibrillator | `public/models/medical/portable-medical-defibrillator.glb` | [portable-medical-defibrillator](https://mint.gg/free-3d-models/portable-medical-defibrillator) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,116 | 282 KB |
| 8 | Medical Oxygen Cylinder | `public/models/medical/medical-oxygen-cylinder.glb` | [medical-oxygen-cylinder](https://mint.gg/free-3d-models/medical-oxygen-cylinder) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,636 | 220 KB |
| 9 | IV Fluid Bag | `public/models/medical/iv-fluid-bag.glb` | [iv-fluid-bag](https://mint.gg/free-3d-models/iv-fluid-bag) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 18,628 | 231 KB |
| 10 | Blood Pressure Monitor | `public/models/medical/blood-pressure-monitor.glb` | [blood-pressure-monitor](https://mint.gg/free-3d-models/blood-pressure-monitor) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,672 | 178 KB |
| 11 | X-Ray Machine | `public/models/medical/x-ray-machine.glb` | [x-ray-machine](https://mint.gg/free-3d-models/x-ray-machine) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,760 | 306 KB |
| 12 | Surgical Operating Light | `public/models/medical/surgical-operating-light.glb` | [surgical-operating-light](https://mint.gg/free-3d-models/surgical-operating-light) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,710 | 203 KB |
| 13 | Infant Incubator | `public/models/medical/infant-incubator.glb` | [infant-incubator](https://mint.gg/free-3d-models/infant-incubator) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,964 | 240 KB |
| 14 | Laboratory Microscope | `public/models/medical/laboratory-microscope.glb` | [laboratory-microscope](https://mint.gg/free-3d-models/laboratory-microscope) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,668 | 270 KB |
| 15 | Steel Wheelchair | `public/models/medical/steel-wheelchair.glb` | [steel-wheelchair](https://mint.gg/free-3d-models/steel-wheelchair) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 18,894 | 344 KB |
| 16 | Forearm Crutch | `public/models/medical/forearm-crutch.glb` | [forearm-crutch](https://mint.gg/free-3d-models/forearm-crutch) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 19,766 | 210 KB |
| 17 | Digital Thermometer | `public/models/medical/digital-medical-thermometer.glb` | [digital-medical-thermometer](https://mint.gg/free-3d-models/digital-medical-thermometer) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 18,562 | 149 KB |
| 18 | Fingertip Pulse Oximeter | `public/models/medical/fingertip-pulse-oximeter.glb` | [fingertip-pulse-oximeter](https://mint.gg/free-3d-models/fingertip-pulse-oximeter) | Mint.gg (kontributor katalog) | GLB (glTF 2.0, meshopt + WebP) | CC0 1.0 Universal | Ya | Tidak wajib | 18,812 | 221 KB |


---

## D. Aset Non-3D

| Aset | Sumber | Lisensi | Catatan |
|---|---|---|---|
| Peta lokasi | Google Maps Embed | Syarat layanan Google | Iframe resmi, tanpa API key |
| Ikon antarmuka | Digambar sendiri (SVG inline) | Milik proyek | — |
| Tipografi | Google Fonts (Plus Jakarta Sans, Inter) | SIL Open Font License 1.1 | Dimuat via `next/font` |
| Pola/gradien latar | CSS murni | Milik proyek | — |

## E. Aset yang Tidak Digunakan

Beberapa aset diunduh untuk evaluasi namun tidak dipakai pada build final
(mis. `modern-school-building`, `city-transit-bus`, `large-city-hospital`) karena tidak sesuai
konteks atau berlebihan untuk anggaran performa. Aset tetap disimpan di repositori agar dapat
digunakan pada iterasi desain berikutnya, dengan lisensi yang sama (CC0).

## F. Verifikasi

- [x] Setiap berkas diunduh langsung dari CDN resmi Mint.gg (`cdn.mint.gg/owned-artifacts/...`)
- [x] Header biner diperiksa: magic `glTF`, versi 2
- [x] Setiap model dirender di Three.js dan diperiksa secara visual
- [x] Lisensi CC0 dikonfirmasi pada halaman sumber masing-masing aset
- [x] Tidak ada aset berlisensi NC, editorial-only, atau berbayar
