# Google Search setup for eshaq.me

The production build now renders all six pages to HTML, with page-specific titles, descriptions, canonical URLs and Person/WebSite/page structured data. It uses the real portrait and the social profile URLs already displayed in the portfolio. The build generates the sitemap from the same route list.

## Deploy the changes

Run `npm run build` and `npm run check:seo`, then deploy this version through the existing Vercel project. Vercel must use `npm run build` and publish `dist` (already configured in `vercel.json`). Do not restore the previous catch-all rewrite to `/index.html`: each page now has its own HTML file. `cleanUrls` serves `about.html` at `/about`, for example.

After deployment, check that:

- `https://www.eshaq.me/` and all five navigation destinations load directly.
- View Source on `/about` contains the About title, its own canonical URL and the biography before JavaScript runs.
- `https://www.eshaq.me/md-khaja-eshaq.webp` serves the portrait as an image.
- `/robots.txt` and `/sitemap.xml` load, and an unknown URL returns HTTP 404.
- `https://eshaq.me/` redirects to `https://www.eshaq.me/`.

## Verify Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console) using the Google account that should manage the site.
2. Add a **Domain** property for `eshaq.me` (without `https://` or `www`).
3. Copy Google's exact verification TXT record into the DNS provider for the domain, then select **Verify**. Keep this record after verification. If DNS access is unavailable, use the URL-prefix property `https://www.eshaq.me/` and Google's HTML-file verification; place the supplied file unchanged in `public/`, deploy and verify.
4. In **Sitemaps**, submit `https://www.eshaq.me/sitemap.xml`.
5. In **URL inspection**, inspect `https://www.eshaq.me/`, run **Test live URL**, and select **Request indexing** if the test succeeds. Check `/about` too.
6. Monitor **Page indexing** for exclusions and **Performance** for the query `md khaja eshaq`. Do not repeatedly request indexing for the same URL.

Verification is tied to your Google account and domain access; it has not been completed by the code changes.

## Help people discover the portfolio

Add `https://www.eshaq.me/` to your own LinkedIn website field and GitHub profile/README, using your real name consistently. Keep project descriptions and credentials accurate and current. These profile changes are separate from the website and have not been made automatically.

Google controls indexing and ranking. These fixes improve crawlability and identity signals; they do not guarantee the first position. Crawling can take days to weeks, and ranking changes can take longer.

References: [Google's SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), [ownership verification](https://support.google.com/webmasters/answer/9008080), [requesting a recrawl](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
