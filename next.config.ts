import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
      { protocol: "https", hostname: "maps.googleapis.com" },
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
    ],
    minimumCacheTTL: 86400,
  },
  async redirects() {
    return [
      {
        source: "/book",
        destination:
          "https://wa.me/94706459413?text=Hi%20Ominiyet!%20I'd%20like%20to%20make%20a%20reservation.",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
