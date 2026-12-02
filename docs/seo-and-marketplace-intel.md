# KadroKit Wave 1 — SEO & Marketplace Intelligence Specification

- **Canonical Web Hub:** `https://kadrokit.pages.dev`
- **Canonical Storefront:** `https://kadrokit.gumroad.com`
- **Support Email:** `kadrokit.hq@gmail.com`
- **Scope:** Authoritative SEO metadata, FAQ schema copy, Notion Marketplace taxonomy, n8n Template Gallery metadata (with 30% n8n Cloud affiliate CTA), and Gumroad pricing anchors for all Wave 1 assets.

---

## 0. Technical SEO & Schema Rules (For `@toolsmith`)

1. **Length Discipline:** Every `<title>` below is verified at **55–60 characters** and every `<meta name="description">` at **145–155 characters** to prevent SERP truncation.
2. **Structured Data:** Emit `SoftwareApplication` (`applicationCategory: "UtilitiesApplication"`, `operatingSystem: "Web"`, `offers.price: "0"`) + `FAQPage` JSON-LD on each `/tools/<slug>` and `/widgets/<slug>` landing page using the 3 Q&As below.
3. **Widget Embed Indexing Rule:** When `?embed=1` is present on `/widgets/<slug>`, inject `<meta name="robots" content="noindex, nofollow">` so Google indexes the full landing/configurator page (with H1, copy, FAQs, and upsell CTA) rather than the bare Notion iframe view.
4. **Canonical Tags:** Point every `/tools/<slug>` and `/widgets/<slug>` page to its clean, parameter-free canonical URL (`https://kadrokit.pages.dev/tools/<slug>` or `https://kadrokit.pages.dev/widgets/<slug>`).

---

## 1. Web Utility Micro-Tools (`https://kadrokit.pages.dev/tools/<slug>`)

### 1.1 `notion-formula-builder`
- **URL:** `https://kadrokit.pages.dev/tools/notion-formula-builder`
- **`<title>` (55 chars):** `Free Notion Formula 2.0 Generator & Debugger | KadroKit`
- **Meta Description (151 chars):** `Build, debug, and format Notion Formulas 2.0 with live dot-notation snippets, lets() examples, and instant syntax checks. Free online tool by KadroKit.`
- **H1:** `Notion Formula 2.0 Generator & Debugger`
- **Primary Upsell CTA:** `Upgrade Your Workspace -> Explore KadroKit Notion Pro Packs` (`https://kadrokit.gumroad.com`)
- **Target Long-Tail Keywords:**
  - `notion formula 2.0 generator online`
  - `notion formula debugger and formatter`
  - `notion lets formula examples dot notation`
  - `notion map filter relation formula builder`
  - `fix notion formula type mismatch error`
  - `notion formula style color bold syntax`
- **FAQ (3 Q&As):**
  1. **Q: How does Notion Formulas 2.0 differ from legacy Notion formulas?**
     **A:** Formulas 2.0 introduces JavaScript-style dot notation, multi-line `lets()` local variables, direct relation traversal with `.map()` and `.filter()`, and rich text formatting via `.style()`.
  2. **Q: Why do I get a "Type Mismatch" error in Notion Formulas 2.0?**
     **A:** Notion enforces strict data types, so you cannot concatenate a number or date directly to text. Wrap non-string values in `format()` or `.format()` before combining them with strings.
  3. **Q: Can I test `lets()`, `.map()`, and `.style()` snippets before pasting into Notion?**
     **A:** Yes. The KadroKit builder validates balanced parentheses, quotes, and common type rules while letting you customize property names and copy clean multi-line formulas in one click.

### 1.2 `n8n-cron-builder`
- **URL:** `https://kadrokit.pages.dev/tools/n8n-cron-builder`
- **`<title>` (56 chars):** `n8n Cron Expression & Schedule Builder Online | KadroKit`
- **Meta Description (152 chars):** `Generate and validate 5-field cron expressions for n8n Schedule Trigger nodes. Preview next UTC and local run times with instant copy. Free by KadroKit.`
- **H1:** `n8n Cron Expression & Schedule Builder`
- **Primary Upsell CTA:** `Skip Manual Builds -> Grab n8n Pro Ops Packs + Run on n8n Cloud` (`https://kadrokit.gumroad.com` + n8n Cloud affiliate link)
- **Target Long-Tail Keywords:**
  - `n8n cron expression generator`
  - `n8n schedule trigger cron syntax`
  - `5 field cron builder for n8n workflows`
  - `n8n cron timezone utc vs local preview`
  - `n8n weekday every 15 minutes cron expression`
