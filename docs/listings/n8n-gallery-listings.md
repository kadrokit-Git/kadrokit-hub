# KadroKit Wave 1 — n8n Template Gallery Copy Kit

- **Canonical Web Hub:** `https://kadrokit.pages.dev`
- **Pro Packs Storefront:** `https://kadrokit.gumroad.com`
- **Support:** `kadrokit.hq@gmail.com`

> **n8n Creator Hub Submission Notes:**
> - Submit 1 template at a time until 3 are approved (unlocking Verified Creator status).
> - Replace `[N8N_AFFILIATE_URL]` with your live n8n PartnerStack / Cloud referral link before pasting into the Creator Hub description.
> - All 5 starter JSONs under `products/n8n-packs/free/` include descriptive node names, zero hardcoded secrets, and on-canvas Sticky Note setup guides.

---

### Universal n8n Cloud Affiliate CTA Block (Append to Every Gallery Listing)

> **Run this workflow in 2 minutes (No server setup):** Import this template directly into **[n8n Cloud]([N8N_AFFILIATE_URL])** for managed webhooks, instant HTTPS endpoints, and zero DevOps maintenance—or self-host via Docker.

---

## 1. AI Lead Intake & Slack/Email Triage
- **File:** `products/n8n-packs/free/free-01-lead-intake-triage.json`
- **Gallery SEO Title:** `AI Inbound Lead Intake, Scoring & Slack/Email Triage via Webhook`
- **Category:** `CRM & Sales` / `AI`
- **Recommended Node Tags:** `n8n-nodes-base.webhook`, `n8n-nodes-base.openAi`, `n8n-nodes-base.if`, `n8n-nodes-base.slack`, `n8n-nodes-base.emailSend`
- **Description:**
  Stop letting hot inbound leads sit unread in a shared inbox. This workflow captures inbound form submissions via Webhook, scores lead intent and budget fit with AI, routes high-priority opportunities straight to your sales Slack channel with a structured summary, and triggers an immediate tailored follow-up email.
