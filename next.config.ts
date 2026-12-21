import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["better-sqlite3", "bcrypt"],
  async redirects() {
    return [
      { source: "/shop_page", destination: "/shop", permanent: true },
      { source: "/shop_page/:id", destination: "/shop/:id", permanent: true },
    ];
  },
};

export default nextConfig;
