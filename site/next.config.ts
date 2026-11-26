import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Link antigo do rodapé do site WordPress
  async redirects() {
    return [{ source: "/repositorio", destination: "/dissertacoes", permanent: true }];
  },
  // Hospedagem sem domínio próprio: o navegador fala só com o site (/api) e o site repassa à API,
  // assim o cookie de login (SameSite=Strict) continua valendo. Em dev, sem API_URL, nada muda.
  async rewrites() {
    return process.env.API_URL ? [{ source: "/api/:path*", destination: `${process.env.API_URL}/:path*` }] : [];
  },
  partialPrefetching: true,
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
