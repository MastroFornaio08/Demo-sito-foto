import type { NextConfig } from "next";

/**
 * Sito in export statico: `npm run build` genera la cartella `out/`
 * con HTML, CSS, JS e immagini, pubblicabile su Cloudflare Pages
 * (o qualsiasi hosting statico) senza server Node.
 */
const nextConfig: NextConfig = {
  output: "export",
  poweredByHeader: false,
  images: {
    // Con l'export statico non c'è il server di Next per ottimizzare le immagini:
    // i file vengono serviti così come sono. Usa `npm run optimize:images`
    // dopo aver aggiunto/sostituito le foto in public/images.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
