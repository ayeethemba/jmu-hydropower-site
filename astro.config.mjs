// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages: the deploy workflow sets SITE_URL and BASE_PATH from
// actions/configure-pages, so the same config works for a project page
// (https://<org>.github.io/<repo>/) or a custom domain (base "/").
// Locally both fall back to serving from "/".
export default defineConfig({
  site: process.env.SITE_URL || "https://localhost",
  base: process.env.BASE_PATH || "/",
  output: "static",
  trailingSlash: "ignore",
  vite: {
    plugins: [tailwindcss()],
  },
});
