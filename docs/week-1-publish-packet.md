# KadroKit Wave 1 — Week 1 Publish Packet

- **Brand:** KadroKit (`kadrokit.hq@gmail.com`)
- **Live Web Hub (Deployed):** [https://kadrokit.pages.dev](https://kadrokit.pages.dev) (Cloudflare Pages project `kadrokit`, deployment `2b05efc7-a890-47cf-8860-5fabcb16acfd`)
- **GitHub Repository:** `https://github.com/kadrokit-Git/kadrokit-hub`
- **Gumroad Storefront:** `https://kadrokit.gumroad.com`
- **Payout Route:** PayPal ID `YG7QPCT26X57L`

---

## 1. Live Web Hub & Embeddable Widgets (`https://kadrokit.pages.dev`)

All 20 Astro static pages (including `/404.html`) and 29 verified routes (8 interactive micro-tools, 4 Notion-embeddable widgets with `Content-Security-Policy: frame-ancestors *`, packs catalog with direct `.json` downloads, legal/about pages, sitemap, robots, and OG card) are live on Cloudflare Pages.

| Category | Route | Status |
| :--- | :--- | :--- |
| Hub Landing | `https://kadrokit.pages.dev/` | Live |
| Pro Packs & Free `.json` Downloads | `https://kadrokit.pages.dev/packs/` | Live |
| Direct n8n Starter Downloads (5) | `/downloads/n8n/free-01-lead-intake-triage.json` .. `free-05-weekly-stripe-kpis-digest.json` | Live |
| Micro-Tools (8) | `/tools/notion-formula-builder/`, `/tools/n8n-cron-builder/`, `/tools/n8n-webhook-inspector/`, `/tools/freelance-rate-calculator/`, `/tools/saas-unit-economics/`, `/tools/ecommerce-margin-calculator/`, `/tools/csv-json-cleaner/`, `/tools/markdown-to-notion/` | Live |
| Notion Widgets (4) | `/widgets/progress/`, `/widgets/pomodoro/`, `/widgets/world-clock/`, `/widgets/countdown/` (supports `?theme=dark&embed=1`) | Live |
| Custom 404 & SEO / Discovery | `/404.html`, `/sitemap-index.xml`, `/robots.txt`, `/og/kadrokit-og-1200x630.png`, `/kadrokit-indexnow-key.txt` | Live |

---

## 2. Live Notion Systems (`Kadrokit’s Space`) & 3-Click Marketplace Publish

All 4 Notion systems + root studio page are live in `Kadrokit’s Space` with branded `kadrokit-og-1200x630.png` page covers, Getting Started toggle checklists, 10 inline databases, 42 seeded sample rows (with realistic 2026 dates backfilled), and embedded `https://kadrokit.pages.dev/widgets/*?theme=dark&embed=1` blocks.

- **Root Studio Hub:** `KadroKit — Wave 1 Template Studio`
  - URL: `https://app.notion.com/p/42a68f0c650b811c804cde27d6d00914?pvs=204`

| # | Notion Page Title | Live Notion URL | Marketplace Slug (`Free` -> `Pro`) | Thumbnail (`assets/rendered/`) |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `Freelance & Agency Client Portal OS (KadroKit)` | `https://app.notion.com/p/42a68f0c650b81f8b5a5fd3a24460236?pvs=204` | `freelance-portal-lite` (`$0+`) -> `freelance-agency-os` (`$24`) | `notion-freelance-agency-os-1600x900.png` |
| 2 | `Indie SaaS Launch & MRR OS (KadroKit)` | `https://app.notion.com/p/42a68f0c650b8144b361d8a494ed4228?pvs=204` | `saas-launch-lite` (`$0+`) -> `indie-saas-launch-os` (`$29`) | `notion-indie-saas-launch-os-1600x900.png` |
| 3 | `Job Search & Technical Interview CRM (KadroKit)` | `https://app.notion.com/p/42a68f0c650b81979715e08ed641139a?pvs=204` | `job-crm-lite` (`$0+`) -> `job-search-interview-crm` (`$15`) | `notion-job-search-interview-crm-1600x900.png` |
| 4 | `E-Commerce COGS & Profit Command Center (KadroKit)` | `https://app.notion.com/p/42a68f0c650b81a3994edf13138e102d?pvs=204` | `ecommerce-cogs-lite` (`$0+`) -> `ecommerce-profit-command` (`$24`) | `notion-ecommerce-profit-command-1600x900.png` |

### 3-Click Publish Steps per Notion Page
1. Open each Notion URL above -> click **Share** (top-right) -> **Publish** -> toggle **Publish to web** ON and ensure **Allow duplicate as template** is enabled; copy the public `*.notion.site` duplicate link.
2. Open the Notion Marketplace Creator portal -> **Submit template** -> paste the public template link, upload the matching `1600x900` PNG from `assets/rendered/`, and paste the title, categories, tags, and description from `docs/listings/notion-marketplace-listings.md`.
3. Add your live public duplicate link into each Gumroad product's receipt/content page so buyers can either duplicate in 1 click or import the bundled `.csv` + `.xlsx` files.

---

## 3. Gumroad Upload Table — All 13 Ready ZIPs (`products/dist/` + `assets/rendered/`)

- **Storefront Banner:** `assets/rendered/kadrokit-banner-1600x400.png`
- **Ready-to-Paste Product Copy:** `docs/listings/gumroad-listings.md`
- **Rebuild All 13 ZIPs Anytime:** `python scripts/package_zips.py`
- **Gumroad Growth Notes:**
  - Reaching **`$100` in total sales** + verified payouts unlocks **Gumroad Discover** algorithmic traffic.
  - Enable **Gumroad Affiliates at `30%` commission** on all 7 Pro packs + 2 Bundles once live.

### Part A: Paid Pro Packs (7 Downloadable ZIPs)

| # | Gumroad Slug | Price | Upload ZIP (`products/dist/`) | Cover (`1280x720`) | Thumbnail (`600x600`) |
| :-: | :--- | :-: | :--- | :--- | :--- |
| 1 | `freelance-agency-os` | `$24` | `KadroKit-Freelance-Agency-OS-Pro.zip` (523.2 KB) | `gumroad-freelance-agency-os-1280x720.png` | `thumb-freelance-agency-os-600x600.png` |
| 2 | `indie-saas-launch-os` | `$29` | `KadroKit-Indie-SaaS-Launch-OS-Pro.zip` (523.1 KB) | `gumroad-indie-saas-launch-os-1280x720.png` | `thumb-indie-saas-launch-os-600x600.png` |
| 3 | `job-search-interview-crm` | `$15` | `KadroKit-Job-Search-Interview-CRM-Pro.zip` (508.7 KB) | `gumroad-job-search-interview-crm-1280x720.png` | `thumb-job-search-interview-crm-600x600.png` |
| 4 | `ecommerce-profit-command` | `$24` | `KadroKit-Ecommerce-Profit-Command-Pro.zip` (523.7 KB) | `gumroad-ecommerce-profit-command-1280x720.png` | `thumb-ecommerce-profit-command-600x600.png` |
| 5 | `n8n-sales-ops-pack` | `$39` | `KadroKit-n8n-Sales-Ops-Pack-Pro.zip` (535.8 KB) | `gumroad-n8n-sales-ops-pack-1280x720.png` | `thumb-n8n-sales-ops-pack-600x600.png` |
| 6 | `n8n-finance-ops-pack` | `$29` | `KadroKit-n8n-Finance-Ops-Pack-Pro.zip` (519.7 KB) | `gumroad-n8n-finance-ops-pack-1280x720.png` | `thumb-n8n-finance-ops-pack-600x600.png` |
| 7 | `n8n-growth-ops-pack` | `$39` | `KadroKit-n8n-Growth-Ops-Pack-Pro.zip` (528.8 KB) | `gumroad-n8n-growth-ops-pack-1280x720.png` | `thumb-n8n-growth-ops-pack-600x600.png` |

### Part B: Free Lite Lead Magnets (`$0+` PWYW — 4 Downloadable ZIPs)

| # | Gumroad Slug | Price | Upload ZIP (`products/dist/`) | Cover (`1280x720`) | Thumbnail (`600x600`) |
| :-: | :--- | :-: | :--- | :--- | :--- |
| 8 | `freelance-portal-lite` | `$0+` | `KadroKit-Freelance-Portal-Lite.zip` (503.4 KB) | `gumroad-freelance-portal-lite-1280x720.png` | `thumb-freelance-portal-lite-600x600.png` |
| 9 | `saas-launch-lite` | `$0+` | `KadroKit-SaaS-Launch-Lite.zip` (503.6 KB) | `gumroad-saas-launch-lite-1280x720.png` | `thumb-saas-launch-lite-600x600.png` |
| 10 | `job-crm-lite` | `$0+` | `KadroKit-Job-CRM-Lite.zip` (497.7 KB) | `gumroad-job-crm-lite-1280x720.png` | `thumb-job-crm-lite-600x600.png` |
| 11 | `ecommerce-cogs-lite` | `$0+` | `KadroKit-Ecommerce-COGS-Lite.zip` (505.7 KB) | `gumroad-ecommerce-cogs-lite-1280x720.png` | `thumb-ecommerce-cogs-lite-600x600.png` |

### Part C: Storefront Value Bundles (2 Downloadable ZIPs)

| # | Bundle Title | Price | Upload ZIP (`products/dist/`) | Cover (`1600x400`) | Thumbnail (`600x600`) |
| :-: | :--- | :-: | :--- | :--- | :--- |
| 12 | `KadroKit Notion Operator Bundle` (`$92` value) | `$69` | `KadroKit-Notion-Operator-Bundle.zip` (448.1 KB) | `kadrokit-banner-1600x400.png` | `thumb-notion-operator-bundle-600x600.png` |
| 13 | `KadroKit n8n Automation Suite` (`$107` value) | `$79` | `KadroKit-n8n-Automation-Suite.zip` (459.1 KB) | `kadrokit-banner-1600x400.png` | `thumb-n8n-automation-suite-600x600.png` |

---

## 4. n8n Creator Hub & PartnerStack Submission (`creators.n8n.io`)

- **Ready-to-Paste Listings:** `docs/listings/n8n-gallery-listings.md`
- **Validated Free Starter JSONs (`products/n8n-packs/free/` and live at `kadrokit.pages.dev/downloads/n8n/`):**
  1. `free-01-lead-intake-triage.json` — AI Lead Intake & Slack/Email Triage
  2. `free-02-invoice-ocr-sheets.json` — Automated Invoice Intake to Google Sheets
  3. `free-03-competitor-price-monitor.json` — Competitor Pricing & Page Change Alert
  4. `free-04-github-issue-to-notion.json` — GitHub Issue Sync to Notion Task Database
  5. `free-05-weekly-stripe-kpis-digest.json` — Weekly Stripe Revenue KPI Digest
- **Submission Workflow:**
  1. Apply to the **n8n Affiliate Program (PartnerStack)** and obtain your personal n8n Cloud referral link.
  2. In `docs/listings/n8n-gallery-listings.md` (and `web-hub/src/data/catalog.ts` -> `BRAND.n8nAffiliateUrl`), replace `[N8N_AFFILIATE_URL]` / `?ref=kadrokit` with your live PartnerStack link.
  3. Sign in at `https://creators.n8n.io` with `kadrokit.hq@gmail.com` and submit **1 workflow at a time** (start with `free-01-lead-intake-triage.json`) until **3 templates are approved**, unlocking **Verified Creator** status and organic n8n template-gallery traffic.

---

## 5. GitHub Push & CI Secrets (`github.com/kadrokit-Git/kadrokit-hub`)

`https://github.com/kadrokit-Git/kadrokit-hub` does not exist on GitHub yet (`HTTP 404`) and `gh` CLI is not installed on this machine. Follow these 2 exact steps:

1. Signed in as **`kadrokit-Git`**, create an empty public repository named **`kadrokit-hub`** at `https://github.com/new` (leave *Add a README*, *.gitignore*, and *License* unchecked).
2. Run this exact PowerShell command (Windows Git Credential Manager `manager` is already enabled and will sign in cleanly):

```powershell
Set-Location "c:\Users\HP\Downloads\AntiGravity\MONEY"; git push -u origin main
```

To activate the included `.github/workflows/deploy-pages.yml` auto-deploy & IndexNow workflow, set these two repository secrets in **Settings -> Secrets and variables -> Actions**:
- `CLOUDFLARE_API_TOKEN` (scoped to **Cloudflare Pages: Edit**)
- `CLOUDFLARE_ACCOUNT_ID` = `1aab41ea7b58fc82a2dd69972cc24bbb`
