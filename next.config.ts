import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/book",
        destination: "https://wa.me/94706459413?text=Hi%20Ominiyet!%20I'd%20like%20to%20make%20a%20reservation.",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;