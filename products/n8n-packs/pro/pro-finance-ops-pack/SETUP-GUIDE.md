# KadroKit n8n Finance & Bookkeeping Ops Pack — Setup Guide

6 automated bookkeeping, expense OCR, dunning escalation, contractor payout, churn logging, and quarterly tax reserve workflows.

## Quickstart
1. Import all 6 `.json` workflows into n8n.
2. Create a Google Sheet with tabs named `Ledger`, `Expenses`, and `ChurnLog` and paste its ID into `YOUR_GOOGLE_SHEET_ID`.
3. Connect `openAiApi`, `googleSheetsOAuth2Api`, `notionApi`, `slackApi`, and `smtp` credentials.
4. Replay the payloads in `sample-payloads/` to verify formatting before toggling Active.
