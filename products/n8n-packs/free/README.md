# KadroKit Free n8n Starter Workflows (Wave 1)

5 production-ready, zero-bloat n8n v1+ JSON templates built for operators, freelancers, and lean engineering teams.

## Included Workflows

| File | Workflow Name | Key Nodes |
| :--- | :--- | :--- |
| `free-01-lead-intake-triage.json` | AI Lead Intake & Slack/Email Triage | Webhook, Set, OpenAI HTTP Request, Code, If, Slack, Email, Respond to Webhook |
| `free-02-invoice-ocr-sheets.json` | Automated Invoice Intake to Google Sheets | Webhook, OpenAI HTTP Request, Code, Google Sheets, If, Slack |
| `free-03-competitor-price-monitor.json` | Competitor Pricing & Page Change Alert | Schedule Trigger, Code (SHA-256 diff), HTTP Request, If, Slack |
| `free-04-github-issue-to-notion.json` | GitHub Issue Sync to Notion Task Database | Webhook, If, Code, Notion Database Page |
| `free-05-weekly-stripe-kpis-digest.json` | Weekly Stripe Revenue KPI Digest | Schedule Trigger, Code, Stripe HTTP Request, Slack |

## Step-by-Step Import & Setup

1. **Open n8n** (self-hosted v1.30+ or **n8n Cloud**).
2. Click **Add Workflow** -> **... (top-right menu)** -> **Import from File** and select any `.json` file above.
3. Read the green **Setup Guide** sticky note inside the canvas for required credential types and field mappings.
4. Create and attach your credentials inside n8n (never paste raw API keys directly into JSON):
   - OpenAI (`openAiApi`)
   - Slack (`slackApi`)
   - Google Sheets (`googleSheetsOAuth2Api`)
   - Notion (`notionApi`)
   - Stripe Restricted Key (`stripeApi`)
   - SMTP (`smtp`)
5. Click **Test Workflow** with sample payloads or use KadroKit's free browser utilities:
   - [n8n Cron Expression Builder](https://kadrokit.pages.dev/tools/n8n-cron-builder)
   - [n8n Webhook JSON Payload Inspector](https://kadrokit.pages.dev/tools/n8n-webhook-inspector)
6. Toggle the workflow **Active** once verified.

## Need Managed Hosting? Run on n8n Cloud

Skip server maintenance, SSL certs, and queue workers. Spin up a managed n8n Cloud workspace in under 2 minutes with built-in webhook URLs, credential encryption, and automatic execution logs:

- **Launch on n8n Cloud:** `https://n8n.io/cloud/?ref=kadrokit` *(affiliate partner link)*

## Upgrade to KadroKit n8n Pro Packs

Ready to automate full revenue, finance, and growth pipelines with retries, dead-letter error handling, and sample webhook payloads?

- [n8n AI Sales Ops Pack (8 Workflows) — $39](https://kadrokit.gumroad.com/l/n8n-sales-ops-pack)
- [n8n Finance & Bookkeeping Ops Pack (6 Workflows) — $29](https://kadrokit.gumroad.com/l/n8n-finance-ops-pack)
- [n8n Growth & Competitive Intel Ops Pack (6 Workflows) — $39](https://kadrokit.gumroad.com/l/n8n-growth-ops-pack)

Support: `kadrokit.hq@gmail.com` | Hub: `https://kadrokit.pages.dev`