- **Setup Steps:**
  1. Import `free-01-lead-intake-triage.json` into **n8n Cloud** (`[N8N_AFFILIATE_URL]`) or your self-hosted n8n instance.
  2. Connect your **OpenAI**, **Slack**, and **SMTP / Email** credentials in the flagged nodes.
  3. Copy the Webhook production URL into your Typeform, Tally, Webflow, or custom landing page form (use our free [n8n Webhook JSON Payload Inspector](https://kadrokit.pages.dev/tools/n8n-webhook-inspector) to verify field paths).
  4. Send a test payload from `sample-payloads/` and activate the workflow.
- **Pro Pack + n8n Cloud CTA:**
  Want the full 8-workflow revenue engine (AI lead enrichment, CRM deal sync, meeting prep briefs, and stalled-deal follow-ups)? Grab the **[n8n AI Sales Ops Pack (`$39`)](https://kadrokit.gumroad.com/l/n8n-sales-ops-pack)** — and deploy effortlessly on **[n8n Cloud]([N8N_AFFILIATE_URL])**.

---

## 2. Automated Invoice Intake to Google Sheets
- **File:** `products/n8n-packs/free/free-02-invoice-ocr-sheets.json`
- **Gallery SEO Title:** `Automated Vendor Invoice Intake & Expense Logging to Google Sheets`
- **Category:** `Operations & Finance` / `Data Integration`
- **Recommended Node Tags:** `n8n-nodes-base.emailReadImap`, `n8n-nodes-base.httpRequest`, `n8n-nodes-base.code`, `n8n-nodes-base.googleSheets`
- **Description:**
  Eliminate manual invoice data entry every month. This workflow watches incoming billing emails, parses key invoice fields (vendor, invoice ID, subtotal, tax, total, due date), normalizes currency formatting, and appends clean, audit-ready rows straight into a Google Sheets ledger.
- **Setup Steps:**
  1. Import `free-02-invoice-ocr-sheets.json` into **n8n Cloud** (`[N8N_AFFILIATE_URL]`) or self-hosted n8n.
  2. Connect your **IMAP / Gmail** billing inbox credential and your **Google Sheets** OAuth credential.
  3. Point the Google Sheets node to your target spreadsheet tab (`Vendor Invoices`) and verify column headers match the Sticky Note spec.
  4. Run once manually with a sample invoice email, then activate.
- **Pro Pack + n8n Cloud CTA:**
  Ready to automate Stripe payout reconciliation, failed-payment dunning, tax-reserve tracking, and weekly P&L digests? Upgrade to the **[n8n Finance & Bookkeeping Ops Pack (`$29`)](https://kadrokit.gumroad.com/l/n8n-finance-ops-pack)** and host on **[n8n Cloud]([N8N_AFFILIATE_URL])**.

---

## 3. Competitor Pricing & Page Change Alert
- **File:** `products/n8n-packs/free/free-03-competitor-price-monitor.json`
- **Gallery SEO Title:** `Scheduled Competitor Pricing & Landing Page Change Monitor to Slack`
- **Category:** `Marketing & Competitive Intel` / `IT & DevOps`
- **Recommended Node Tags:** `n8n-nodes-base.scheduleTrigger`, `n8n-nodes-base.httpRequest`, `n8n-nodes-base.html`, `n8n-nodes-base.code`, `n8n-nodes-base.slack`
- **Description:**
  Catch competitor pricing shifts and positioning updates the same day they ship. Triggered on a customizable cron schedule, this workflow fetches target pricing pages, strips noisy dynamic timestamps, compares a content hash against the previous snapshot, and posts to Slack only when real changes occur.
- **Setup Steps:**
  1. Import `free-03-competitor-price-monitor.json` into **n8n Cloud** (`[N8N_AFFILIATE_URL]`) or self-hosted n8n.
  2. Set your target competitor URLs in the configuration node and customize your Schedule Trigger using the free [KadroKit n8n Cron Builder](https://kadrokit.pages.dev/tools/n8n-cron-builder).
  3. Connect your **Slack** credential and pick your `#competitive-intel` channel.
  4. Test one run manually to seed the initial snapshot hash, then activate for 24/7 monitoring.
- **Pro Pack + n8n Cloud CTA:**
  Unlock all 6 competitive intel, community keyword listener, SEO brief, and content repurposing workflows in the **[n8n Growth & Competitive Intel Ops Pack (`$39`)](https://kadrokit.gumroad.com/l/n8n-growth-ops-pack)** — runs reliably 24/7 on **[n8n Cloud]([N8N_AFFILIATE_URL])**.

---

## 4. GitHub Issue Sync to Notion Task Database
- **File:** `products/n8n-packs/free/free-04-github-issue-to-notion.json`
- **Gallery SEO Title:** `Two-Way Ready GitHub Issue & Label Sync to Notion Task Database`
- **Category:** `Engineering & Product` / `DevOps`
- **Recommended Node Tags:** `n8n-nodes-base.githubTrigger`, `n8n-nodes-base.set`, `n8n-nodes-base.notion`, `n8n-nodes-base.if`
- **Description:**
  Keep engineering and product aligned without manual ticket copy-pasting. Whenever a GitHub issue is opened, labeled, or closed, this workflow normalizes priority/label metadata and creates or updates the linked task card in your Notion sprint database.
- **Setup Steps:**
  1. Import `free-04-github-issue-to-notion.json` into **n8n Cloud** (`[N8N_AFFILIATE_URL]`) for instant managed HTTPS webhooks.
  2. Connect your **GitHub** credential and select your target repository (`issues` events).
  3. Connect your **Notion** integration token and map your Sprint/Tasks database ID.
  4. Open or label a test issue on GitHub to confirm the Notion record syncs cleanly.
- **Pro Pack + n8n Cloud CTA:**
  Pairs seamlessly with **[Indie SaaS Launch & MRR Operating System (`$29`)](https://kadrokit.gumroad.com/l/indie-saas-launch-os)** (for product roadmaps) and **[n8n Growth & Competitive Intel Ops Pack (`$39`)](https://kadrokit.gumroad.com/l/n8n-growth-ops-pack)**. Host effortlessly on **[n8n Cloud]([N8N_AFFILIATE_URL])**.

---

## 5. Weekly Stripe Revenue KPI Digest
- **File:** `products/n8n-packs/free/free-05-weekly-stripe-kpis-digest.json`
- **Gallery SEO Title:** `Weekly Stripe MRR, New Charges & Refund KPI Digest to Slack/Email`
- **Category:** `Operations & Finance` / `SaaS`
- **Recommended Node Tags:** `n8n-nodes-base.scheduleTrigger`, `n8n-nodes-base.httpRequest`, `n8n-nodes-base.code`, `n8n-nodes-base.slack`, `n8n-nodes-base.emailSend`
- **Description:**
  Wake up every Monday with your exact Stripe cash pulse—gross revenue, net volume, successful charges, failed payments, and refund rate—aggregated automatically and delivered to Slack or email.
- **Setup Steps:**
  1. Import `free-05-weekly-stripe-kpis-digest.json` into **n8n Cloud** (`[N8N_AFFILIATE_URL]`) or self-hosted n8n.
  2. Add a restricted read-only **Stripe** API key credential (never hardcode keys inside HTTP nodes).
  3. Connect **Slack** or **SMTP / Email** for delivery and adjust your Monday morning cron in the Schedule Trigger.
  4. Execute once manually to inspect the formatted KPI block, then activate.
- **Pro Pack + n8n Cloud CTA:**
  Want full Stripe reconciliation, dunning alerts, and automated bookkeeping? Grab the **[n8n Finance & Bookkeeping Ops Pack (`$29`)](https://kadrokit.gumroad.com/l/n8n-finance-ops-pack)** or **[Indie SaaS Launch & MRR OS (`$29`)](https://kadrokit.gumroad.com/l/indie-saas-launch-os)** — powered by **[n8n Cloud]([N8N_AFFILIATE_URL])**.
