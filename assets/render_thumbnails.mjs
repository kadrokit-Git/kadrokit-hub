#!/usr/bin/env node
/**
 * KadroKit Wave 1 Gumroad Square Thumbnail Generator (600x600 PNG)
 * Deterministic HTML-to-PNG renderer using local Microsoft Edge headless.
 *
 * Usage: node assets/render_thumbnails.mjs
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, 'rendered');
const EDGE_PATH = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const LOGO_SVG = `
<svg width="34" height="34" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="kkGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#22D3EE"/>
      <stop offset="100%" stop-color="#34D399"/>
    </linearGradient>
  </defs>
  <rect x="1" y="1" width="34" height="34" rx="9" fill="#0F172A" stroke="url(#kkGrad)" stroke-width="2"/>
  <rect x="9" y="9" width="5" height="18" rx="1.5" fill="#F8FAFC"/>
  <path d="M17 18L25.5 9.5C26.2 8.8 27.3 9.3 27.3 10.3V12.2C27.3 12.6 27.1 13 26.8 13.3L21.5 18L26.8 22.7C27.1 23 27.3 23.4 27.3 23.8V25.7C27.3 26.7 26.2 27.2 25.5 26.5L17 18Z" fill="url(#kkGrad)"/>
</svg>`;

const ACCENTS = {
  cyan: { hex: '#22D3EE', soft: 'rgba(34, 211, 238, 0.14)', border: 'rgba(34, 211, 238, 0.42)' },
  emerald: { hex: '#34D399', soft: 'rgba(52, 211, 153, 0.14)', border: 'rgba(52, 211, 153, 0.42)' },
  amber: { hex: '#FBBF24', soft: 'rgba(251, 191, 36, 0.14)', border: 'rgba(251, 191, 36, 0.42)' },
};

const THUMBNAILS = [
  // --- 7 Paid Pro Packs ---
  {
    filename: 'thumb-freelance-agency-os-600x600.png',
    accent: 'cyan',
    price: '$24',
    category: 'NOTION OS + EXCEL',
    title: 'Freelance & Agency Client Portal OS',
    subtitle: 'Client portals, retainers, SOPs + 4-tab Quarterly Tax & Finance Workbook.',
    metricLabel: 'ACTIVE RETAINER OS',
    metricValue: '3 DBs + XLSX',
    chips: ['Client Portals', 'Tax Split .xlsx', 'Widgets Included'],
  },
  {
    filename: 'thumb-indie-saas-launch-os-600x600.png',
    accent: 'cyan',
    price: '$29',
    category: 'NOTION OS + EXCEL',
    title: 'Indie SaaS Launch & MRR OS',
    subtitle: 'Launch checklist, roadmap & GTM log + CFO Unit Economics & Runway Model.',
    metricLabel: 'RUNWAY + LAUNCH HQ',
    metricValue: '141 Formulas',
    chips: ['LTV:CAC Model', 'GTM Tracker', 'Countdown Widget'],
  },
  {
    filename: 'thumb-job-search-interview-crm-600x600.png',
    accent: 'cyan',
    price: '$15',
    category: 'NOTION CRM',
    title: 'Job Search & Technical Interview CRM',
    subtitle: 'Role pipeline, 48h follow-up engine, STAR story bank & total-comp matrix.',
    metricLabel: 'INTERVIEW ENGINE',
    metricValue: 'CRM + STAR',
    chips: ['Kanban Pipeline', 'Prep Question Bank', 'Offer Matrix'],
  },
  {
    filename: 'thumb-ecommerce-profit-command-600x600.png',
    accent: 'cyan',
    price: '$24',
    category: 'NOTION OS + EXCEL',
    title: 'E-Commerce COGS & Profit Command',
    subtitle: 'SKU landed cost catalog, supplier POs & automated Break-Even ROAS workbook.',
    metricLabel: 'SKU MARGIN GUARD',
    metricValue: 'BE-ROAS .xlsx',
    chips: ['Landed COGS', 'Supplier POs', 'Ad ROAS Guard'],
  },
  {
    filename: 'thumb-n8n-sales-ops-pack-600x600.png',
    accent: 'emerald',
    price: '$39',
    category: '8 N8N WORKFLOWS',
    title: 'n8n AI Sales Ops Pack',
    subtitle: 'AI lead enrichment, ICP scoring, call recaps, stale deal rescue & CRM sync.',
    metricLabel: 'PRODUCTION JSONS',
    metricValue: '8 Workflows',
    chips: ['Sticky-Note Docs', 'Sample Payloads', 'Zero Secrets'],
  },
  {
    filename: 'thumb-n8n-finance-ops-pack-600x600.png',
    accent: 'emerald',
    price: '$29',
    category: '6 N8N WORKFLOWS',
    title: 'n8n Finance & Bookkeeping Pack',
    subtitle: 'Stripe invoice ledger, receipt OCR, failed-payment dunning & tax reserve.',
    metricLabel: 'AUTOMATED LEDGER',
    metricValue: '6 Workflows',
    chips: ['Stripe + Sheets', 'Dunning Escalation', 'Audit Ready'],
  },
  {
    filename: 'thumb-n8n-growth-ops-pack-600x600.png',
    accent: 'emerald',
    price: '$39',
    category: '6 N8N WORKFLOWS',
    title: 'n8n Growth & Intel Ops Pack',
    subtitle: 'Competitor diff monitor, SERP rank tracking, G2/Reddit alerts & UTM cleaner.',
    metricLabel: 'COMPETITIVE RADAR',
    metricValue: '6 Workflows',
    chips: ['Diff Alerts', 'Content Repurpose', 'Weekly KPI'],
  },

  // --- 4 Free Lite Lead Magnets ---
  {
    filename: 'thumb-freelance-portal-lite-600x600.png',
    accent: 'emerald',
    price: 'FREE $0+',
    category: 'NOTION LITE',
    title: 'Freelance Client Tracker Lite',
    subtitle: 'Clean starter Notion database for tracking clients, deliverables & invoices.',
    metricLabel: 'INSTANT DUPLICATE',
    metricValue: '1-Click Notion',
    chips: ['Client Tracker', 'Sample CSV', 'World Clock'],
  },
  {
    filename: 'thumb-saas-launch-lite-600x600.png',
    accent: 'emerald',
    price: 'FREE $0+',
    category: 'NOTION LITE',
    title: 'Indie SaaS Launch Checklist Lite',
    subtitle: 'Pre-launch, DNS, Stripe webhook, SEO & launch-day readiness checklist.',
    metricLabel: 'SHIP CHECKLIST',
    metricValue: 'Ready in 60s',
    chips: ['Infra + Billing', 'Sample CSV', 'Countdown'],
  },
  {
    filename: 'thumb-job-crm-lite-600x600.png',
    accent: 'emerald',
    price: 'FREE $0+',
    category: 'NOTION LITE',
    title: 'Job Application Tracker Lite',
    subtitle: 'Structured Notion board to track roles, interviews & next recruiter steps.',
    metricLabel: 'CAREER PIPELINE',
    metricValue: 'Board + Table',
    chips: ['Stage Kanban', 'Sample CSV', 'Focus Timer'],
  },
  {
    filename: 'thumb-ecommerce-cogs-lite-600x600.png',
    accent: 'emerald',
    price: 'FREE $0+',
    category: 'NOTION LITE',
    title: 'E-Commerce SKU Margin Lite',
    subtitle: 'Plug-and-play Notion table to audit unit COGS, freight & processing fees.',
    metricLabel: 'MARGIN CHECK',
    metricValue: 'SKU Catalog',
    chips: ['Gross Margin %', 'Sample CSV', 'ROAS Web Tool'],
  },

  // --- 2 Storefront Bundles ---
  {
    filename: 'thumb-notion-operator-bundle-600x600.png',
    accent: 'amber',
    price: '$69 · SAVE 25%',
    category: '4 OS + 3 EXCEL',
    title: 'KadroKit Notion Operator Bundle',
    subtitle: 'All 4 Notion Operating Systems plus all 3 formula-verified Excel models.',
    metricLabel: 'COMPLETE NOTION SUITE',
    metricValue: 'Save $23',
    chips: ['4 Notion OS', '3 Excel Models', '255 Formulas'],
  },
  {
    filename: 'thumb-n8n-automation-suite-600x600.png',
    accent: 'amber',
    price: '$79 · SAVE 26%',
    category: '20 WORKFLOWS',
    title: 'KadroKit n8n Automation Suite',
    subtitle: 'All 3 Pro Packs combined: Sales Ops, Finance Ops & Growth Intel workflows.',
    metricLabel: 'ALL 3 N8N PACKS',
    metricValue: 'Save $28',
    chips: ['20 Pro JSONs', 'Sample Payloads', 'Setup Guides'],
  },
];

function renderThumbnailHtml(spec) {
  const accent = ACCENTS[spec.accent] || ACCENTS.cyan;
  const chipsHtml = spec.chips
    .map((c) => `<span class="chip mono"><span class="check" style="color:${accent.hex}">✓</span>${c}</span>`)
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 600px;
    height: 600px;
    overflow: hidden;
    background: #020617;
    color: #F8FAFC;
    font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .mono {
    font-family: 'JetBrains Mono', 'Cascadia Code', 'Consolas', ui-monospace, monospace;
  }
  .canvas {
    position: relative;
    width: 600px;
    height: 600px;
    padding: 36px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    background:
      radial-gradient(circle at 86% 14%, ${accent.soft}, transparent 52%),
      radial-gradient(circle at 12% 90%, rgba(52, 211, 153, 0.12), transparent 46%),
      linear-gradient(155deg, #020617 0%, #071226 55%, #020617 100%);
  }
  .grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(148, 163, 184, 0.055) 1px, transparent 1px),
      linear-gradient(90deg, rgba(148, 163, 184, 0.055) 1px, transparent 1px);
    background-size: 36px 36px;
    mask-image: radial-gradient(ellipse at center, black 48%, transparent 94%);
  }
  .frame-border {
    position: absolute;
    inset: 14px;
    border: 1px solid rgba(148, 163, 184, 0.14);
    border-radius: 18px;
    pointer-events: none;
  }
  .top-row {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .brand-name {
    font-size: 20px;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: #F8FAFC;
  }
  .price-pill {
    padding: 8px 15px;
    border-radius: 999px;
    font-size: 15px;
    font-weight: 800;
    letter-spacing: 0.03em;
    background: ${accent.soft};
    border: 1.5px solid ${accent.border};
    color: ${accent.hex};
    white-space: nowrap;
  }
  .center {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 14px;
    margin-top: 6px;
  }
  .cat-tag {
    display: inline-flex;
    align-items: center;
    align-self: flex-start;
    gap: 8px;
    padding: 5px 12px;
    border-radius: 6px;
    background: rgba(15, 23, 42, 0.9);
    border: 1px solid rgba(148, 163, 184, 0.24);
    color: ${accent.hex};
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${accent.hex};
    box-shadow: 0 0 8px ${accent.hex};
  }
  h1 {
    font-size: 40px;
    line-height: 1.09;
    font-weight: 800;
    letter-spacing: -0.03em;
    color: #F8FAFC;
  }
  .subtitle {
    font-size: 17px;
    line-height: 1.42;
    color: #94A3B8;
  }
  .stat-card {
    margin-top: 2px;
    padding: 14px 18px;
    border-radius: 12px;
    background: rgba(15, 23, 42, 0.88);
    border: 1px solid rgba(148, 163, 184, 0.2);
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .stat-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: #94A3B8;
    text-transform: uppercase;
  }
  .stat-val {
    font-size: 19px;
    font-weight: 800;
    color: ${accent.hex};
  }
  .bottom {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 11px;
    border-radius: 8px;
    background: rgba(30, 41, 59, 0.85);
    border: 1px solid rgba(148, 163, 184, 0.18);
    font-size: 12px;
    font-weight: 600;
    color: #E2E8F0;
  }
  .footer {
    padding-top: 12px;
    border-top: 1px solid rgba(148, 163, 184, 0.16);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    color: #94A3B8;
  }
  .footer-right {
    color: ${accent.hex};
    font-weight: 700;
    letter-spacing: 0.05em;
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="grid"></div>
    <div class="frame-border"></div>

    <div class="top-row">
      <div class="brand">
        ${LOGO_SVG}
        <span class="brand-name">KadroKit</span>
      </div>
      <div class="price-pill mono">${spec.price}</div>
    </div>

    <div class="center">
      <div class="cat-tag mono"><span class="dot"></span>${spec.category}</div>
      <h1>${spec.title}</h1>
      <p class="subtitle">${spec.subtitle}</p>
      <div class="stat-card">
        <span class="stat-label mono">${spec.metricLabel}</span>
        <span class="stat-val mono">${spec.metricValue}</span>
      </div>
    </div>

    <div class="bottom">
      <div class="chips">${chipsHtml}</div>
      <div class="footer mono">
        <span>kadrokit.pages.dev</span>
        <span class="footer-right">INSTANT DOWNLOAD</span>
      </div>
    </div>
  </div>
</body>
</html>`;
}

function readPngDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  if (buf.length < 24 || buf.toString('ascii', 1, 4) !== 'PNG') {
    throw new Error(`Invalid PNG header in ${filePath}`);
  }
  return {
    width: buf.readUInt32BE(16),
    height: buf.readUInt32BE(20),
    bytes: buf.length,
  };
}

function main() {
  if (!fs.existsSync(EDGE_PATH)) {
    console.error(`Microsoft Edge not found at: ${EDGE_PATH}`);
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'kadrokit-thumb-'));
  const uddDir = path.join(tmpRoot, 'edge-udd');
  fs.mkdirSync(uddDir, { recursive: true });

  let failures = 0;
  try {
    for (const spec of THUMBNAILS) {
      const htmlPath = path.join(tmpRoot, `${spec.filename}.html`);
      const outPath = path.join(OUT_DIR, spec.filename);
      fs.writeFileSync(htmlPath, renderThumbnailHtml(spec), 'utf8');

      execFileSync(
        EDGE_PATH,
        [
          '--headless',
          '--disable-gpu',
          '--no-sandbox',
          '--force-device-scale-factor=1',
          '--hide-scrollbars',
          `--user-data-dir=${uddDir}`,
          '--window-size=600,600',
          `--screenshot=${outPath}`,
          pathToFileURL(htmlPath).href,
        ],
        { stdio: 'pipe' }
      );

      const dims = readPngDimensions(outPath);
      const ok = dims.width === 600 && dims.height === 600 && dims.bytes > 5000;
      if (!ok) {
        failures++;
        console.error(`[FAIL] ${spec.filename}: got ${dims.width}x${dims.height} (${dims.bytes} B)`);
      } else {
        console.log(`[OK]   ${spec.filename} -> ${dims.width}x${dims.height} (${dims.bytes} B)`);
      }
    }
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }

  console.log(`\nRendered ${THUMBNAILS.length - failures}/${THUMBNAILS.length} 600x600 thumbnails into ${OUT_DIR}`);
  if (failures > 0) process.exit(1);
}

main();
