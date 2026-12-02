# KadroKit Wave 1 — Week 1 Publish Packet

- **Brand:** KadroKit (`kadrokit.hq@gmail.com`)
- **Live Web Hub (Deployed):** [https://kadrokit.pages.dev](https://kadrokit.pages.dev) (Cloudflare Pages project `kadrokit`, deployment `033ab35e-65bd-492c-9a59-4a6befa659fc`)
- **GitHub Repository:** `https://github.com/kadrokit-Git/kadrokit-hub`
- **Gumroad Storefront:** `https://kadrokit.gumroad.com`
- **Payout Route:** PayPal ID `YG7QPCT26X57L`

---

## 1. Live Web Hub & Embeddable Widgets (`https://kadrokit.pages.dev`)

All 19 Astro static pages and 23 routes (8 interactive micro-tools, 4 Notion-embeddable widgets, packs catalog, legal/about pages, sitemap, robots, and OG card) are live on Cloudflare Pages.

| Category | Route | Status |
| :--- | :--- | :--- |
| Hub Landing | `https://kadrokit.pages.dev/` | Live |
| Pro Packs Catalog | `https://kadrokit.pages.dev/packs/` | Live |
| Micro-Tools (8) | `/tools/notion-formula-builder/`, `/tools/n8n-cron-builder/`, `/tools/n8n-webhook-inspector/`, `/tools/freelance-rate-calculator/`, `/tools/saas-unit-economics/`, `/tools/ecommerce-margin-calculator/`, `/tools/csv-json-cleaner/`, `/tools/markdown-to-notion/` | Live |
| Notion Widgets (4) | `/widgets/progress/`, `/widgets/pomodoro/`, `/widgets/world-clock/`, `/widgets/countdown/` (supports `?theme=dark&embed=1`) | Live |
| SEO / Discovery | `/sitemap-index.xml`, `/robots.txt`, `/og/kadrokit-og-1200x630.png`, `/kadrokit-indexnow-key.txt` | Live |

---

## 2. Live Notion Systems (`Kadrokit’s Space`) & 3-Click Marketplace Publish

All 4 Notion systems + root studio page are live in `Kadrokit’s Space`, complete with interactive databases, seeded sample rows, and embedded `https://kadrokit.pages.dev/widgets/*?theme=dark&embed=1` blocks.

- **Root Studio Hub:** `KadroKit — Wave 1 Template Studio`
  - URL: `https://app.notion.com/p/42a68f0c650b811c804cde27d6d00914?pvs=204`

| # | Notion Page Title | Live Notion URL | Marketplace Slug (`Free` -> `Pro`) | Thumbnail (`assets/rendered/`) |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `Freelance & Agency Client Portal OS (KadroKit)` | `https://app.notion.com/p/42a68f0c650b81f8b5a5fd3a24460236?pvs=204` | `freelance-portal-lite` (`$0+`) -> `freelance-agency-os` (`$24`) | `notion-freelance-agency-os-1600x900.png` |
| 2 | `Indie SaaS Launch & MRR OS (KadroKit)` | `https://app.notion.com/p/42a68f0c650b8144b361d8a494ed4228?pvs=204` | `saas-launch-lite` (`$0+`) -> `indie-saas-launch-os` (`$29`) | `notion-indie-saas-launch-os-1600x900.png` |
| 3 | `Job Search & Technical Interview CRM (KadroKit)` | `https://app.notion.com/p/42a68f0c650b81979715e08ed641139a?pvs=204` | `job-crm-lite` (`$0+`) -> `job-search-interview-crm` (`$15`) | `notion-job-search-interview-crm-1600x900.png` |
| 4 | `E-Commerce COGS & Profit Command Center (KadroKit)` | `https://app.notion.com/p/42a68f0c650b81a3994edf13138e102d?pvs=204` | `ecommerce-cogs-lite` (`$0+`) -> `ecommerce-profit-command` (`$24`) | `notion-ecommerce-profit-command-1600x900.png` |

### 3-Click Publish Steps per Notion Page
1. Open the Notion URL above -> click **Share** (top-right) -> **Publish** -> toggle **Publish to web** ON and ensure **Allow duplicate as template** is enabled; copy the public `*.notion.site` share link.
2. Open the Notion Marketplace Creator portal -> **Submit template** -> paste the public template link, upload the matching `1600x900` PNG from `assets/rendered/`, and paste the title, categories, tags, and description from `docs/listings/notion-marketplace-listings.md`.
3. Add the matching Gumroad Pro link (`https://kadrokit.gumroad.com/l/<pro-slug>`) inside the top **"Upgrade to Pro"** callout on each template page (and optionally replace `[DUPLICATE_LINK]` inside the Gumroad Pro ZIP `README-NOTION-LINK.md` files once your public duplicate URL is minted).

---

## 3. Gumroad Upload Table (`products/dist/` + `assets/rendered/`)

- **Storefront Banner:** `assets/rendered/kadrokit-banner-1600x400.png`
- **Ready-to-Paste Product Copy:** `docs/listings/gumroad-listings.md`
- **Gumroad Growth Notes:**
  - Reaching **`$100` in total sales** + verified payouts unlocks **Gumroad Discover** algorithmic traffic (consider seeding initial sales via bundles or `$0+` Pay-What-You-Want upgrades).
  - Enable **Gumroad Affiliates at `30%` commission** on all 7 Pro packs once live so automation newsletters and creators can promote `kadrokit.gumroad.com`.

### Part A: Paid Pro Packs (7 Downloadable ZIP Bundles Ready)

| # | Gumroad Slug | Price | Upload ZIP (`products/dist/`) | Cover PNG (`assets/rendered/`) |
| :-: | :--- | :-: | :--- | :--- |
| 1 | `freelance-agency-os` | `$24` | `KadroKit-Freelance-Agency-OS-Pro.zip` (523.0 KB) | `gumroad-freelance-agency-os-1280x720.png` |
| 2 | `indie-saas-launch-os` | `$29` | `KadroKit-Indie-SaaS-Launch-OS-Pro.zip` (522.9 KB) | `gumroad-indie-saas-launch-os-1280x720.png` |
| 3 | `job-search-interview-crm` | `$15` | `KadroKit-Job-Search-Interview-CRM-Pro.zip` (508.5 KB) | `gumroad-job-search-interview-crm-1280x720.png` |
| 4 | `ecommerce-profit-command` | `$24` | `KadroKit-Ecommerce-Profit-Command-Pro.zip` (523.5 KB) | `gumroad-ecommerce-profit-command-1280x720.png` |
| 5 | `n8n-sales-ops-pack` | `$39` | `KadroKit-n8n-Sales-Ops-Pack-Pro.zip` (535.1 KB) | `gumroad-n8n-sales-ops-pack-1280x720.png` |
| 6 | `n8n-finance-ops-pack` | `$29` | `KadroKit-n8n-Finance-Ops-Pack-Pro.zip` (518.9 KB) | `gumroad-n8n-finance-ops-pack-1280x720.png` |
| 7 | `n8n-growth-ops-pack` | `$39` | `KadroKit-n8n-Growth-Ops-Pack-Pro.zip` (528.1 KB) | `gumroad-n8n-growth-ops-pack-1280x720.png` |

> **Optional Bundles (from `docs/listings/gumroad-listings.md`):**
> - **KadroKit Notion Operator Bundle** (`$69`, `$92` individual value — all 4 Notion + Excel ZIPs)
> - **KadroKit n8n Automation Suite** (`$79`, `$107` individual value — all 3 n8n Pro ZIPs, 20 workflows)

### Part B: Free Lite Lead Magnets (`$0+` PWYW — Publish via Notion Duplicate Link or Lite Setup Pack)

| # | Gumroad Slug | Price | Cover PNG (`assets/rendered/`) | Delivery |
| :-: | :--- | :-: | :--- | :--- |
| 8 | `freelance-portal-lite` | `$0+` | `gumroad-freelance-portal-lite-1280x720.png` | Public Notion duplicate URL + link to `https://kadrokit.pages.dev/widgets/world-clock` |
| 9 | `saas-launch-lite` | `$0+` | `gumroad-saas-launch-lite-1280x720.png` | Public Notion duplicate URL + link to `https://kadrokit.pages.dev/widgets/countdown` |
| 10 | `job-crm-lite` | `$0+` | `gumroad-job-crm-lite-1280x720.png` | Public Notion duplicate URL + link to `https://kadrokit.pages.dev/widgets/pomodoro` |
| 11 | `ecommerce-cogs-lite` | `$0+` | `gumroad-ecommerce-cogs-lite-1280x720.png` | Public Notion duplicate URL + link to `https://kadrokit.pages.dev/tools/ecommerce-margin-calculator` |

---

## 4. n8n Creator Hub & PartnerStack Submission (`creators.n8n.io`)

- **Ready-to-Paste Listings:** `docs/listings/n8n-gallery-listings.md`
- **Validated Free Starter JSONs (`products/n8n-packs/free/`):**
  1. `free-01-lead-intake-triage.json` — AI Lead Intake & Slack/Email Triage
  2. `free-02-invoice-ocr-sheets.json` — Automated Invoice Intake to Google Sheets
  3. `free-03-competitor-price-monitor.json` — Competitor Pricing & Page Change Alert
  4. `free-04-github-issue-to-notion.json` — GitHub Issue Sync to Notion Task Database
  5. `free-05-weekly-stripe-kpis-digest.json` — Weekly Stripe Revenue KPI Digest
- **Submission Workflow:**
  1. Apply to the **n8n Affiliate Program (PartnerStack)** and obtain your personal n8n Cloud referral link.
  2. In `docs/listings/n8n-gallery-listings.md`, replace `[N8N_AFFILIATE_URL]` with your live PartnerStack link.
  3. Sign in at `https://creators.n8n.io` with `kadrokit.hq@gmail.com` and submit **1 workflow at a time** (start with `free-01-lead-intake-triage.json`) until **3 templates are approved**, unlocking **Verified Creator** status and organic n8n template-gallery traffic.

---

## 5. GitHub Push & CI Secrets (`github.com/kadrokit-Git/kadrokit-hub`)

Push the committed `main` branch using the KadroKit GitHub account (`kadrokit-Git`):

```powershell
# 1. Authenticate GitHub CLI as kadrokit-Git (browser or PAT prompt)
gh auth login

# 2. Push main branch to origin (https://github.com/kadrokit-Git/kadrokit-hub.git)
git push -u origin main
```

To activate the included `.github/workflows/deploy-pages.yml` auto-deploy & IndexNow workflow, set these two repository secrets in **Settings -> Secrets and variables -> Actions**:
- `CLOUDFLARE_API_TOKEN` (scoped to **Cloudflare Pages: Edit**)
- `CLOUDFLARE_ACCOUNT_ID` = `1aab41ea7b58fc82a2dd69972cc24bbb`