- **FAQ (3 Q&As):**
  1. **Q: Does n8n Schedule Trigger use 5-field or 6-field cron expressions?**
     **A:** Standard n8n Schedule Trigger cron mode uses 5-field expressions (`minute hour day-of-month month day-of-week`), though optional seconds can be configured in advanced setups. Use 5 fields for maximum portability across n8n Cloud and self-hosted instances.
  2. **Q: What timezone does n8n use when running a cron schedule?**
     **A:** By default, n8n executes Schedule Triggers in the workflow's configured timezone or the instance default timezone (often UTC on servers). Always check your Workflow Settings timezone before deploying production schedules.
  3. **Q: How do I schedule an n8n workflow to run only on business days?**
     **A:** Set the day-of-week field (5th field) to `1-5` (Monday through Friday), for example `0 9 * * 1-5` to trigger every weekday at 09:00.

### 1.3 `n8n-webhook-inspector`
- **URL:** `https://kadrokit.pages.dev/tools/n8n-webhook-inspector`
- **`<title>` (57 chars):** `n8n Webhook JSON Payload Inspector & Path Tool | KadroKit`
- **Meta Description (148 chars):** `Paste webhook JSON payloads to inspect schemas and copy exact n8n $json expressions and dot paths in one click. Runs locally in browser by KadroKit.`
- **H1:** `n8n Webhook JSON Payload Inspector & Path Extractor`
- **Primary Upsell CTA:** `Deploy Ready-Made Webhook Flows -> Shop n8n Pro Packs + Try n8n Cloud` (`https://kadrokit.gumroad.com` + n8n Cloud affiliate link)
- **Target Long-Tail Keywords:**
  - `n8n webhook json payload inspector`
  - `extract n8n $json expression from json`
  - `n8n json path finder dot notation`
  - `inspect stripe github webhook payload for n8n`
  - `n8n $json.body path generator online`
- **FAQ (3 Q&As):**
  1. **Q: Why do n8n webhook expressions often start with `$json.body`?**
     **A:** The n8n Webhook node wraps incoming HTTP request metadata (`headers`, `params`, `query`, `body`) into a single JSON item, so your submitted JSON payload typically lives under `{{ $json.body.<field> }}`.
  2. **Q: Does this inspector send my webhook payload or API data to a server?**
     **A:** No. All JSON parsing, tree expansion, and `$json` path extraction run 100% client-side in your browser with zero payload logging or storage.
  3. **Q: How do I reference nested arrays from a webhook inside an n8n node?**
     **A:** Click any array element or leaf node in the KadroKit inspector to copy its bracket/dot expression (for example `{{ $json.body.items[0].sku }}`) directly into Set, IF, or HTTP Request nodes.

### 1.4 `freelance-rate-calculator`
- **URL:** `https://kadrokit.pages.dev/tools/freelance-rate-calculator`
- **`<title>` (57 chars):** `Freelance Hourly Rate & Tax Cushion Calculator | KadroKit`
- **Meta Description (153 chars):** `Calculate profitable freelance hourly rates, monthly retainers, billable utilization, and quarterly tax reserves in seconds. Free calculator by KadroKit.`
- **H1:** `Freelance Hourly Rate, Retainer & Tax Cushion Calculator`
- **Primary Upsell CTA:** `Run Your Whole Practice -> Freelance & Agency Client Portal OS ($24)` (`https://kadrokit.gumroad.com/l/freelance-agency-os`)
- **Target Long-Tail Keywords:**
  - `freelance hourly rate calculator with taxes`
  - `agency retainer pricing calculator`
  - `freelance billable utilization rate calculator`
  - `how much to charge as a freelancer tax cushion`
  - `consulting day rate and retainer calculator`
- **FAQ (3 Q&As):**
  1. **Q: Why shouldn't I calculate my freelance hourly rate by dividing target salary by 2,080 hours?**
     **A:** Full-time employees do not pay self-employment taxes, unbilled admin/sales time, software overhead, or unpaid PTO. Most solo operators achieve 55%–70% billable utilization, meaning only ~1,100–1,400 hours per year generate revenue.
  2. **Q: How big of a tax cushion should freelancers build into their rate?**
     **A:** A practical baseline is 25%–35% of net profit depending on your jurisdiction, plus 10%–15% for operating buffer and equipment/software renewals.
  3. **Q: How do I convert an hourly rate into a monthly retainer package?**
     **A:** Estimate scoped monthly hours, add a 10%–15% priority-access buffer for ad-hoc Slack/email support, and round to a clean fixed tier tied to deliverables rather than tracked minutes.

