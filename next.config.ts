import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();

const nextConfig: NextConfig = {
  // Las imágenes ya están optimizadas (WebP) y se sirven desde /public.
  images: { unoptimized: true },
  // Subida de fotos de producto desde el panel (hasta 5 MB por foto).
  experimental: { serverActions: { bodySizeLimit: "12mb" } },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/inicio", destination: "/", permanent: true },
      { source: "/catalogo", destination: "/tienda", permanent: true },
      { source: "/producto/producto-de-ejemplo", destination: "/producto/mesa-de-operaciones-86fm", permanent: true },
      { source: "/producto/2698", destination: "/producto/lampara-de-quirofano-2698", permanent: true },
      { source: "/producto/sensor-de-temperatura-plug-3-5-29-khoms", destination: "/producto/sensor-de-temperatura-plug-3-5-9-khoms", permanent: true },
    ];
  },
};

export default nextConfig;
