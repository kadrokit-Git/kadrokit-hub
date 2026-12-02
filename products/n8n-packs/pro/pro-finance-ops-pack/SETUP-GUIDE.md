# KadroKit n8n Finance & Bookkeeping Ops Pack — Setup Guide

6 production-ready finance, invoice OCR, Stripe reconciliation, and tax-reserve n8n workflows (`n8n >= 1.30.0`, Cloud & Self-Hosted Docker).

## Included Workflows (6)

| # | File | Purpose | Primary Trigger |
| :-: | :--- | :--- | :--- |
| 1 | `01-stripe-invoice-paid-bookkeeping.json` | Log paid Stripe invoices cleanly into Sheets & Notion | Webhook |
| 2 | `02-expense-receipt-ocr-categorizer.json` | Parse incoming receipt attachments/emails & categorize expenses | Email / Webhook |
| 3 | `03-failed-payment-dunning-escalation.json` | Alert team & trigger staged failed-payment recovery notices | Webhook |
| 4 | `04-monthly-contractor-payout-reconciler.json` | Aggregate monthly contractor payouts & generate approval summary | Schedule |
| 5 | `05-saas-subscription-churn-audit.json` | Capture canceled subscriptions & compute lost MRR impact | Webhook |
| 6 | `06-quarterly-estimated-tax-reserve.json` | Calculate net profit & quarterly estimated tax set-aside alerts | Schedule |

## Required Credentials Checklist
- [ ] `googleSheetsOAuth2Api` — Create a workbook with `Ledger`, `Expenses`, and `ChurnLog` tabs (`YOUR_GOOGLE_SHEET_ID`)
- [ ] `openAiApi` — Receipt extraction and expense classification
- [ ] `notionApi` — Finance OS sync
- [ ] `slackApi` — `#finance-alerts` notifications and weekly P&L summaries
- [ ] `smtp` — Dunning and accounting digest emails

## Quickstart & Dry-Run Testing
1. Import `.json` files via n8n **Workflows -> Import from File**.
2. Paste your Google Sheet ID (`YOUR_GOOGLE_SHEET_ID`) and Notion DB IDs per each workflow's on-canvas Sticky Note.
3. Replay dry-run events from `sample-payloads/` before switching workflows to **Active**:
   - `sample-payloads/stripe-invoice-paid.json`
   - `sample-payloads/expense-receipt.json`
   - `sample-payloads/stripe-failed-payment.json`
   - `sample-payloads/stripe-churn.json`
4. Validate custom Stripe/webhook field paths or cron schedules:
   - [KadroKit n8n Webhook Inspector](https://kadrokit.pages.dev/tools/n8n-webhook-inspector)
   - [KadroKit n8n Cron Builder](https://kadrokit.pages.dev/tools/n8n-cron-builder)

## License & Support
Single-seat / company internal commercial license included. Questions or custom workflow requests: `kadrokit.hq@gmail.com` · [kadrokit.pages.dev](https://kadrokit.pages.dev)