### 1.5 `saas-unit-economics`
- **URL:** `https://kadrokit.pages.dev/tools/saas-unit-economics`
- **`<title>` (55 chars):** `Free SaaS Unit Economics & Runway Calculator | KadroKit`
- **Meta Description (149 chars):** `Model SaaS CAC, LTV:CAC ratio, payback period, gross margin, burn rate, and cash runway instantly. Free browser-based founder calculator by KadroKit.`
- **H1:** `SaaS Unit Economics (CAC, LTV, Payback & Runway) Calculator`
- **Primary Upsell CTA:** `Track Launch, MRR & Runway -> Indie SaaS Launch & MRR OS ($29)` (`https://kadrokit.gumroad.com/l/indie-saas-launch-os`)
- **Target Long-Tail Keywords:**
  - `saas unit economics calculator cac ltv`
  - `saas cac payback period and runway calculator`
  - `ltv to cac ratio calculator with gross margin`
  - `indie saas burn rate and runway model`
  - `b2b saas churn ltv formula calculator`
- **FAQ (3 Q&As):**
  1. **Q: Should SaaS LTV include gross margin or just ARPU and churn?**
     **A:** Always include gross margin (`(ARPU * Gross Margin %) / Monthly Logo Churn`). Ignoring hosting, AI API, and support COGS overstates LTV and hides unsustainable acquisition spend.
  2. **Q: What is a healthy LTV:CAC ratio and CAC payback period for indie or B2B SaaS?**
     **A:** Aim for an LTV:CAC ratio of at least `3:1` and a CAC payback period under 12 months (under 6 months for bootstrapped or PLG products).
  3. **Q: How is net burn runway calculated in this tool?**
     **A:** Monthly net burn equals operating expenses minus gross profit (`MRR * Gross Margin %`), and runway equals current cash divided by monthly net burn.

### 1.6 `ecommerce-margin-calculator`
- **URL:** `https://kadrokit.pages.dev/tools/ecommerce-margin-calculator`
- **`<title>` (55 chars):** `Ecommerce Landed Cost & Break-Even ROAS Tool | KadroKit`
- **Meta Description (151 chars):** `Calculate ecommerce landed COGS, shipping, payment fees, net contribution margin, and break-even ROAS per SKU accurately. Free online tool by KadroKit.`
- **H1:** `E-Commerce Landed Cost, COGS & Break-Even ROAS Calculator`
- **Primary Upsell CTA:** `Master Every SKU -> E-Commerce COGS & Profit Command ($24)` (`https://kadrokit.gumroad.com/l/ecommerce-profit-command`)
- **Target Long-Tail Keywords:**
  - `ecommerce landed cost and break even roas calculator`
  - `shopify cogs and profit margin calculator`
  - `calculate break even roas per sku`
  - `ecommerce contribution margin after ad spend`
  - `dtc unit economics landed cogs calculator`
- **FAQ (3 Q&As):**
  1. **Q: What costs belong in true landed COGS beyond factory unit price?**
     **A:** Include unit manufacturing cost, inbound freight, customs duties/tariffs, packaging inserts, 3PL pick-and-pack fees, outbound shipping subsidy, and payment processing fees (`~2.9% + $0.30`).
  2. **Q: How is break-even ROAS calculated?**
     **A:** Break-even ROAS equals `1 / Contribution Margin %` (or `Selling Price / Pre-Ad Contribution Profit`). For example, a 40% contribution margin means a `2.50x` break-even ROAS.
  3. **Q: Why can a store with a "good" 3x ROAS still lose money?**
     **A:** If returns, discounts, payment fees, and fulfillment costs compress contribution margin below 33%, a 3.0x ROAS leaves negative net cash per order.

### 1.7 `csv-json-cleaner`
- **URL:** `https://kadrokit.pages.dev/tools/csv-json-cleaner`
- **`<title>` (55 chars):** `CSV & JSON Cleaner & Schema Formatter Online | KadroKit`
- **Meta Description (148 chars):** `Clean messy CSV and JSON files, trim whitespace, normalize headers, deduplicate rows, and export clean schemas for Notion and n8n. Free by KadroKit.`
- **H1:** `CSV / JSON Cleaner & Schema Formatter for No-Code Imports`
- **Primary Upsell CTA:** `Automate Data Pipelines -> Shop n8n Pro Ops Packs ($29–$39)` (`https://kadrokit.gumroad.com`)
- **Target Long-Tail Keywords:**
  - `clean csv for notion database import`
  - `csv to json schema formatter online`
  - `remove duplicate rows and trim csv whitespace`
  - `normalize csv headers snake case camel case`
  - `json to csv cleaner for n8n workflows`
- **FAQ (3 Q&As):**
  1. **Q: Why do Notion and n8n imports fail on raw CSV exports?**
     **A:** Common culprits include BOM characters, trailing spaces, inconsistent column casing, empty rows, or mismatched delimiters. Normalizing headers and trimming values prevents broken mappings.
  2. **Q: Does this tool upload my CSV or JSON data to any backend?**
     **A:** No. All parsing, deduplication, header normalization (`snake_case` / `camelCase` / `Title Case`), and CSV/JSON conversions happen locally inside your browser.
  3. **Q: Can I convert between CSV and JSON arrays for n8n testing?**
     **A:** Yes. You can paste either CSV or a JSON array of objects, clean and deduplicate fields, and export directly to clean CSV or formatted JSON.

