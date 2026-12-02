# KadroKit — Plug-and-Play Ops Tools, Notion Systems & n8n Workflows

![KadroKit Banner](assets/rendered/kadrokit-banner-1600x400.png)

> **Zero-login browser utilities, embeddable dark-tech Notion widgets, formula-verified Excel models, and production n8n workflow packs.**

- **Live Web Hub:** [https://kadrokit.pages.dev](https://kadrokit.pages.dev)
- **Digital Storefront:** [https://kadrokit.gumroad.com](https://kadrokit.gumroad.com)
- **GitHub:** [https://github.com/kadrokit-Git/kadrokit-hub](https://github.com/kadrokit-Git/kadrokit-hub)
- **Support:** `kadrokit.hq@gmail.com`

---

## Live Free Micro-Tools (8) & Notion Widgets (4)

### Browser Micro-Tools ([kadrokit.pages.dev/tools](https://kadrokit.pages.dev/tools))
| Tool | URL |
| :--- | :--- |
| Notion Formula 2.0 Generator & Debugger | `https://kadrokit.pages.dev/tools/notion-formula-builder` |
| n8n Cron Expression & Schedule Builder | `https://kadrokit.pages.dev/tools/n8n-cron-builder` |
| n8n Webhook JSON Payload Inspector | `https://kadrokit.pages.dev/tools/n8n-webhook-inspector` |
| Freelance Hourly Rate & Tax Cushion Calculator | `https://kadrokit.pages.dev/tools/freelance-rate-calculator` |
| SaaS Unit Economics (CAC, LTV, Payback & Runway) | `https://kadrokit.pages.dev/tools/saas-unit-economics` |
| E-Commerce Landed Cost & Break-Even ROAS Calculator | `https://kadrokit.pages.dev/tools/ecommerce-margin-calculator` |
| CSV / JSON Cleaner & Schema Formatter | `https://kadrokit.pages.dev/tools/csv-json-cleaner` |
| SOP & Checklist Markdown-to-Notion Formatter | `https://kadrokit.pages.dev/tools/markdown-to-notion` |

### Embeddable Notion Widgets ([kadrokit.pages.dev/widgets](https://kadrokit.pages.dev/widgets))
All widgets support `?theme=dark|light&accent=22D3EE&title=...&embed=1`:
- **Goal Progress Bar:** `https://kadrokit.pages.dev/widgets/progress?theme=dark&embed=1`
- **Pomodoro Focus Timer:** `https://kadrokit.pages.dev/widgets/pomodoro?theme=dark&embed=1`
- **Multi-Timezone World Clock:** `https://kadrokit.pages.dev/widgets/world-clock?theme=dark&embed=1`
- **Launch Countdown:** `https://kadrokit.pages.dev/widgets/countdown?theme=dark&embed=1`

---

## 5 Free n8n Starter Workflows (`products/n8n-packs/free/`)

Download directly from [kadrokit.pages.dev/packs](https://kadrokit.pages.dev/packs) or import from `products/n8n-packs/free/`:
1. `free-01-lead-intake-triage.json` — AI Lead Intake & Slack/Email Triage
2. `free-02-invoice-ocr-sheets.json` — Automated Invoice Intake to Google Sheets
3. `free-03-competitor-price-monitor.json` — Competitor Pricing & Page Change Alert
4. `free-04-github-issue-to-notion.json` — GitHub Issue Sync to Notion Task Database
5. `free-05-weekly-stripe-kpis-digest.json` — Weekly Stripe Revenue KPI Digest

---

## Pro Packs & Storefront Bundles ([kadrokit.gumroad.com](https://kadrokit.gumroad.com))

| Product / Bundle | Slug | Price |
| :--- | :--- | :-: |
| Freelance & Agency Client Portal OS + Finance Workbook | `freelance-agency-os` | `$24` |
| Indie SaaS Launch & MRR Operating System + Runway Model | `indie-saas-launch-os` | `$29` |
| Job Search & Technical Interview CRM + Follow-up Engine | `job-search-interview-crm` | `$15` |
| E-Commerce COGS & Profit Command Center + Excel Workbook | `ecommerce-profit-command` | `$24` |
| n8n AI Sales Ops Pack (8 Production Workflows) | `n8n-sales-ops-pack` | `$39` |
| n8n Finance & Bookkeeping Ops Pack (6 Workflows) | `n8n-finance-ops-pack` | `$29` |
| n8n Growth & Competitive Intel Ops Pack (6 Workflows) | `n8n-growth-ops-pack` | `$39` |
| **Bundle:** KadroKit Notion Operator Bundle (All 4 OS + 3 Workbooks) | `notion-operator-bundle` | `$69` |
| **Bundle:** KadroKit n8n Automation Suite (All 20 Pro Workflows) | `n8n-automation-suite` | `$79` |

---

## Automated QA & Packaging

```powershell
# Package all 13 upload-ready ZIP bundles into products/dist/
python scripts/package_zips.py

# Run full QA (n8n JSONs, Excel formulas, PNG assets, Astro build + headless browser checks)
python scripts/qa/run_all.py
```

## Workspace Structure

```text
MONEY/
├── docs/                  # Brand kit, catalog specs, SEO intel, listing kits, QA & publish packet
├── web-hub/               # Astro + Tailwind static web utilities & Notion widgets (Cloudflare Pages)
├── products/
│   ├── n8n-packs/         # Free starter & Pro n8n workflow packs (.json + guides)
│   ├── notion-packs/      # Live Notion system blueprints, schemas & sample CSVs
│   ├── spreadsheets/      # Python-generated formula-driven .xlsx workbooks
│   └── dist/              # Packaged upload-ready .zip archives (13 bundles)
├── assets/                # Deterministic Edge headless cover studio & rendered PNG assets
├── scripts/qa/            # Automated validators (n8n, xlsx, assets, web hub)
└── .github/workflows/     # CI/CD deploy to Cloudflare Pages + IndexNow ping
```
