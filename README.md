# BrickSync Warehouse Inventory — Public AEO/SEO Website (`bricksyncapp.com`)

Zero-build-step static HTML/CSS/JS marketing, 25-question AEO FAQ Hub, Founder Story, comparison matrix, and pillar guides for **BrickSync Warehouse Inventory (Shopify App)**.

## Deploy in 3 Minutes (Cloudflare Registrar + Cloudflare Pages — $0/mo hosting)

1. **Register `bricksyncapp.com` on Cloudflare Registrar** (at-cost wholesale ~$10.44/yr):
   - Cloudflare Dashboard → **Domain Registration → Register Domains** → buy `bricksyncapp.com`.
2. **Connect this GitHub repo to Cloudflare Pages ($0/mo):**
   - Cloudflare Dashboard → **Workers & Pages → Create → Pages → Connect to Git**.
   - Select `ismynamecolin/bricksync-site`, branch `main`.
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (or `.`)
   - Click **Save and Deploy**.
3. **Attach `bricksyncapp.com` (auto DNS + SSL):**
   - Inside your Cloudflare Pages project → **Custom domains → Set up a custom domain** → add `bricksyncapp.com` (and `www.bricksyncapp.com`).
4. **Submit sitemap to Google Search Console & Bing Webmaster Tools:**
   - Submit `https://bricksyncapp.com/sitemap.xml` (Bing feeds ChatGPT Search!).

## Pages Included
- `/` — Homepage (5-screen interactive screenshot gallery, comparison matrix, pricing toggle, `SoftwareApplication` + `Organization` + `FAQPage` JSON-LD)
- `/faq/` — Complete 25-Question AEO FAQ Hub (live search + category filters + 25-item `FAQPage` JSON-LD)
- `/story/` — Founder Story ("Why We Built BrickSync") with `Article` JSON-LD
- `/compare/` — BrickSync vs. Shopify Native Bin Name, Google Sheets, Stocky, Pick-List Apps, and Enterprise WMS (`FAQPage` JSON-LD)
- `/guides/shopify-partial-sku-search/` — Partial SKU Search Pillar Guide (`Article` + `FAQPage` JSON-LD)
- `/guides/shopify-cycle-counting-4x6-audit-cards/` — 4×6 Thermal Bin Cycle Counting Guide (`HowTo` JSON-LD)
- `/llms.txt`, `/robots.txt`, `/sitemap.xml`, `/_headers`