### 1.8 `markdown-to-notion`
- **URL:** `https://kadrokit.pages.dev/tools/markdown-to-notion`
- **`<title>` (56 chars):** `Free Markdown to Notion SOP & Block Formatter | KadroKit`
- **Meta Description (147 chars):** `Convert SOP Markdown docs into clean Notion-ready checklists, callouts, toggles, and code blocks in seconds. Zero sign-up browser tool by KadroKit.`
- **H1:** `SOP & Checklist Markdown-to-Notion Block Formatter`
- **Primary Upsell CTA:** `Ship Client SOPs Faster -> Freelance & Agency Client Portal OS ($24)` (`https://kadrokit.gumroad.com/l/freelance-agency-os`)
- **Target Long-Tail Keywords:**
  - `markdown to notion block formatter`
  - `convert sop markdown to notion checklist`
  - `format ai output markdown for notion paste`
  - `notion callout and toggle markdown converter`
  - `clean chatgpt markdown for notion sops`
- **FAQ (3 Q&As):**
  1. **Q: Why does pasting raw AI Markdown into Notion sometimes break formatting?**
     **A:** Extra nested indentation, HTML tags, non-standard task lists, and mixed callout syntax often render as plain text in Notion. Cleaning and normalizing blocks first ensures clean checklists, headings, and code fences.
  2. **Q: Which Notion block types work best when converting SOPs?**
     **A:** Structured H2/H3 sections, `[ ]` to-do checklists, `>` quote/callout blocks, fenced code blocks with language tags, and concise bulleted steps paste most reliably into Notion.
  3. **Q: Can I copy formatted rich text or clean Markdown for Notion?**
     **A:** Yes. You can inspect the Notion-styled block preview and copy either normalized Notion Markdown or clean rich-block output in one click.

---

## 2. Embeddable Notion Mini-Widgets (`https://kadrokit.pages.dev/widgets/<slug>`)

All 4 widgets support query parameters: `?theme=dark|light&accent=22D3EE&title=...&embed=1` and include the discreet footer attribution in `?embed=1` mode: `Free widget by KadroKit` -> `https://kadrokit.pages.dev/packs`.

### 2.1 `progress`
- **URL:** `https://kadrokit.pages.dev/widgets/progress`
- **`<title>` (55 chars):** `Free Notion Progress Bar Widget (Dark/Light) | KadroKit`
- **Meta Description (147 chars):** `Embed a live year, quarter, month, or custom goal progress bar in Notion. Supports dark/light mode, custom accent colors, and ?embed=1 by KadroKit.`
- **H1:** `Year / Quarter / Custom Goal Progress Bar Widget`
- **Target Long-Tail Keywords:**
  - `notion progress bar widget embed`
  - `year and quarter progress bar for notion`
  - `dark mode notion goal progress widget`
  - `no login embeddable notion progress bar`
  - `custom accent notion progress bar url`
- **FAQ (3 Q&As):**
  1. **Q: How do I embed the KadroKit Progress Bar inside Notion?**
     **A:** Configure your mode (Year, Quarter, Month, Week, or Custom Dates), theme, and accent color, copy the generated `?embed=1` URL, type `/embed` in Notion, and paste the link.
  2. **Q: Does this Notion progress widget match Notion Dark Mode?**
     **A:** Yes. Pass `theme=dark` (Slate `#0F172A` / `#020617` palette) or `theme=light` in the URL parameters so it blends cleanly with your workspace theme.
  3. **Q: Do I need an account or third-party login to use it?**
     **A:** No. All configuration lives directly in the URL query parameters (`theme`, `accent`, `title`, `mode`, `start`, `end`), so it loads fast with zero sign-up.

### 2.2 `pomodoro`
- **URL:** `https://kadrokit.pages.dev/widgets/pomodoro`
- **`<title>` (56 chars):** `Free Notion Pomodoro Focus Timer Widget Embed | KadroKit`
- **Meta Description (147 chars):** `Embed a minimalist Pomodoro focus timer and session counter inside Notion. Customizable dark/light theme, accent color, and zero login by KadroKit.`
- **H1:** `Focus Pomodoro Timer & Session Counter Widget`
- **Target Long-Tail Keywords:**
  - `free notion pomodoro timer widget`
  - `embeddable focus timer for notion dark mode`
  - `minimalist pomodoro session counter notion`
  - `no signup notion study timer widget`
  - `customizable pomodoro iframe notion`
- **FAQ (3 Q&As):**
  1. **Q: Can I customize focus and break intervals in the Notion Pomodoro widget?**
     **A:** Yes. Choose standard 25/5, deep-work 50/10, or custom durations in the configurator and embed the generated URL directly on your Notion dashboard.
  2. **Q: Does the session counter persist if I reload my Notion page?**
     **A:** Yes. Completed focus sessions are saved locally in browser storage (`localStorage`) per widget instance without requiring any account.
  3. **Q: Will it alert me when a focus block ends?**
     **A:** Yes. You can toggle an optional soft Web Audio chime inside the widget so you never miss a break or next sprint.

