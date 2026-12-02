# KadroKit n8n AI Sales Ops Pack — Setup Guide

8 production workflows covering lead enrichment, Calendly pre-call briefs, signed-deal onboarding, stale deal rescue, call transcript recaps, intent routing, PQL alerts, and weekly pipeline forecasting.

## Quickstart
1. Import all 8 `.json` files via **Workflows -> Import from File**.
2. Attach your `openAiApi`, `notionApi`, `slackApi`, `googleSheetsOAuth2Api`, and `smtp` credentials.
3. Replace `YOUR_NOTION_DATABASE_ID`, `YOUR_NOTION_DEALS_DB_ID`, and `YOUR_GOOGLE_SHEET_ID` with your IDs.
4. Test webhooks using the JSON files in `sample-payloads/` or [KadroKit Webhook Inspector](https://kadrokit.pages.dev/tools/n8n-webhook-inspector).
5. Need hosted execution? Run on [n8n Cloud](https://n8n.io/cloud/?ref=kadrokit).
