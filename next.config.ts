import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Solo dejamos los formatos, ya que Next.js no acepta 'quality' global aquí.
    formats: ["image/avif", "image/webp"],

    // Esto ayuda a que genere versiones para pantallas muy nítidas (Retina/4K)
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
};

export default nextConfig;
