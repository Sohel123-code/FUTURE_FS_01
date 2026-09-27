import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { SEO_PAGES, SITE_URL } from "../src/data/seo.mjs";

const titles = new Set();
const descriptions = new Set();
const localAssets = new Set();
for (const route of Object.keys(SEO_PAGES)) {
  const filename = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  const html = await readFile(resolve("dist", filename), "utf8");
  const head = html.split("</head>")[0];
  assert.equal((head.match(/<title>/g) || []).length, 1, `${route}: one title`);
  assert.equal(
    (head.match(/rel="canonical"/g) || []).length,
    1,
    `${route}: one canonical`,
  );
  assert.ok(
    head.includes(`rel="canonical" href="${SITE_URL}${route}"`),
    `${route}: canonical matches URL`,
  );
  assert.ok(!head.includes("noindex"), `${route}: permits indexing`);
  titles.add(head.match(/<title>(.*?)<\/title>/s)?.[1]);
  descriptions.add(head.match(/name="description" content="([^"]+)"/)?.[1]);
  assert.match(
    html,
    /<div id="root"><[a-z]/,
    `${route}: content exists without JavaScript`,
  );
  assert.equal(
    (html.match(/<h1[ >]/g) || []).length,
    1,
    `${route}: one main heading`,
  );
  assert.ok(
    !html.includes("reveal-pending"),
    `${route}: static content is visible`,
  );
  assert.ok(
    !html.includes('class="page-transition'),
    `${route}: no static overlay`,
  );
  assert.ok(!html.includes("/src/"), `${route}: no unbuilt source assets`);
  const schema = JSON.parse(
    head.match(
      /<script id="portfolio-schema" type="application\/ld\+json">(.*?)<\/script>/s,
    )?.[1],
  );
  const person = schema["@graph"].find((item) => item["@type"] === "Person");
  const page = schema["@graph"].find(
    (item) => item.url === `${SITE_URL}${route}` && item.isPartOf,
  );
  assert.equal(person.name, "Md Khaja Eshaq");
  assert.ok(page, `${route}: structured page matches canonical`);
  if (page["@type"] === "ProfilePage")
    assert.equal(page.mainEntity["@id"], person["@id"]);
  const image = head.match(/property="og:image" content="([^"]+)"/)?.[1];
  assert.ok(image?.startsWith(`${SITE_URL}/`));
  localAssets.add(new URL(image).pathname);
  for (const match of html.matchAll(/(?:src|href)="(\/assets\/[^"#]+)"/g))
    localAssets.add(match[1]);
  console.log(
    `PASS: ${route} has crawlable HTML, unique metadata and linked identity data`,
  );
}
assert.equal(titles.size, 6, "Every page has a unique title");
assert.equal(descriptions.size, 6, "Every page has a unique description");
for (const asset of localAssets)
  await access(
    resolve(
      "dist",
      decodeURIComponent(asset.slice(1).replaceAll("&amp;", "&")),
    ),
  );

const missing = await readFile("dist/404.html", "utf8");
assert.match(missing, /name="robots" content="noindex, follow"/);
assert.ok(
  !missing.includes('rel="canonical"'),
  "404 does not canonicalize to the homepage",
);
const sitemap = await readFile("dist/sitemap.xml", "utf8");
assert.deepEqual(
  [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]),
  Object.keys(SEO_PAGES).map((route) => `${SITE_URL}${route}`),
);
const deploy = JSON.parse(await readFile("vercel.json", "utf8"));
assert.equal(deploy.cleanUrls, true);
assert.ok(
  !deploy.rewrites,
  "Static routes must not all rewrite to the homepage",
);
assert.match(await readFile("dist/robots.txt", "utf8"), /Allow: \/\s/);
console.log(
  `PASS: ${localAssets.size} referenced assets exist; sitemap, robots and 404 configuration are valid`,
);
