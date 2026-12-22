# ToolVedika SEO Tools (`seo.toolvedika.com`)

A complete, static-exportable Next.js App Router platform featuring **60 client-side SEO tools** across Meta Tags & SERP, Keyword & Content SEO, Technical SEO, Schema & Structured Data, and Search & SEO Utilities.

## Tech Stack

- **Framework:** Next.js 15 (App Router, `output: "export"`, `trailingSlash: true`)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Icons:** `lucide-react`
- **Testing:** Vitest
- **Hosting:** Cloudflare Pages (static `out/` directory)

## Local Development

Requires **Node.js 20.9+** (Node 22 recommended).

```bash
npm install
npm run dev
```

## Verification Commands

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Running `npm run build` generates the static export in `out/`, including all 60 tool pages, 5 category pages, `sitemap.xml`, `robots.txt`, and `ads.txt`.

## Cloudflare Pages Deployment

- **Project name:** `toolvedika-seo-tools`
- **Production branch:** `main`
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Custom domain:** `seo.toolvedika.com`
- **Node.js version:** `22`

### Optional Environment Variables

- `NEXT_PUBLIC_SITE_URL` (defaults to `https://seo.toolvedika.com`)
- `NEXT_PUBLIC_GTM_ID` (defaults to `GTM-W674VXHR`)
- `NEXT_PUBLIC_ADSENSE_CLIENT` (defaults to `ca-pub-8232118766864640`)
- `NEXT_PUBLIC_ADS_ENABLED` (`"true"` to enable manual ad slot rendering)
- `NEXT_PUBLIC_AD_SLOT_HERO_BELOW`, `NEXT_PUBLIC_AD_SLOT_MID_CONTENT`, etc.

## Notes on Assets

The `Logo` component references `/images/toolvedika-logo.png`, `/images/toolvedika-logo-dark.png`, and `/favicon.ico` to match the existing ToolVedika applications. Ensure those original binary brand assets are present in `public/images/` and `public/` before production deployment.
# ToolVedika-SEO-Tools
