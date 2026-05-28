# Furao (富饶集团 — DK Wholesale Showcase)

Standalone Next.js 16 site under the `dkwholesale/` umbrella. Showcases Furao
Group's `溢养东方` (Yiyang Dongfang) wellness brand, membership tiers, Global
Tour rewards, and DK Wholesale partnership.

Lives alongside `dkwholesale/dkwholesale.us` as a sibling project.

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript, Tailwind v4
- i18n: `[locale]` URL segment (`en` default, `zh`), redirected by `src/proxy.ts`
- `@vercel/analytics` + `@vercel/speed-insights`
- Package manager: **pnpm**

## Structure

```
src/
  app/
    layout.tsx                 # Root + Analytics/SpeedInsights
    globals.css
    [locale]/
      layout.tsx               # Header + Footer
      page.tsx                 # Home (hero, pillars, CTA)
      about/page.tsx
      products/page.tsx        # 溢养东方 product line
      membership/page.tsx      # 套餐 / 订单 / 钱包
      global-tour/page.tsx     # 全球之旅
      contact/page.tsx
  components/
    Header.tsx                 # Responsive nav + mobile drawer
    Footer.tsx
    LanguageSwitcher.tsx
  lib/
    i18n.ts                    # locales + t() helper
    site.ts                    # SITE_URL + brand strings
  proxy.ts                     # Redirect non-locale paths to /en
```

## Local dev

```bash
pnpm install
pnpm dev          # http://localhost:3000 → /en
```

i18n locales live at `/en` and `/zh`. Non-prefixed paths redirect to `/en`.

## Notes

- All Chinese titles avoid trailing `。` per project convention.
- Only en + zh are filled in; additional locales should be batched in before
  deploy if needed.
- No upstream data vendor / scraping plumbing — this is a static brand site.
- No fabricated metadata (years founded, claimed revenue, etc.). Anything
  surfaced is either visible on furaohk.com or describes the DK Wholesale
  partnership.
