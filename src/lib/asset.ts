/**
 * Prefix aset statis dengan `basePath` saat situs di-host di sub-path
 * (mis. static export ke S3/Pages). Saat dev/basePath kosong, fungsi ini
 * mengembalikan path apa adanya.
 *
 * Next.js otomatis memberi prefix pada `_next/*`, `next/link`, dan `next/image`,
 * tetapi TIDAK pada string biasa seperti `src="/images/x.webp"`. Karena itu
 * semua referensi aset manual harus lewat helper ini.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
