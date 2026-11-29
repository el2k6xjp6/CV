import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `pnpm build` writes plain HTML/assets to `out/`,
  // which Cloudflare Pages serves directly (no Next.js adapter needed).
  output: "export",
  // Lets app/global-not-found.tsx render its own <html>, since each language has its own root layout.
  experimental: { globalNotFound: true },
};

export default nextConfig;
