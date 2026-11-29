// Menu shows "Journal" only once a post exists (decided 2026-11-29): counted at build time and inlined for the
// client-side menu, so the link appears automatically with the first post and never leads to an empty page.
import { existsSync, readdirSync } from "node:fs";
const HAS_JOURNAL = existsSync("content/blog") && readdirSync("content/blog").some((f) => f.endsWith(".json") && !f.startsWith("_"));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  env: { NEXT_PUBLIC_HAS_JOURNAL: HAS_JOURNAL ? "1" : "" },
};

export default nextConfig;
