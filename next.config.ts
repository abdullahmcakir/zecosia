import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Docker imajı için: .next/standalone altında kendi kendine yeten bir sunucu üretir
  output: "standalone",
};

export default nextConfig;
