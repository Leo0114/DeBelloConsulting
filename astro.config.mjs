// @ts-check
import { defineConfig } from "astro/config";
import netlify from "@astrojs/netlify";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import robotsTxt from "astro-robots-txt";

// El dominio alimenta canonical, sitemap, robots y Open Graph.
// Netlify define URL en cada build; SITE_URL permite fijarlo a mano.
const site = process.env.SITE_URL ?? process.env.URL ?? "http://localhost:4321";

export default defineConfig({
  site,
  // Las páginas se sirven estáticas. Cuando llegue Better Auth, su ruta
  // /api/auth/[...all] usará `export const prerender = false`.
  output: "static",
  adapter: netlify({ imageCDN: false }),
  integrations: [
    react(),
    robotsTxt(),
    sitemap({ filter: (page) => !page.includes("/login") }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
