# AudioX by MotoStudio — Next.js storefront

Static-first Next.js 16 (App Router) store for premium car audio in India.

## Run
```bash
npm install
npm run build && npm start      # http://localhost:3000
npm run dev                     # development
```

## Edit products, prices and stock
All catalogue data is in `lib/catalog.ts`. Each product has `variants` (impedance, RMS power, price in ₹, stock).
`price: null` shows `₹[PRICE]`; `stock: null` means not tracked. Rebuild/redeploy after editing.

## Pages
`/` home · `/shop` categories · `/shop/[category]` listing with filters (brand, size, impedance, sub-category, "fits my car", search, sort) ·
`/product/[slug]` gallery, impedance/RMS picker, specs, JSON-LD · `/fit-finder` · `/checkout` (cart in localStorage, PIN autofill, GSTIN check) ·
`/account` · `/track-order` · `/stage` · `sitemap.xml`, `robots.txt`.

## Speed techniques
- Every page is prerendered at build time (static HTML, CDN-cached); no server work per request.
- Server Components by default; only interactive parts ship JavaScript (cart, filters, variant picker, forms).
- `next/image`: AVIF/WebP, responsive `sizes`, blur placeholders, hero `priority` + `fetchPriority="high"`, lazy below the fold, explicit dimensions (CLS 0).
- Self-hosted font via `next/font/local` (Latin subset, `display: swap`, metric-matched fallback) — no Google Fonts request.
- One cached CSS file instead of inlining (inlining tripled HTML size: 48 KB → 13 KB gzip after the change).
- Long-lived immutable cache headers for images; security headers on every route.

## UAT
```bash
npx playwright install chromium   # once
npm run build && npm start &
npm run test:uat                  # 22 journeys × desktop + mobile = 44 tests
BASE_URL=https://your-domain npm run test:uat   # against a deployment
```
