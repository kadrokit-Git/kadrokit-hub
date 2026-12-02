# KadroKit — Wave 1 Launch Hub

> **Plug-and-Play Ops Tools, Notion Systems & n8n Workflows**

- **Web Utility & Widget Hub:** https://kadrokit.pages.dev
- **Digital Storefront:** https://kadrokit.gumroad.com
- **GitHub:** https://github.com/kadrokit-Git/kadrokit-hub

## Workspace Structure

```text
MONEY/
├── docs/                  # Brand kit, catalog specs, SEO intel, listing kits, QA & publish packet
├── web-hub/               # Astro + Tailwind static web utilities & Notion widgets (Cloudflare Pages)
├── products/
│   ├── n8n-packs/         # Free starter & Pro n8n workflow packs (.json + guides)
│   ├── notion-packs/      # Live Notion system blueprints, schemas & sample CSVs
│   ├── spreadsheets/      # Python-generated formula-driven .xlsx workbooks
│   └── dist/              # Packaged upload-ready .zip archives
├── assets/                # Deterministic Edge headless cover studio & rendered PNG assets
├── scripts/qa/            # Automated validators (n8n, xlsx, assets, web hub)
└── .github/workflows/     # CI/CD deploy to Cloudflare Pages + IndexNow ping
```