### 2.3 `world-clock`
- **URL:** `https://kadrokit.pages.dev/widgets/world-clock`
- **`<title>` (56 chars):** `Free Notion World Clock Multi-Timezone Widget | KadroKit`
- **Meta Description (148 chars):** `Track remote team timezones inside Notion with an embeddable multi-city world clock widget. Supports dark/light mode and custom accents by KadroKit.`
- **H1:** `Multi-Timezone Remote Team Clock Widget`
- **Target Long-Tail Keywords:**
  - `notion world clock widget embed`
  - `multi timezone clock widget for notion`
  - `remote team timezone widget notion`
  - `dark mode digital world clock notion`
  - `embeddable timezone tracker notion`
- **FAQ (3 Q&As):**
  1. **Q: How many timezones can I display in the Notion World Clock widget?**
     **A:** You can configure multiple IANA timezones (such as New York, London, Berlin, Singapore, and Tokyo) via URL parameters so remote teams see live overlapping work hours at a glance.
  2. **Q: Does it handle Daylight Saving Time automatically?**
     **A:** Yes. The widget uses standard browser `Intl.DateTimeFormat` IANA timezone rules, so DST shifts update automatically with zero manual adjustment.
  3. **Q: Can I switch between 12-hour and 24-hour time formats?**
     **A:** Yes. Toggle 12h/24h display and day/night indicators in the configurator before copying your `?embed=1` Notion link.

### 2.4 `countdown`
- **URL:** `https://kadrokit.pages.dev/widgets/countdown`
- **`<title>` (58 chars):** `Free Notion Launch & Milestone Countdown Widget | KadroKit`
- **Meta Description (147 chars):** `Add a sleek launch, exam, or milestone countdown widget to any Notion page. Customize theme, accent hex, and target date with ?embed=1 by KadroKit.`
- **H1:** `Launch & Milestone Countdown Widget`
- **Target Long-Tail Keywords:**
  - `notion launch countdown timer widget`
  - `free milestone countdown embed for notion`
  - `exam and deadline countdown widget notion`
  - `dark mode countdown timer notion url`
  - `product launch countdown notion widget`
- **FAQ (3 Q&As):**
  1. **Q: How do I set a specific launch date and title for the Notion Countdown widget?**
     **A:** Pick your target ISO date/time and label in the KadroKit widget configurator—your settings are encoded into URL parameters (`target`, `title`, `theme`, `accent`, `embed=1`) ready for `/embed`.
  2. **Q: What happens when the countdown reaches zero?**
     **A:** The timer cleanly transitions into a completed milestone badge (`Launch Day` / `00d 00h 00m 00s`) instead of showing negative numbers.
  3. **Q: Can I embed multiple countdowns on the same Notion workspace?**
     **A:** Yes. Each `/embed` URL stores its own parameters independently, so you can track Q4 OKRs, product launches, and client deadlines side by side.

---

## 3. Notion Marketplace Intel (4 Notion Systems: Lite Free + Pro Upgrades)

> **Submission Compliance Note:** Notion Marketplace requires `"Share to web"` + `"Allow duplicate as template"` enabled, realistic sample data inside every database, a clear `"Getting Started / Setup"` callout on the root page, and clean relation/rollup or Formulas 2.0 properties.

### 3.1 Freelance & Agency System (`freelance-portal-lite` -> `freelance-agency-os`)
- **Marketplace Primary Category:** `Freelance` (Secondary/Tag fit: `Work` -> `Operations`)
- **Recommended Tags / Keywords:** `freelance crm`, `client portal`, `agency os`, `retainer tracker`, `invoice & tax tracker`, `project pipeline`, `sop hub`
- **Conversion Hook (Lite `$0+`):**
  > *Stop losing scope, deadlines, and invoices across messy docs. Duplicate this clean client & deliverable tracker in 1 click—pre-populated with sample client retainers and ready for daily ops.*
- **Pro Upgrade Hook (`$24` — `freelance-agency-os`):**
  > *Unlock the full multi-database Agency Client Portal OS + automated Excel Finance & Tax Workbook (quarterly tax cushion, utilization rate, retainer P&L, and client-shareable portal views).*

### 3.2 Indie SaaS Launch System (`saas-launch-lite` -> `indie-saas-launch-os`)
- **Marketplace Primary Category:** `Work` -> Sub-category: `Startup` (Secondary fit: `Product`)
- **Recommended Tags / Keywords:** `indie hacker`, `saas launch checklist`, `mrr tracker`, `product roadmap`, `runway calculator`, `gtm launch`, `unit economics`
- **Conversion Hook (Lite `$0+`):**
  > *Ship your MVP without forgetting DNS, Stripe webhooks, legal pages, or Product Hunt assets. A tactical, zero-fluff SaaS launch checklist built for solo founders.*
