import type { NextConfig } from "next";

/**
 * Dua mode build:
 *
 * 1. Server / dev (default)
 *      npm run dev      → http://localhost:3000
 *      npm run build && npm start
 *
 * 2. Static export untuk hosting statis (S3, Pages, Netlify, dll.)
 *      CMC_EXPORT=1 CMC_BASE_PATH="" npm run build   → folder `out/`
 *      Bila situs disajikan dari sub-path, isi CMC_BASE_PATH dengan sub-path itu
 *      (tanpa garis miring di akhir), mis. CMC_BASE_PATH="/demo/cmc".
 *
 * `NEXT_PUBLIC_BASE_PATH` diteruskan ke `src/lib/asset.ts` agar referensi aset
 * manual (`/models/*.glb`, `/images/*.jpg`) ikut mendapat prefix yang benar.
 */
const isExport = process.env.CMC_EXPORT === "1";
const BASE_PATH = process.env.CMC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  ...(isExport
    ? {
        output: "export" as const,
        trailingSlash: true,
        basePath: BASE_PATH || undefined,
        assetPrefix: BASE_PATH || undefined,
        images: { unoptimized: true },
      }
    : {
        images: { formats: ["image/webp"] },
        async headers() {
          return [
            {
              source: "/models/:path*",
              headers: [
                { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
              ],
            },
            {
              source: "/images/:path*",
              headers: [
                { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
              ],
            },
          ];
        },
      }),
  env: {
    NEXT_PUBLIC_BASE_PATH: BASE_PATH,
  },
};

export default nextConfig;
