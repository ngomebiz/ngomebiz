# NgomeBiz landing page

Static, single-page marketing site. Plain HTML + Tailwind CSS v4 (compiled, no CDN).

```
pnpm install
pnpm dev      # watch Tailwind while editing site/index.html
pnpm build    # minified CSS + og-image.png + apple-touch-icon.png
pnpm serve    # preview site/ locally
```

## Deploy (Cloudflare Workers)

Config is in `wrangler.jsonc`; it serves `site/` as static assets.

```
pnpm exec wrangler login   # once
pnpm preview:cf            # build + run locally on the Workers runtime
pnpm release               # build + deploy to Cloudflare
```

`pnpm deploy` is a built-in pnpm command, so the deploy script is called `release`.
It deploys to ngomebiz.com and www.ngomebiz.com (custom domains under `routes` in `wrangler.jsonc`); `src/worker.js` 301-redirects www to the apex.

## Before launch
- SEO: verify ngomebiz.com in Google Search Console and submit `https://ngomebiz.com/sitemap.xml`; bump `lastmod` in `site/sitemap.xml` when content changes
- Google Play: replace the "coming soon" badges in `site/index.html` with links, and add `Android` to `operatingSystem`
- Footer: WhatsApp number, social URLs, /privacy and /terms pages
- Testimonials are placeholders: replace with real, permissioned quotes
- Have a native speaker review the Kiswahili hero copy
