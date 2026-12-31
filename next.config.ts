import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { minimumCacheTTL: 60 * 60 * 24 * 31 },
  // Old .html URLs keep working and point to the new routes.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/index-slider.html", destination: "/", permanent: true },
      { source: "/:page([a-z0-9-]+).html", destination: "/:page", permanent: true },
    ];
  },
};

export default nextConfig;