- **Pro Upgrade Hook (`$29` — `indie-saas-launch-os`):**
  > *Go beyond launch day: connect your roadmap, GTM experiments, feedback triage, and MRR tracker to the included Python-verified Excel Unit Economics & Runway Model (CAC, LTV, Payback, 24-month cash runway).*

### 3.3 Job Search & Technical Interview System (`job-crm-lite` -> `job-search-interview-crm`)
- **Marketplace Primary Category:** `Life` -> Sub-category: `Career Building` (Secondary fit: `School` -> `Career Building`)
- **Recommended Tags / Keywords:** `job tracker`, `interview prep`, `technical interview crm`, `application pipeline`, `follow up tracker`, `career os`, `software engineer jobs`
- **Conversion Hook (Lite `$0+`):**
  > *Turn chaotic spreadsheets into a structured job pipeline. Track roles, recruiter contacts, application stages, and interview dates in one clean Notion board.*
- **Pro Upgrade Hook (`$15` — `job-search-interview-crm`):**
  > *Upgrade to the Technical Interview CRM + Follow-up Engine: formula-driven stale-application alerts, STAR behavioral story bank, system design & LeetCode prep log, compensation comparison matrix, and ready-to-send follow-up scripts.*

### 3.4 E-Commerce COGS & Profit System (`ecommerce-cogs-lite` -> `ecommerce-profit-command`)
- **Marketplace Primary Category:** `Work` -> Sub-category: `Operations` (Secondary fit: `Freelance` / `Startup`)
- **Recommended Tags / Keywords:** `ecommerce operations`, `cogs tracker`, `sku margin`, `shopify profit`, `break even roas`, `inventory reorder`, `landed cost`
- **Conversion Hook (Lite `$0+`):**
  > *Know your true margin before scaling ads. A plug-and-play Notion SKU tracker to log factory cost, shipping, and target retail price per product.*
- **Pro Upgrade Hook (`$24` — `ecommerce-profit-command`):**
  > *Step up to full E-Commerce COGS & Profit Command: supplier & PO tracker, SKU reorder alerts, ad-channel ROAS thresholds, plus the companion Excel Landed Cost & Break-Even ROAS Workbook.*

---

## 4. n8n Template Gallery Intel (5 Free Starter Workflows + Cloud 30% Affiliate Angle)

> **Creator Hub Submission Rules:** Submit 1 template at a time until 3 are approved (unlocking Verified Creator status). Every `.json` MUST have zero hardcoded API keys/secrets, use proper n8n credential placeholders, rename default nodes descriptively, and include an on-canvas **Sticky Note** with setup instructions and the **n8n Cloud 30% recurring affiliate CTA** (n8n pays 30% recurring commission for the first 12 months on n8n Cloud referrals).

### Universal n8n Cloud Affiliate Setup CTA Block (Include in Descriptions & Sticky Notes)
> **Run this workflow in 2 minutes (No server setup):** Import this JSON directly into **n8n Cloud** (`[N8N_AFFILIATE_URL]`) for managed webhooks, instant HTTPS endpoints, and zero DevOps maintenance—or self-host via Docker.

### 4.1 `free-01-lead-intake-triage.json` — AI Lead Intake & Slack/Email Triage
- **Gallery Category:** `CRM & Sales` / `AI`
- **Recommended Node Tags:** `n8n-nodes-base.webhook`, `@n8n/n8n-nodes-langchain.openAi` (or `n8n-nodes-base.openAi`), `n8n-nodes-base.if`, `n8n-nodes-base.slack`, `n8n-nodes-base.emailSend`
- **SEO Gallery Title:** `AI Inbound Lead Intake, Scoring & Slack/Email Triage via Webhook`
- **Setup & Conversion Hook:** *Stop letting hot inbound leads sit unread. Capture form webhooks, classify budget/intent with AI, route high-value deals to Slack immediately, and trigger automated triage emails. Deploy on n8n Cloud in 2 minutes—or unlock 8 full AI Sales Ops workflows in the KadroKit Pro Pack (`$39`).*

### 4.2 `free-02-invoice-ocr-sheets.json` — Automated Invoice Intake to Google Sheets
- **Gallery Category:** `Operations & Finance` / `Data Integration`
- **Recommended Node Tags:** `n8n-nodes-base.emailReadImap` (or `n8n-nodes-base.gmailTrigger`), `n8n-nodes-base.httpRequest`, `n8n-nodes-base.code`, `n8n-nodes-base.googleSheets`
- **SEO Gallery Title:** `Automated Vendor Invoice Intake & Expense Logging to Google Sheets`
- **Setup & Conversion Hook:** *Eliminate manual PDF invoice data entry. Watch incoming billing emails, extract vendor, invoice number, subtotal, and tax fields, and append clean audit-ready rows to Google Sheets. Start fast on n8n Cloud—or upgrade to the 6-workflow Finance & Bookkeeping Ops Pack (`$29`).*

