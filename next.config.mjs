/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export — Hostinger web hosting serves plain files (no Node
  // server), so the whole site is pre-rendered into ./out at build time.
  output: "export",
  // Emit each page as folder/index.html so Apache/LiteSpeed resolves
  // /waitlist/ natively, without rewrite rules.
  trailingSlash: true,
  images: {
    // next/image's optimizer needs a server; the export must not rely on it.
    unoptimized: true,
    remotePatterns: [],
  },
};

export default nextConfig;
