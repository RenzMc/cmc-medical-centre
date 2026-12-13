/**
 * Latar tetap yang dimiliki seluruh halaman.
 *
 * Satu lapisan warna, satu cahaya yang bergeser sangat lambat mengikuti gulir,
 * satu bayangan tepi, dan satu butir halus. Warnanya ditulis oleh ScrollDirector
 * ke `--atmo`; tidak ada bagian lain yang boleh mengubah latar halaman, sehingga
 * peralihan antarbab selalu mulus dan tidak pernah ada dua latar bertumpuk.
 *
 * `aria-hidden` karena seluruh isinya murni visual.
 */
export function Atmosphere() {
  return (
    <div className="atmosphere" aria-hidden="true">
      <div className="atmo-glow" />
      <div className="atmo-vignette" />
      <div className="atmo-grain" />
    </div>
  );
}
