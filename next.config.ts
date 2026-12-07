import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statik çıktı: `npm run build` sonrası tüm site `out/` klasörüne üretilir
  output: "export",
  // /hakkimizda -> /hakkimizda/index.html (her statik sunucuda sorunsuz çalışır)
  trailingSlash: true,
  // Varsayılan görsel optimizasyonu sunucu ister; statik export'ta kapalı
  images: {
    unoptimized: true,
  },
  turbopack: {
    // Üst klasörde (zecosia) ayrı bir proje/lockfile var; kökü bu klasöre sabitle
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