### 4.3 `free-03-competitor-price-monitor.json` — Competitor Pricing & Page Change Alert
- **Gallery Category:** `Marketing & Competitive Intel` / `IT & DevOps`
- **Recommended Node Tags:** `n8n-nodes-base.scheduleTrigger`, `n8n-nodes-base.httpRequest`, `n8n-nodes-base.html`, `n8n-nodes-base.code`, `n8n-nodes-base.slack`
- **SEO Gallery Title:** `Scheduled Competitor Pricing & Landing Page Change Monitor to Slack`
- **Setup & Conversion Hook:** *Catch competitor pricing shifts and feature launches the same day they ship. Runs on a cron Schedule Trigger, hashes/extracts key DOM blocks, and alerts Slack only when real changes occur. Run reliably 24/7 on n8n Cloud—or get all 6 workflows in the Growth & Competitive Intel Pack (`$39`).*

### 4.4 `free-04-github-issue-to-notion.json` — GitHub Issue Sync to Notion Task Database
- **Gallery Category:** `Engineering & Product` / `DevOps`
- **Recommended Node Tags:** `n8n-nodes-base.githubTrigger`, `n8n-nodes-base.set`, `n8n-nodes-base.notion`, `n8n-nodes-base.if`
- **SEO Gallery Title:** `Two-Way Ready GitHub Issue & Label Sync to Notion Task Database`
- **Setup & Conversion Hook:** *Keep engineering and product aligned without manual copy-paste. Automatically mirror new or updated GitHub issues, labels, and links straight into your Notion sprint database. Instant HTTPS webhooks work out-of-the-box on n8n Cloud—pairs cleanly with KadroKit's Indie SaaS Launch OS (`$29`).*

### 4.5 `free-05-weekly-stripe-kpis-digest.json` — Weekly Stripe Revenue KPI Digest
- **Gallery Category:** `Operations & Finance` / `SaaS`
- **Recommended Node Tags:** `n8n-nodes-base.scheduleTrigger`, `n8n-nodes-base.stripe` (or `n8n-nodes-base.httpRequest`), `n8n-nodes-base.code`, `n8n-nodes-base.slack`, `n8n-nodes-base.emailSend`
- **SEO Gallery Title:** `Weekly Stripe MRR, New Charges & Refund KPI Digest to Slack/Email`
- **Setup & Conversion Hook:** *Wake up every Monday with your exact Stripe cash pulse—gross volume, new customers, failed charges, and refund rate—delivered automatically to Slack or email. Host effortlessly on n8n Cloud, and pair with KadroKit's SaaS Unit Economics OS (`$29`) or Finance Ops Pack (`$29`).*

---

## 5. Gumroad Pricing Anchors & Bundle Copy Hooks (7 Paid Pro Packs)

### Portfolio Pricing & Bundle Anchor Architecture
- **Storefront Anchor Strategy:** Position every single pack against two clear benchmarks:
  1. **DIY Engineering Time Anchor:** `15–30 hours` of database architecture, Excel formula debugging, or n8n JSON wiring (`$750–$3,000` opportunity cost).
  2. **Agency / Automation Retainer Anchor:** Hiring a Notion consultant or n8n engineer costs `$500–$2,500+` per system.
  3. **Cross-Pack Bundle Anchor (Storefront Tiering):**
     - **Single Pack:** `$15–$39` (one-time, lifetime updates, zero recurring SaaS fees).
     - **KadroKit Notion Operator Bundle (All 4 Notion + Excel Systems):** Value `$92` individual -> Bundle anchor **`$69`** (save `$23` / 25%).
     - **KadroKit n8n Automation Suite (All 3 n8n Pro Packs = 20 Workflows):** Value `$107` individual -> Bundle anchor **`$79`** (save `$28` / 26%).

### Pack-by-Pack Pricing Anchors & Copy Hooks

1. **`freelance-agency-os` — Freelance & Agency Client Portal OS + Finance Workbook (`$24`)**
   - **URL:** `https://kadrokit.gumroad.com/l/freelance-agency-os`
   - **Price Anchor:** *"Replaces 18+ hours of custom Notion + spreadsheet setup (worth $900+ in unbilled time) for a single $24 payment."*
   - **Copy Hook:** *"Look like a $10k/mo agency from day one. Client-ready Notion portal, milestone & retainer tracker, SOP library, plus a formula-driven Excel Finance & Quarterly Tax Workbook so you never get blindsided by tax season."*
   - **Gumroad Tags:** `notion template`, `freelance os`, `client portal`, `agency operations`, `freelance finance`

