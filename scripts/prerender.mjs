import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { SEO_PAGES, renderSeoHead, SITE_URL } from "../src/data/seo.mjs";

// Keep the server renderer outside the deployable dist directory.
const rendererDirectory = resolve(".cache/prerender");
await build({
  build: {
    ssr: "src/entry-server.jsx",
    outDir: rendererDirectory,
    emptyOutDir: false,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "render.mjs" } },
  },
});
const { render } = await import(
  pathToFileURL(resolve(rendererDirectory, "render.mjs")).href
);
const template = await readFile("dist/index.html", "utf8");
const headBlock = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/;
if (!headBlock.test(template) || !template.includes('<div id="root"></div>')) {
  throw new Error("The HTML template is missing the SEO block or React root.");
}

for (const route of [...Object.keys(SEO_PAGES), "/404"]) {
  const html = template
    .replace(
      headBlock,
      () => `<!-- seo:start -->\n${renderSeoHead(route)}\n<!-- seo:end -->`,
    )
    .replace(
      '<div id="root"></div>',
      () => `<div id="root">${render(route)}</div>`,
    );
  const filename = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  await writeFile(resolve("dist", filename), html);
  console.log(`Prerendered ${route}`);
}

// Omit fabricated last-modified dates; route URLs are the source of truth.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(
  SEO_PAGES,
)
  .map((route) => `  <url><loc>${SITE_URL}${route}</loc></url>`)
  .join("\n")}\n</urlset>\n`;
await writeFile("dist/sitemap.xml", sitemap);
