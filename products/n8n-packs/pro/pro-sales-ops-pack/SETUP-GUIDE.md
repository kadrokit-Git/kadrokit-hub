# KadroKit n8n AI Sales Ops Pack — Setup Guide

8 production-ready n8n workflows (`n8n >= 1.30.0`, Cloud & Self-Hosted Docker) with inline sticky-note setup instructions and zero hardcoded secrets.

## Included Workflows (8)

| # | File | Purpose | Primary Trigger |
| :-: | :--- | :--- | :--- |
| 1 | `01-inbound-lead-enrichment-crm.json` | Enrich inbound leads with AI ICP scoring & sync CRM | Webhook |
| 2 | `02-calendly-booking-prep-brief.json` | Generate pre-call company & attendee prep briefs to Slack | Webhook |
| 3 | `03-proposal-signed-onboarding-kickoff.json` | Provision client Notion workspace, Slack alert & kickoff mail | Webhook |
| 4 | `04-stale-deal-rescue-sequence.json` | Detect stalled deals and draft tailored AI nudge sequences | Schedule |
| 5 | `05-gong-call-transcript-followup.json` | Extract action items & draft buyer follow-up emails | Webhook |
| 6 | `06-linkedin-intent-signal-router.json` | Route high-intent social/buying signals to SDR Slack alerts | Webhook |
| 7 | `07-trial-signup-product-qualified-lead.json` | Flag PQL milestones and notify founders immediately | Webhook |
| 8 | `08-weekly-pipeline-forecast-digest.json` | Summarize weekly pipeline stages, ARR coverage & risks | Schedule |

## Required Credentials Checklist
- [ ] `openAiApi` — AI enrichment, call summaries, and follow-up drafts
- [ ] `notionApi` — CRM, pipeline, and onboarding workspace sync
- [ ] `slackApi` — Instant `#sales-alerts` and digest delivery
- [ ] `googleSheetsOAuth2Api` — Structured pipeline and forecast logging
- [ ] `smtp` — Automated client kickoff and rescue emails

## Quickstart & Dry-Run Testing
1. Import `.json` files via n8n **Workflows -> Import from File**.
2. Replace placeholders (`YOUR_NOTION_DATABASE_ID`, `YOUR_NOTION_DEALS_DB_ID`, `YOUR_GOOGLE_SHEET_ID`) shown inside each canvas Sticky Note.
3. Attach credentials and test webhooks safely using `sample-payloads/`:
   - `sample-payloads/lead-intake-sample.json`
   - `sample-payloads/calendly-booking-sample.json`
   - `sample-payloads/proposal-signed-sample.json`
   - `sample-payloads/pql-event-sample.json`
4. Inspect custom webhook paths or cron schedules using our free browser utilities:
   - [KadroKit n8n Webhook Inspector](https://kadrokit.pages.dev/tools/n8n-webhook-inspector)
   - [KadroKit n8n Cron Builder](https://kadrokit.pages.dev/tools/n8n-cron-builder)

## License & Support
Single-seat / company internal commercial license included. Questions or custom workflow requests: `kadrokit.hq@gmail.com` · [kadrokit.pages.dev](https://kadrokit.pages.dev)