2. **`indie-saas-launch-os` — Indie SaaS Launch & MRR Operating System + Runway Model (`$29`)**
   - **URL:** `https://kadrokit.gumroad.com/l/indie-saas-launch-os`
   - **Price Anchor:** *"Cheaper than one month of SaaS analytics tools—own your Notion launch HQ + CFO-grade Excel Runway Model forever for $29."*
   - **Copy Hook:** *"Ship faster and know your numbers cold. Combines a 6-module Notion Launch & Roadmap OS with a Python-verified Excel Unit Economics Workbook (CAC, LTV:CAC, payback months, burn rate, and 24-month runway sensitivity)."*
   - **Gumroad Tags:** `indie saas`, `notion startup os`, `mrr tracker`, `saas unit economics`, `runway model`

3. **`job-search-interview-crm` — Job Search & Technical Interview CRM + Follow-up Engine (`$15`)**
   - **URL:** `https://kadrokit.gumroad.com/l/job-search-interview-crm`
   - **Price Anchor:** *"Less than the cost of one coffee meeting—turn a 3-month job hunt into an organized pipeline that lands higher offers faster for $15."*
   - **Copy Hook:** *"Stop applying into the void. Track every application, recruiter touchpoint, stale-follow-up alert, LeetCode/System Design prep log, STAR story bank, and side-by-side offer compensation breakdown in one sharp Notion CRM."*
   - **Gumroad Tags:** `job tracker notion`, `technical interview`, `career crm`, `software engineer job search`, `interview prep`

4. **`ecommerce-profit-command` — E-Commerce COGS & Profit Command Center + Excel Workbook (`$24`)**
   - **URL:** `https://kadrokit.gumroad.com/l/ecommerce-profit-command`
   - **Price Anchor:** *"One mispriced SKU or unprofitable ad campaign costs hundreds. Lock down your true landed margins and break-even ROAS for $24."*
   - **Copy Hook:** *"Revenue is vanity; contribution margin is sanity. Manage SKUs, suppliers, purchase orders, and reorder triggers in Notion—backed by an automated Excel Landed Cost, Fee & Break-Even ROAS Workbook."*
   - **Gumroad Tags:** `ecommerce notion`, `cogs calculator`, `shopify profit`, `break even roas`, `sku tracker`

5. **`n8n-sales-ops-pack` — n8n AI Sales Ops Pack (8 Production Workflows) (`$39`)**
   - **URL:** `https://kadrokit.gumroad.com/l/n8n-sales-ops-pack`
   - **Price Anchor:** *"Hiring an automation freelancer for 8 custom AI sales workflows runs $1,600+. Import all 8 clean JSON blueprints in 5 minutes for $39 (~$4.88/workflow)."*
   - **Copy Hook:** *"Automate lead enrichment, AI qualification, personalized outreach drafting, CRM sync, meeting prep briefs, and stalled-deal follow-ups. Works on n8n Cloud and self-hosted instances—zero hardcoded secrets, sticky-note documented."*
   - **Gumroad Tags:** `n8n workflows`, `ai sales automation`, `lead enrichment`, `n8n json`, `crm automation`

6. **`n8n-finance-ops-pack` — n8n Finance & Bookkeeping Ops Pack (6 Workflows) (`$29`)**
   - **URL:** `https://kadrokit.gumroad.com/l/n8n-finance-ops-pack`
   - **Price Anchor:** *"Save 6–10 hours of monthly bookkeeping reconciliation (and $1,000+ in custom integration dev) for $29 (~$4.83/workflow)."*
   - **Copy Hook:** *"Put back-office finance on rails. Includes 6 production n8n workflows for invoice OCR parsing, Stripe payout reconciliation, failed-payment dunning alerts, expense categorization, weekly P&L Slack digests, and tax reserve logging."*
   - **Gumroad Tags:** `n8n finance`, `invoice automation`, `stripe n8n`, `bookkeeping workflow`, `n8n templates`

7. **`n8n-growth-ops-pack` — n8n Growth & Competitive Intel Ops Pack (6 Workflows) (`$39`)**
   - **URL:** `https://kadrokit.gumroad.com/l/n8n-growth-ops-pack`
   - **Price Anchor:** *"Replaces $150+/mo in SaaS monitoring & content ops subscriptions with 6 owned, self-customizable n8n workflows for $39 one-time."*
   - **Copy Hook:** *"Monitor competitors and compound organic reach on autopilot. Includes 6 ready-to-import n8n workflows for pricing/changelog monitors, Reddit/HN keyword listeners, SEO content briefs, social repurposing, and weekly growth KPI digests."*
   - **Gumroad Tags:** `n8n growth`, `competitor monitoring`, `n8n marketing automation`, `content workflow`, `n8n pack`
