import type { NextConfig } from "next";

/**
 * GITHUB_PAGES=true  → statička verzija za GitHub Pages (probni link).
 *   Forma za rezervacije tada nije aktivna (nema servera) i posetilac
 *   dobija poruku da pozove telefonom.
 * Bez te promenljive  → puna verzija (Vercel / Node server).
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isPages
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        images: {
          formats: ["image/avif", "image/webp"],
          deviceSizes: [420, 640, 768, 1024, 1280, 1600, 1920, 2560],
          minimumCacheTTL: 60 * 60 * 24 * 30,
        },
        async redirects() {
          return [
            { source: "/", destination: "/sr", permanent: false },
            { source: "/en/menu", destination: "/en/jelovnik", permanent: true },
          ];
        },
      }),
};

export default nextConfig;
