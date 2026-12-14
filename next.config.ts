import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Staré adresy eshopu
  async redirects() {
    return [
      { source: "/products", destination: "/archiv", permanent: false },
      { source: "/product/:id", destination: "/archiv", permanent: false },
      { source: "/wishlist", destination: "/archiv", permanent: false },
      { source: "/checkout", destination: "/", permanent: false },
      { source: "/lock", destination: "/", permanent: false },
      { source: "/admin/login", destination: "/admin", permanent: false },
    ];
  },
};

export default nextConfig;
