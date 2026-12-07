import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  async redirects() {
    // Old quantumsystems.tech paths, in case that domain is later pointed here.
    return [
      { source: "/Source%20code/sales.html", destination: "/refurbished-laptops", permanent: true },
      { source: "/Source%20code/serviceform.html", destination: "/contact", permanent: true },
      { source: "/Source%20code/salesform.html", destination: "/contact", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
