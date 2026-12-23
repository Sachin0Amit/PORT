import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Self-contained production server (`.next/standalone/server.js`) — used by
  // hosting platforms; `npm run dev` / `next start` are unaffected.
  output: "standalone",
};

export default nextConfig;
