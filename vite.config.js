import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { renderSeoHead } from "./src/data/seo.mjs";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "portfolio-seo",
      transformIndexHtml(html) {
        return html.replace(
          /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/,
          () => `<!-- seo:start -->\n${renderSeoHead("/")}\n<!-- seo:end -->`,
        );
      },
    },
  ],
  base: "/",
  build: {
    outDir: "dist",
    assetsDir: "assets",
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
  assetsInclude: ["**/*.pdf"],
});
