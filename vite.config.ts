import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import site from "./site.config.json";

// Fills the public address into index.html and writes robots.txt + sitemap.xml.
// When the domain changes, edit site.config.json only.
const seo = (): Plugin => ({
  name: "fusionfronts-seo",
  transformIndexHtml: {
    order: "pre",
    handler: (html) => html.split("__SITE_URL__").join(site.url),
  },
  generateBundle(options) {
    if (options.dir?.endsWith("dist-ssr")) return;
    this.emitFile({
      type: "asset",
      fileName: "robots.txt",
      source: `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
    });
    this.emitFile({
      type: "asset",
      fileName: "sitemap.xml",
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", "/privacy", "/terms"].map((p) => `  <url><loc>${site.url}${p}</loc></url>\n`).join("")}</urlset>\n`,
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    seo(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
