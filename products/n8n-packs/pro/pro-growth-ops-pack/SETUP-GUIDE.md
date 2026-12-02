# KadroKit n8n Growth & Competitive Intel Ops Pack — Setup Guide

6 production-ready competitive monitoring, SERP tracking, brand mention listening, and content ops n8n workflows (`n8n >= 1.30.0`, Cloud & Self-Hosted Docker).

## Included Workflows (6)

| # | File | Purpose | Primary Trigger |
| :-: | :--- | :--- | :--- |
| 1 | `01-competitor-changelog-ai-brief.json` | Fetch competitor changelog/pricing updates & post AI diff briefs | Schedule |
| 2 | `02-serp-keyword-rank-tracker.json` | Track target SERP positions & log weekly rank shifts to Sheets | Schedule |
| 3 | `03-g2-reddit-brand-mention-monitor.json` | Monitor G2/Reddit keyword mentions with sentiment triage | Schedule |
| 4 | `04-content-repurpose-blog-to-social.json` | Repurpose long-form posts into multi-channel social threads | Webhook |
| 5 | `05-utm-campaign-attribution-cleaner.json` | Normalize messy UTM campaign parameters before warehouse/Sheet sync | Webhook |
| 6 | `06-weekly-growth-experiment-scorecard.json` | Compile weekly experiment velocity & conversion KPI scorecard | Schedule |

## Required Credentials Checklist
- [ ] `openAiApi` — Diff summarization, sentiment scoring, and content repurposing
- [ ] `notionApi` — Growth experiments & intel repository sync
- [ ] `googleSheetsOAuth2Api` — SERP ranking history & cleaned UTM ledger
- [ ] `slackApi` — `#competitive-intel` and `#growth-weekly` digests
- [ ] Optional: `YOUR_SERPAPI_KEY` for `02-serp-keyword-rank-tracker.json`

## Quickstart & Dry-Run Testing
1. Import `.json` files via n8n **Workflows -> Import from File**.
2. Fill in `YOUR_SERPAPI_KEY`, `YOUR_GOOGLE_SHEET_ID`, and Notion database IDs noted on each canvas Sticky Note.
3. Replay test webhooks from `sample-payloads/` before activating:
   - `sample-payloads/repurpose-article-sample.json`
   - `sample-payloads/utm-conversion-sample.json`
4. Tune cron frequencies or inspect custom JSON payloads cleanly:
   - [KadroKit n8n Cron Builder](https://kadrokit.pages.dev/tools/n8n-cron-builder)
   - [KadroKit n8n Webhook Inspector](https://kadrokit.pages.dev/tools/n8n-webhook-inspector)

## License & Support
Single-seat / company internal commercial license included. Questions or custom workflow requests: `kadrokit.hq@gmail.com` · [kadrokit.pages.dev](https://kadrokit.pages.dev)
