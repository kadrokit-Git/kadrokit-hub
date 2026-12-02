#!/usr/bin/env node
/**
 * KadroKit Wave 1 Cover & Asset Studio
 * Deterministic HTML-to-PNG renderer using local Microsoft Edge headless.
 * Zero external browser binaries or network dependencies required.
 *
 * Usage: node assets/render_covers.mjs
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, 'rendered');
const EDGE_PATH = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

const BRAND = {
  bgPrimary: '#020617',
  bgSurface: '#0F172A',
  bgElevated: '#1E293B',
  cyan: '#22D3EE',
  emerald: '#34D399',
  amber: '#FBBF24',
  violet: '#A78BFA',
  textPrimary: '#F8FAFC',
  textMuted: '#94A3B8',
  borderSubtle: 'rgba(148, 163, 184, 0.18)',
};

const LOGO_SVG = `
<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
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

const BASE_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: ${BRAND.bgPrimary};
    color: ${BRAND.textPrimary};
    font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .mono {
    font-family: 'JetBrains Mono', 'Cascadia Code', 'Consolas', ui-monospace, monospace;
  }
  .canvas {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background:
      radial-gradient(circle at 82% 18%, rgba(34, 211, 238, 0.16), transparent 44%),
      radial-gradient(circle at 14% 88%, rgba(52, 211, 153, 0.13), transparent 42%),
      linear-gradient(145deg, #020617 0%, #061024 55%, #020617 100%);
  }
  .grid-overlay {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(148, 163, 184, 0.055) 1px, transparent 1px),
      linear-gradient(90deg, rgba(148, 163, 184, 0.055) 1px, transparent 1px);
    background-size: 40px 40px;
    mask-image: radial-gradient(ellipse at center, black 45%, transparent 92%);
  }
  .brand-row {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .brand-name {
    font-weight: 800;
    letter-spacing: -0.02em;
    color: ${BRAND.textPrimary};
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 7px 14px;
    border-radius: 999px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    border: 1px solid rgba(34, 211, 238, 0.35);
    background: rgba(15, 23, 42, 0.85);
    color: ${BRAND.cyan};
  }
  .pill.emerald {
    border-color: rgba(52, 211, 153, 0.4);
    color: ${BRAND.emerald};
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: currentColor;
    box-shadow: 0 0 10px currentColor;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 7px 13px;
    border-radius: 8px;
    background: rgba(30, 41, 59, 0.85);
    border: 1px solid ${BRAND.borderSubtle};
    color: #E2E8F0;
    font-weight: 600;
  }
  .card-frame {
    background: rgba(15, 23, 42, 0.92);
    border: 1px solid rgba(148, 163, 184, 0.22);
    border-radius: 16px;
    box-shadow:
      0 24px 60px rgba(0, 0, 0, 0.65),
      0 0 0 1px rgba(34, 211, 238, 0.08) inset;
    overflow: hidden;
  }
`;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderNotionMockup(spec, scale = 1) {
  const { kpis, rows, workbookBadge, footerTag } = spec.preview;
  const s = (px) => `${Math.round(px * scale)}px`;
  return `
    <div class="card-frame" style="width:100%; padding:${s(20)}; display:flex; flex-direction:column; gap:${s(14)};">
      <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:${s(10)}; border-bottom:1px solid ${BRAND.borderSubtle};">
        <div style="display:flex; align-items:center; gap:${s(8)};">
          <span style="width:${s(10)};height:${s(10)};border-radius:50%;background:#FB7185;"></span>
          <span style="width:${s(10)};height:${s(10)};border-radius:50%;background:#FBBF24;"></span>
          <span style="width:${s(10)};height:${s(10)};border-radius:50%;background:#34D399;"></span>
          <span class="mono" style="margin-left:${s(8)}; font-size:${s(12)}; color:${BRAND.textMuted};">${escapeHtml(spec.preview.windowTitle)}</span>
        </div>
        ${workbookBadge ? `<span class="mono" style="font-size:${s(11)}; font-weight:700; padding:${s(4)} ${s(10)}; border-radius:6px; background:rgba(52,211,153,0.14); color:${BRAND.emerald}; border:1px solid rgba(52,211,153,0.35);">${escapeHtml(workbookBadge)}</span>` : ''}
      </div>

      <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:${s(10)};">
        ${kpis.map((k) => `
          <div style="background:${BRAND.bgElevated}; border:1px solid ${BRAND.borderSubtle}; border-radius:${s(10)}; padding:${s(12)};">
            <div style="font-size:${s(11)}; color:${BRAND.textMuted}; text-transform:uppercase; letter-spacing:0.05em;">${escapeHtml(k.label)}</div>
            <div class="mono" style="font-size:${s(20)}; font-weight:700; color:${k.color || BRAND.textPrimary}; margin-top:${s(4)};">${escapeHtml(k.value)}</div>
            <div style="font-size:${s(11)}; color:${BRAND.emerald}; margin-top:${s(2)};">${escapeHtml(k.delta)}</div>
          </div>
        `).join('')}
      </div>

      <div style="background:rgba(2,6,23,0.65); border:1px solid ${BRAND.borderSubtle}; border-radius:${s(10)}; overflow:hidden;">
        <div style="display:grid; grid-template-columns: 1.5fr 1fr 0.9fr; padding:${s(9)} ${s(12)}; background:rgba(30,41,59,0.55); font-size:${s(11)}; color:${BRAND.textMuted}; font-weight:700; text-transform:uppercase; letter-spacing:0.04em;">
          <span>${escapeHtml(spec.preview.columns[0])}</span>
          <span>${escapeHtml(spec.preview.columns[1])}</span>
          <span style="text-align:right;">${escapeHtml(spec.preview.columns[2])}</span>
        </div>
        ${rows.map((r, idx) => `
          <div style="display:grid; grid-template-columns: 1.5fr 1fr 0.9fr; align-items:center; padding:${s(10)} ${s(12)}; border-top:${idx === 0 ? 'none' : `1px solid rgba(148,163,184,0.1)`}; font-size:${s(13)};">
            <span style="font-weight:600; color:${BRAND.textPrimary}; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(r.name)}</span>
            <span><span style="display:inline-block; padding:${s(3)} ${s(9)}; border-radius:999px; font-size:${s(11)}; font-weight:700; background:${r.bg}; color:${r.fg};">${escapeHtml(r.status)}</span></span>
            <span class="mono" style="text-align:right; font-weight:700; color:${BRAND.cyan}; font-size:${s(13)};">${escapeHtml(r.metric)}</span>
          </div>
        `).join('')}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; padding:${s(8)} ${s(12)}; border-radius:${s(8)}; background:rgba(34,211,238,0.08); border:1px solid rgba(34,211,238,0.22);">
        <span class="mono" style="font-size:${s(11.5)}; color:${BRAND.cyan};">${escapeHtml(footerTag)}</span>
        <span class="mono" style="font-size:${s(11)}; color:${BRAND.textMuted};">Ready to Duplicate</span>
      </div>
    </div>
  `;
}

function renderN8nMockup(spec, scale = 1) {
  const s = (px) => `${Math.round(px * scale)}px`;
  const { nodes, payloadSnippet, stats } = spec.preview;
  return `
    <div class="card-frame" style="width:100%; padding:${s(20)}; display:flex; flex-direction:column; gap:${s(14)};">
      <div style="display:flex; justify-content:space-between; align-items:center; padding-bottom:${s(10)}; border-bottom:1px solid ${BRAND.borderSubtle};">
        <div style="display:flex; align-items:center; gap:${s(8)};">
          <span style="width:${s(10)};height:${s(10)};border-radius:50%;background:${BRAND.emerald}; box-shadow:0 0 8px ${BRAND.emerald};"></span>
          <span class="mono" style="font-size:${s(12)}; font-weight:700; color:${BRAND.textPrimary};">${escapeHtml(spec.preview.canvasTitle)}</span>
        </div>
        <span class="mono" style="font-size:${s(11)}; padding:${s(4)} ${s(10)}; border-radius:6px; background:rgba(34,211,238,0.12); color:${BRAND.cyan}; border:1px solid rgba(34,211,238,0.3);">JSON • Import Ready</span>
      </div>

      <div style="position:relative; background:rgba(2,6,23,0.75); border:1px solid ${BRAND.borderSubtle}; border-radius:${s(12)}; padding:${s(18)} ${s(14)};">
        <svg viewBox="0 0 500 180" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
          <path d="M 118 52 C 155 52, 155 52, 192 52" stroke="#22D3EE" stroke-width="2.5" fill="none" stroke-dasharray="5 3"/>
          <path d="M 308 52 C 345 52, 345 52, 382 52" stroke="#34D399" stroke-width="2.5" fill="none"/>
          <path d="M 250 86 C 250 112, 250 112, 250 124" stroke="#A78BFA" stroke-width="2" fill="none"/>
          <path d="M 308 142 C 345 142, 345 142, 382 142" stroke="#22D3EE" stroke-width="2" fill="none"/>
        </svg>

        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:${s(14)}; position:relative; z-index:2;">
          ${nodes.slice(0, 3).map((n) => `
            <div style="background:${BRAND.bgElevated}; border:1px solid ${n.border}; border-radius:${s(10)}; padding:${s(11)}; box-shadow:0 8px 20px rgba(0,0,0,0.4);">
              <div class="mono" style="font-size:${s(10)}; font-weight:700; color:${n.color}; text-transform:uppercase;">${escapeHtml(n.kind)}</div>
              <div style="font-size:${s(13)}; font-weight:700; color:${BRAND.textPrimary}; margin-top:${s(3)};">${escapeHtml(n.label)}</div>
              <div class="mono" style="font-size:${s(10.5)}; color:${BRAND.textMuted}; margin-top:${s(3)};">${escapeHtml(n.sub)}</div>
            </div>
          `).join('')}
        </div>

        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:${s(14)}; margin-top:${s(20)}; position:relative; z-index:2;">
          <div style="background:rgba(251,191,36,0.1); border:1px dashed rgba(251,191,36,0.45); border-radius:${s(10)}; padding:${s(10)};">
            <div class="mono" style="font-size:${s(10)}; font-weight:700; color:${BRAND.amber};">STICKY NOTE</div>
            <div style="font-size:${s(11.5)}; color:#FDE68A; margin-top:${s(3)};">Setup steps & env vars documented</div>
          </div>
          ${nodes.slice(3, 5).map((n) => `
            <div style="background:${BRAND.bgElevated}; border:1px solid ${n.border}; border-radius:${s(10)}; padding:${s(11)}; box-shadow:0 8px 20px rgba(0,0,0,0.4);">
              <div class="mono" style="font-size:${s(10)}; font-weight:700; color:${n.color}; text-transform:uppercase;">${escapeHtml(n.kind)}</div>
              <div style="font-size:${s(13)}; font-weight:700; color:${BRAND.textPrimary}; margin-top:${s(3)};">${escapeHtml(n.label)}</div>
              <div class="mono" style="font-size:${s(10.5)}; color:${BRAND.textMuted}; margin-top:${s(3)};">${escapeHtml(n.sub)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="display:flex; gap:${s(10)}; align-items:stretch;">
        <div class="mono" style="flex:1.4; background:rgba(2,6,23,0.85); border:1px solid ${BRAND.borderSubtle}; border-radius:${s(10)}; padding:${s(10)} ${s(12)}; font-size:${s(11)}; color:#CBD5E1; line-height:1.45;">
          ${payloadSnippet}
        </div>
        <div style="flex:0.8; background:rgba(52,211,153,0.08); border:1px solid rgba(52,211,153,0.28); border-radius:${s(10)}; padding:${s(10)} ${s(12)}; display:flex; flex-direction:column; justify-content:center;">
          <div class="mono" style="font-size:${s(20)}; font-weight:800; color:${BRAND.emerald};">${escapeHtml(stats.big)}</div>
          <div style="font-size:${s(11)}; color:${BRAND.textMuted}; margin-top:${s(2)};">${escapeHtml(stats.label)}</div>
        </div>
      </div>
    </div>
  `;
}

function renderSplitCoverHtml(spec) {
  const scale = spec.width / 1280; // 1.0 for 1280x720, 1.25 for 1600x900
  const s = (px) => `${Math.round(px * scale)}px`;
  const isEmerald = spec.accent === 'emerald';
  const mockup = spec.kind === 'n8n-pro'
    ? renderN8nMockup(spec, scale)
    : renderNotionMockup(spec, scale);

  return `<!doctype html>
<html>
<head><meta charset="utf-8"><style>${BASE_CSS}</style></head>
<body>
  <div class="canvas" style="padding:${s(48)} ${s(54)}; display:flex; flex-direction:column; justify-content:space-between;">
    <div class="grid-overlay"></div>

    <div style="position:relative; z-index:2; display:flex; justify-content:space-between; align-items:center;">
      <div class="brand-row">
        <div style="transform:scale(${scale}); transform-origin:left center;">${LOGO_SVG}</div>
        <span class="brand-name" style="font-size:${s(24)}; margin-left:${s(4)};">KadroKit</span>
        <span class="mono" style="font-size:${s(13)}; color:${BRAND.textMuted}; padding-left:${s(8)}; border-left:1px solid ${BRAND.borderSubtle};">kadrokit.pages.dev</span>
      </div>
      <div class="pill ${isEmerald ? 'emerald' : ''}" style="font-size:${s(12)}; padding:${s(7)} ${s(16)};">
        <span class="dot"></span>
        <span>${escapeHtml(spec.badge)}</span>
      </div>
    </div>

    <div style="position:relative; z-index:2; display:grid; grid-template-columns: 1.04fr 0.96fr; gap:${s(40)}; align-items:center;">
      <div style="display:flex; flex-direction:column; gap:${s(18)};">
        <div style="display:flex; align-items:center; gap:${s(12)};">
          <span class="mono" style="font-size:${s(20)}; font-weight:800; color:${isEmerald ? BRAND.emerald : BRAND.cyan}; background:${isEmerald ? 'rgba(52,211,153,0.12)' : 'rgba(34,211,238,0.12)'}; border:1px solid ${isEmerald ? 'rgba(52,211,153,0.35)' : 'rgba(34,211,238,0.35)'}; padding:${s(5)} ${s(14)}; border-radius:${s(8)};">${escapeHtml(spec.price)}</span>
          <span style="font-size:${s(14)}; font-weight:600; color:${BRAND.textMuted};">${escapeHtml(spec.kicker)}</span>
        </div>

        <h1 style="font-size:${s(44)}; line-height:1.1; font-weight:800; letter-spacing:-0.03em; color:${BRAND.textPrimary};">
          ${escapeHtml(spec.title)}
        </h1>

        <p style="font-size:${s(18)}; line-height:1.48; color:#CBD5E1; max-width:${s(560)};">
          ${escapeHtml(spec.subtitle)}
        </p>

        <div style="display:flex; flex-wrap:wrap; gap:${s(10)}; margin-top:${s(4)};">
          ${spec.chips.map((c) => `
            <span class="chip" style="font-size:${s(13)}; padding:${s(8)} ${s(14)};">
              <span style="color:${isEmerald ? BRAND.emerald : BRAND.cyan};">✓</span>
              <span>${escapeHtml(c)}</span>
            </span>
          `).join('')}
        </div>
      </div>

      <div>${mockup}</div>
    </div>

    <div style="position:relative; z-index:2; display:flex; justify-content:space-between; align-items:center; padding-top:${s(14)}; border-top:1px solid ${BRAND.borderSubtle};">
      <span class="mono" style="font-size:${s(13)}; color:${BRAND.textMuted};">${escapeHtml(spec.footerLeft)}</span>
      <span class="mono" style="font-size:${s(13)}; color:${BRAND.cyan}; font-weight:700;">${escapeHtml(spec.footerRight)}</span>
    </div>
  </div>
</body>
</html>`;
}

function renderBannerHtml() {
  return `<!doctype html>
<html>
<head><meta charset="utf-8"><style>${BASE_CSS}</style></head>
<body>
  <div class="canvas" style="padding:38px 60px; display:flex; align-items:center; justify-content:space-between; gap:40px;">
    <div class="grid-overlay"></div>

    <div style="position:relative; z-index:2; flex:1.15; display:flex; flex-direction:column; gap:16px;">
      <div style="display:flex; align-items:center; gap:14px;">
        <div style="transform:scale(1.25); transform-origin:left center;">${LOGO_SVG}</div>
        <span style="font-size:40px; font-weight:900; letter-spacing:-0.03em; margin-left:8px;">KadroKit</span>
        <span class="pill" style="font-size:12px; margin-left:8px;"><span class="dot"></span>OPERATOR SUITE</span>
      </div>
      <h1 style="font-size:38px; font-weight:800; line-height:1.15; letter-spacing:-0.025em; color:${BRAND.textPrimary};">
        Plug-and-Play Ops Tools, Notion Systems &amp; n8n Workflows
      </h1>
      <div style="display:flex; align-items:center; gap:16px; margin-top:4px;">
        <span class="chip mono" style="font-size:13px;">kadrokit.pages.dev</span>
        <span class="chip mono" style="font-size:13px;">kadrokit.gumroad.com</span>
        <span class="chip mono" style="font-size:13px; color:${BRAND.emerald};">8 Free Tools • 7 Pro Packs</span>
      </div>
    </div>

    <div style="position:relative; z-index:2; flex:0.85; display:grid; grid-template-columns:repeat(3,1fr); gap:14px;">
      ${[
        { tag: 'WEB HUB', title: '8 Micro-Tools + 4 Widgets', stat: 'Zero-Auth', color: BRAND.cyan },
        { tag: 'NOTION OS', title: '4 Workspaces + Excel Models', stat: 'Lite & Pro', color: BRAND.emerald },
        { tag: 'N8N PACKS', title: '20 Pro + 5 Free Workflows', stat: 'JSON Ready', color: BRAND.amber },
      ].map((card) => `
        <div class="card-frame" style="padding:18px; display:flex; flex-direction:column; justify-content:space-between; min-height:178px;">
          <span class="mono" style="font-size:11px; font-weight:700; color:${card.color}; letter-spacing:0.06em;">${card.tag}</span>
          <div style="font-size:18px; font-weight:700; line-height:1.25; color:${BRAND.textPrimary};">${card.title}</div>
          <div class="mono" style="font-size:13px; font-weight:700; color:${card.color}; padding-top:10px; border-top:1px solid ${BRAND.borderSubtle};">${card.stat}</div>
        </div>
      `).join('')}
    </div>
  </div>
</body>
</html>`;
}

function renderOgHtml() {
  return `<!doctype html>
<html>
<head><meta charset="utf-8"><style>${BASE_CSS}</style></head>
<body>
  <div class="canvas" style="padding:48px 56px; display:flex; flex-direction:column; justify-content:space-between;">
    <div class="grid-overlay"></div>

    <div style="position:relative; z-index:2; display:flex; justify-content:space-between; align-items:center;">
      <div class="brand-row">
        ${LOGO_SVG}
        <span class="brand-name" style="font-size:26px;">KadroKit</span>
      </div>
      <span class="pill"><span class="dot"></span>ZERO-FLUFF OPERATOR TOOLKIT</span>
    </div>

    <div style="position:relative; z-index:2; display:grid; grid-template-columns:1.15fr 0.85fr; gap:36px; align-items:center;">
      <div style="display:flex; flex-direction:column; gap:18px;">
        <h1 style="font-size:48px; line-height:1.1; font-weight:900; letter-spacing:-0.03em;">
          Ship Ops Faster with <span style="color:${BRAND.cyan};">Free Tools</span>, Notion OS &amp; <span style="color:${BRAND.emerald};">n8n Packs</span>
        </h1>
        <p style="font-size:19px; line-height:1.45; color:#CBD5E1;">
          Instant browser micro-utilities, embeddable Notion widgets, formula-driven Excel models, and production n8n JSON workflows.
        </p>
        <div style="display:flex; gap:12px; margin-top:4px;">
          <span class="chip" style="font-size:14px;"><span style="color:${BRAND.cyan};">●</span> 8 Web Utilities</span>
          <span class="chip" style="font-size:14px;"><span style="color:${BRAND.emerald};">●</span> 4 Notion Systems</span>
          <span class="chip" style="font-size:14px;"><span style="color:${BRAND.amber};">●</span> 25 n8n Workflows</span>
        </div>
      </div>

      <div class="card-frame" style="padding:20px; display:flex; flex-direction:column; gap:12px;">
        <div class="mono" style="font-size:12px; color:${BRAND.textMuted}; display:flex; justify-content:space-between;">
          <span>// kadrokit-wave-1</span>
          <span style="color:${BRAND.emerald};">LIVE ON EDGE</span>
        </div>
        ${[
          { name: '/tools/n8n-cron-builder', tag: 'FREE TOOL' },
          { name: '/tools/freelance-rate-calculator', tag: 'FREE TOOL' },
          { name: '/widgets/pomodoro?theme=dark', tag: 'WIDGET' },
          { name: 'n8n-sales-ops-pack (8 JSON)', tag: 'PRO $39' },
          { name: 'freelance-agency-os + XLSX', tag: 'PRO $24' },
        ].map((item) => `
          <div style="display:flex; justify-content:space-between; align-items:center; background:${BRAND.bgElevated}; padding:10px 12px; border-radius:8px; border:1px solid ${BRAND.borderSubtle};">
            <span class="mono" style="font-size:12.5px; color:${BRAND.textPrimary};">${item.name}</span>
            <span class="mono" style="font-size:11px; font-weight:700; color:${item.tag.startsWith('PRO') ? BRAND.emerald : BRAND.cyan};">${item.tag}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div style="position:relative; z-index:2; display:flex; justify-content:space-between; align-items:center; padding-top:14px; border-top:1px solid ${BRAND.borderSubtle};">
      <span class="mono" style="font-size:14px; color:${BRAND.cyan}; font-weight:700;">https://kadrokit.pages.dev</span>
      <span class="mono" style="font-size:14px; color:${BRAND.textMuted};">https://kadrokit.gumroad.com</span>
    </div>
  </div>
</body>
</html>`;
}

const NOTION_PREVIEWS = {
  freelance: {
    windowTitle: 'KadroKit / Freelance & Agency OS',
    workbookBadge: '+ Tax & Finance XLSX',
    columns: ['Client / Retainer', 'Stage', 'Monthly'],
    kpis: [
      { label: 'Active MRR', value: '$14,800', delta: '+18% MoM', color: BRAND.cyan },
      { label: 'Tax Cushion', value: '$4,440', delta: '30% auto-split', color: BRAND.emerald },
      { label: 'Utilization', value: '84%', delta: '3 retainers', color: BRAND.textPrimary },
    ],
    rows: [
      { name: 'VantaLab Growth Retainer', status: 'Active', bg: 'rgba(52,211,153,0.18)', fg: '#34D399', metric: '$6,500/mo' },
      { name: 'Northstar RevOps Sprint', status: 'In Review', bg: 'rgba(34,211,238,0.18)', fg: '#22D3EE', metric: '$4,800' },
      { name: 'Helios Portal Redesign', status: 'Paid', bg: 'rgba(167,139,250,0.18)', fg: '#A78BFA', metric: '$3,500' },
    ],
    footerTag: 'Embeds: World Clock + Goal Progress Widgets',
  },
  saas: {
    windowTitle: 'KadroKit / Indie SaaS Launch & MRR OS',
    workbookBadge: '+ Runway Model XLSX',
    columns: ['Launch Milestone', 'Status', 'Impact'],
    kpis: [
      { label: 'Net MRR', value: '$8,420', delta: 'LTV/CAC 4.8x', color: BRAND.emerald },
      { label: 'Payback', value: '3.2 mo', delta: '2.1% churn', color: BRAND.cyan },
      { label: 'Runway', value: '19 mo', delta: 'Live model', color: BRAND.textPrimary },
    ],
    rows: [
      { name: 'Stripe Billing & Webhook Sync', status: 'Shipped', bg: 'rgba(52,211,153,0.18)', fg: '#34D399', metric: '100%' },
      { name: 'Product Hunt Launch Assets', status: 'Scheduled', bg: 'rgba(34,211,238,0.18)', fg: '#22D3EE', metric: 'T-4 Days' },
      { name: 'Activation Drip Experiment', status: 'Live', bg: 'rgba(251,191,36,0.18)', fg: '#FBBF24', metric: '+14% Conv' },
    ],
    footerTag: 'Embeds: Launch Countdown + Pomodoro Widgets',
  },
  job: {
    windowTitle: 'KadroKit / Job Search & Interview CRM',
    workbookBadge: 'Follow-Up Engine',
    columns: ['Company & Role', 'Round', 'Priority'],
    kpis: [
      { label: 'Active Loops', value: '14', delta: '5 onsite', color: BRAND.cyan },
      { label: 'Reply Rate', value: '42%', delta: '3-touch CRM', color: BRAND.emerald },
      { label: 'Offers', value: '2', delta: '$185k top', color: BRAND.amber },
    ],
    rows: [
      { name: 'Stripe — Staff Ops Engineer', status: 'Final Loop', bg: 'rgba(52,211,153,0.18)', fg: '#34D399', metric: 'Tier 1' },
      { name: 'Linear — Solutions Architect', status: 'Tech Screen', bg: 'rgba(34,211,238,0.18)', fg: '#22D3EE', metric: 'Thu 14:00' },
      { name: 'Vercel — Automation Lead', status: 'Follow-Up', bg: 'rgba(251,191,36,0.18)', fg: '#FBBF24', metric: 'Day +3' },
    ],
    footerTag: 'Embeds: Pomodoro Prep + Goal Progress Widgets',
  },
  ecom: {
    windowTitle: 'KadroKit / E-Commerce Profit Command',
    workbookBadge: '+ COGS & ROAS XLSX',
    columns: ['SKU / Channel', 'Margin Health', 'Net Profit'],
    kpis: [
      { label: 'Net Margin', value: '26.4%', delta: 'After landed COGS', color: BRAND.emerald },
      { label: 'Break-Even', value: '1.85x', delta: 'Actual ROAS 3.1x', color: BRAND.cyan },
      { label: 'Monthly Net', value: '$19,640', delta: '18 active SKUs', color: BRAND.textPrimary },
    ],
    rows: [
      { name: 'SKU-104 Carbon Desk Mat', status: 'Healthy', bg: 'rgba(52,211,153,0.18)', fg: '#34D399', metric: '34.2% Net' },
      { name: 'SKU-209 MagSafe Stand', status: 'Watch Ads', bg: 'rgba(251,191,36,0.18)', fg: '#FBBF24', metric: '19.8% Net' },
      { name: 'SKU-312 Travel Organizer', status: 'Scale', bg: 'rgba(34,211,238,0.18)', fg: '#22D3EE', metric: '3.6x ROAS' },
    ],
    footerTag: 'Includes: SKU Landed Cost + Ad ROAS Calculator',
  },
};

const COVERS = [
  { filename: 'kadrokit-banner-1600x400.png', width: 1600, height: 400, kind: 'banner' },
  { filename: 'kadrokit-og-1200x630.png', width: 1200, height: 630, kind: 'og' },

  // 7 Paid Gumroad Covers (1280x720)
  {
    filename: 'gumroad-freelance-agency-os-1280x720.png',
    width: 1280,
    height: 720,
    kind: 'notion-pro',
    accent: 'cyan',
    badge: 'PRO PACK • NOTION + EXCEL',
    price: '$24',
    kicker: 'Instant Download • Lifetime Updates',
    title: 'Freelance & Agency Client Portal OS',
    subtitle: 'Run client portals, retainers, SOPs, and tax-ready cashflow in one Notion OS paired with a live Excel Finance Workbook.',
    chips: ['Client Portal DBs', '4-Tab Finance XLSX', 'Sample CSVs + Guide'],
    footerLeft: 'kadrokit.gumroad.com/l/freelance-agency-os',
    footerRight: 'NOTION OS + .XLSX WORKBOOK',
    preview: NOTION_PREVIEWS.freelance,
  },
  {
    filename: 'gumroad-indie-saas-launch-os-1280x720.png',
    width: 1280,
    height: 720,
    kind: 'notion-pro',
    accent: 'cyan',
    badge: 'PRO PACK • NOTION + EXCEL',
    price: '$29',
    kicker: 'Built for Solo Founders & Indie Teams',
    title: 'Indie SaaS Launch & MRR Operating System',
    subtitle: 'Coordinate product launches, roadmap sprints, and experiments alongside a formula-driven CAC, LTV & Runway Excel model.',
    chips: ['Launch & Feedback DBs', 'MRR & Runway XLSX', 'Countdown Widget'],
    footerLeft: 'kadrokit.gumroad.com/l/indie-saas-launch-os',
    footerRight: 'NOTION OS + RUNWAY .XLSX',
    preview: NOTION_PREVIEWS.saas,
  },
  {
    filename: 'gumroad-job-search-interview-crm-1280x720.png',
    width: 1280,
    height: 720,
    kind: 'notion-pro',
    accent: 'cyan',
    badge: 'PRO PACK • NOTION SYSTEM',
    price: '$15',
    kicker: 'Systematic Pipeline for Engineers & Ops',
    title: 'Job Search & Technical Interview CRM',
    subtitle: 'Track every application, recruiter touchpoint, system-design prep loop, and offer comparison without losing follow-ups.',
    chips: ['Interview Loop CRM', 'Follow-Up Cadence', 'Offer Comp Matrix'],
    footerLeft: 'kadrokit.gumroad.com/l/job-search-interview-crm',
    footerRight: 'NOTION SYSTEM + PREP KIT',
    preview: NOTION_PREVIEWS.job,
  },
  {
    filename: 'gumroad-ecommerce-profit-command-1280x720.png',
    width: 1280,
    height: 720,
    kind: 'notion-pro',
    accent: 'cyan',
    badge: 'PRO PACK • NOTION + EXCEL',
    price: '$24',
    kicker: 'True Landed Margin & Break-Even ROAS',
    title: 'E-Commerce COGS & Profit Command Center',
    subtitle: 'Stop guessing on ad spend. Track supplier lead times, landed SKU COGS, payment fees, and contribution margin in real time.',
    chips: ['SKU & Supplier DBs', '3-Tab Profit XLSX', 'Break-Even ROAS'],
    footerLeft: 'kadrokit.gumroad.com/l/ecommerce-profit-command',
    footerRight: 'NOTION OS + PROFIT .XLSX',
    preview: NOTION_PREVIEWS.ecom,
  },
  {
    filename: 'gumroad-n8n-sales-ops-pack-1280x720.png',
    width: 1280,
    height: 720,
    kind: 'n8n-pro',
    accent: 'emerald',
    badge: 'N8N PRO PACK • 8 WORKFLOWS',
    price: '$39',
    kicker: 'Self-Hosted or n8n Cloud Ready',
    title: 'n8n AI Sales Ops Pack',
    subtitle: '8 production-ready JSON workflows for AI lead enrichment, Slack triage, CRM sync, proposal alerts, and pipeline digests.',
    chips: ['8 Annotated JSONs', 'Sample Payloads', 'Zero Hardcoded Keys'],
    footerLeft: 'kadrokit.gumroad.com/l/n8n-sales-ops-pack',
    footerRight: '8 N8N JSON WORKFLOWS',
    preview: {
      canvasTitle: 'sales-01-ai-lead-enrich-crm.json',
      nodes: [
        { kind: 'TRIGGER', label: 'Webhook Lead', sub: 'POST /inbound', color: BRAND.cyan, border: 'rgba(34,211,238,0.45)' },
        { kind: 'AI AGENT', label: 'Enrich & Score', sub: 'ICP + Intent JSON', color: BRAND.emerald, border: 'rgba(52,211,153,0.45)' },
        { kind: 'ACTION', label: 'HubSpot + Slack', sub: 'Route Tier-1', color: BRAND.cyan, border: 'rgba(34,211,238,0.45)' },
        { kind: 'ACTION', label: 'Notion Deal DB', sub: 'Upsert Record', color: BRAND.violet, border: 'rgba(167,139,250,0.45)' },
        { kind: 'ALERT', label: 'Follow-Up Cron', sub: '48h SLA Check', color: BRAND.emerald, border: 'rgba(52,211,153,0.45)' },
      ],
      payloadSnippet: `{"lead":"acme.io","icp_score":92,"owner":"ae-west","sla":"15m"}`,
      stats: { big: '8 JSON', label: 'Sticky-note documented' },
    },
  },
  {
    filename: 'gumroad-n8n-finance-ops-pack-1280x720.png',
    width: 1280,
    height: 720,
    kind: 'n8n-pro',
    accent: 'emerald',
    badge: 'N8N PRO PACK • 6 WORKFLOWS',
    price: '$29',
    kicker: 'Automated Ledger & Billing Ops',
    title: 'n8n Finance & Bookkeeping Ops Pack',
    subtitle: '6 production JSON workflows for invoice OCR, Stripe reconciliation, overdue reminders, expense alerts, and weekly P&L digests.',
    chips: ['6 Annotated JSONs', 'Stripe + Sheets Sync', 'Error-Safe Flows'],
    footerLeft: 'kadrokit.gumroad.com/l/n8n-finance-ops-pack',
    footerRight: '6 N8N JSON WORKFLOWS',
    preview: {
      canvasTitle: 'fin-02-stripe-reconcile-ledger.json',
      nodes: [
        { kind: 'TRIGGER', label: 'Stripe Webhook', sub: 'invoice.paid', color: BRAND.cyan, border: 'rgba(34,211,238,0.45)' },
        { kind: 'TRANSFORM', label: 'Tax & Fee Split', sub: 'Net + VAT Calc', color: BRAND.emerald, border: 'rgba(52,211,153,0.45)' },
        { kind: 'ACTION', label: 'Google Sheets', sub: 'Append Ledger', color: BRAND.cyan, border: 'rgba(34,211,238,0.45)' },
        { kind: 'ARCHIVE', label: 'PDF Receipt', sub: 'Drive Folder', color: BRAND.violet, border: 'rgba(167,139,250,0.45)' },
        { kind: 'DIGEST', label: 'Weekly P&L', sub: 'Slack + Email', color: BRAND.emerald, border: 'rgba(52,211,153,0.45)' },
      ],
      payloadSnippet: `{"invoice":"INV-409","gross":2400,"fee":72,"net":2328,"tax_set_aside":698}`,
      stats: { big: '6 JSON', label: 'Finance & tax workflows' },
    },
  },
  {
    filename: 'gumroad-n8n-growth-ops-pack-1280x720.png',
    width: 1280,
    height: 720,
    kind: 'n8n-pro',
    accent: 'emerald',
    badge: 'N8N PRO PACK • 6 WORKFLOWS',
    price: '$39',
    kicker: 'Competitive Intel & Content Ops',
    title: 'n8n Growth & Competitive Intel Ops Pack',
    subtitle: '6 production JSON workflows for competitor pricing diff alerts, GitHub-to-Notion sync, SEO rank checks, and social repurposing.',
    chips: ['6 Annotated JSONs', 'Diff & Alert Bots', 'Sample Payloads'],
    footerLeft: 'kadrokit.gumroad.com/l/n8n-growth-ops-pack',
    footerRight: '6 N8N JSON WORKFLOWS',
    preview: {
      canvasTitle: 'growth-01-competitor-diff-watch.json',
      nodes: [
        { kind: 'SCHEDULE', label: 'Daily 08:00 UTC', sub: 'Cron Trigger', color: BRAND.cyan, border: 'rgba(34,211,238,0.45)' },
        { kind: 'FETCH', label: 'HTTP Snapshot', sub: 'Pricing Pages', color: BRAND.emerald, border: 'rgba(52,211,153,0.45)' },
        { kind: 'DIFF', label: 'Hash Compare', sub: 'Detect Delta', color: BRAND.cyan, border: 'rgba(34,211,238,0.45)' },
        { kind: 'AI BRIEF', label: 'Summary Card', sub: 'Key Changes', color: BRAND.violet, border: 'rgba(167,139,250,0.45)' },
        { kind: 'NOTIFY', label: 'Notion + Slack', sub: 'Intel Feed', color: BRAND.emerald, border: 'rgba(52,211,153,0.45)' },
      ],
      payloadSnippet: `{"target":"rival.app/pricing","changed":true,"delta":"Pro $29 -> $39"}`,
      stats: { big: '6 JSON', label: 'Growth & intel flows' },
    },
  },

  // 4 Free Lead Magnet Gumroad Covers (1280x720)
  {
    filename: 'gumroad-freelance-portal-lite-1280x720.png',
    width: 1280,
    height: 720,
    kind: 'notion-lite',
    accent: 'emerald',
    badge: 'FREE LEAD MAGNET • NOTION LITE',
    price: '$0+',
    kicker: 'Start in 60 Seconds • Upgrade Anytime',
    title: 'Freelance Client Tracker Lite',
    subtitle: 'Clean, zero-bloat Notion tracker for active clients, deliverables, and invoice statuses — ready to duplicate today.',
    chips: ['Client & Task DB', 'Sample CSV Data', 'Setup Guide'],
    footerLeft: 'kadrokit.gumroad.com/l/freelance-portal-lite',
    footerRight: 'FREE NOTION TEMPLATE',
    preview: { ...NOTION_PREVIEWS.freelance, workbookBadge: 'LITE EDITION' },
  },
  {
    filename: 'gumroad-saas-launch-lite-1280x720.png',
    width: 1280,
    height: 720,
    kind: 'notion-lite',
    accent: 'emerald',
    badge: 'FREE LEAD MAGNET • NOTION LITE',
    price: '$0+',
    kicker: 'Ship Without Missing Critical Steps',
    title: 'Indie SaaS Launch Checklist Lite',
    subtitle: 'Pre-launch, launch-day, and post-launch Notion checklist covering billing, SEO, monitoring, and distribution channels.',
    chips: ['Launch Checklist DB', 'Countdown Widget', 'Setup Guide'],
    footerLeft: 'kadrokit.gumroad.com/l/saas-launch-lite',
    footerRight: 'FREE NOTION TEMPLATE',
    preview: { ...NOTION_PREVIEWS.saas, workbookBadge: 'LITE EDITION' },
  },
  {
    filename: 'gumroad-job-crm-lite-1280x720.png',
    width: 1280,
    height: 720,
    kind: 'notion-lite',
    accent: 'emerald',
    badge: 'FREE LEAD MAGNET • NOTION LITE',
    price: '$0+',
    kicker: 'Replace Messy Spreadsheets',
    title: 'Job Application Tracker Lite',
    subtitle: 'Focused Notion pipeline to track applications, interview dates, recruiter contacts, and next follow-up actions.',
    chips: ['Application Pipeline', 'Sample CSV Data', 'Setup Guide'],
    footerLeft: 'kadrokit.gumroad.com/l/job-crm-lite',
    footerRight: 'FREE NOTION TEMPLATE',
    preview: { ...NOTION_PREVIEWS.job, workbookBadge: 'LITE EDITION' },
  },
  {
    filename: 'gumroad-ecommerce-cogs-lite-1280x720.png',
    width: 1280,
    height: 720,
    kind: 'notion-lite',
    accent: 'emerald',
    badge: 'FREE LEAD MAGNET • NOTION LITE',
    price: '$0+',
    kicker: 'Know Your Real Per-Unit Margin',
    title: 'E-Commerce SKU Margin Lite',
    subtitle: 'Track unit cost, shipping, platform fees, and net margin per SKU in one clean Notion database with sample data.',
    chips: ['SKU Cost Database', 'Margin Formula', 'Setup Guide'],
    footerLeft: 'kadrokit.gumroad.com/l/ecommerce-cogs-lite',
    footerRight: 'FREE NOTION TEMPLATE',
    preview: { ...NOTION_PREVIEWS.ecom, workbookBadge: 'LITE EDITION' },
  },

  // 4 Notion Marketplace Thumbnails (1600x900)
  {
    filename: 'notion-freelance-agency-os-1600x900.png',
    width: 1600,
    height: 900,
    kind: 'notion-marketplace',
    accent: 'cyan',
    badge: 'NOTION MARKETPLACE • LITE + PRO',
    price: 'Free / $24',
    kicker: 'Notion System by KadroKit',
    title: 'Freelance & Agency Client Portal OS',
    subtitle: 'Manage retainers, deliverables, SOPs, and tax-ready financials in one structured workspace — start free or unlock the Excel Finance OS.',
    chips: ['Client Portals', 'Retainer Tracker', 'Pro Excel Finance OS'],
    footerLeft: 'kadrokit.pages.dev/packs',
    footerRight: 'NOTION TEMPLATE + WIDGETS',
    preview: NOTION_PREVIEWS.freelance,
  },
  {
    filename: 'notion-indie-saas-launch-os-1600x900.png',
    width: 1600,
    height: 900,
    kind: 'notion-marketplace',
    accent: 'cyan',
    badge: 'NOTION MARKETPLACE • LITE + PRO',
    price: 'Free / $29',
    kicker: 'Notion System by KadroKit',
    title: 'Indie SaaS Launch & MRR Operating System',
    subtitle: 'Ship faster from pre-launch checklist to post-launch MRR tracking, customer feedback loops, and SaaS runway modeling.',
    chips: ['Launch Checklist', 'Feedback & Roadmap', 'Pro Runway Model'],
    footerLeft: 'kadrokit.pages.dev/packs',
    footerRight: 'NOTION TEMPLATE + WIDGETS',
    preview: NOTION_PREVIEWS.saas,
  },
  {
    filename: 'notion-job-search-interview-crm-1600x900.png',
    width: 1600,
    height: 900,
    kind: 'notion-marketplace',
    accent: 'cyan',
    badge: 'NOTION MARKETPLACE • LITE + PRO',
    price: 'Free / $15',
    kicker: 'Notion System by KadroKit',
    title: 'Job Search & Technical Interview CRM',
    subtitle: 'Organize applications, coding & system-design prep, recruiter follow-ups, and total compensation comparisons in one view.',
    chips: ['Pipeline Kanban', 'Prep Question Bank', 'Pro Follow-Up Engine'],
    footerLeft: 'kadrokit.pages.dev/packs',
    footerRight: 'NOTION TEMPLATE + WIDGETS',
    preview: NOTION_PREVIEWS.job,
  },
  {
    filename: 'notion-ecommerce-profit-command-1600x900.png',
    width: 1600,
    height: 900,
    kind: 'notion-marketplace',
    accent: 'cyan',
    badge: 'NOTION MARKETPLACE • LITE + PRO',
    price: 'Free / $24',
    kicker: 'Notion System by KadroKit',
    title: 'E-Commerce COGS & Profit Command Center',
    subtitle: 'Track SKU landed costs, supplier POs, ad channel ROAS, and real contribution margin — start with Lite or upgrade to Excel Pro.',
    chips: ['SKU Margin DB', 'Supplier PO Log', 'Pro P&L Workbook'],
    footerLeft: 'kadrokit.pages.dev/packs',
    footerRight: 'NOTION TEMPLATE + WIDGETS',
    preview: NOTION_PREVIEWS.ecom,
  },
];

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

function buildHtml(spec) {
  if (spec.kind === 'banner') return renderBannerHtml();
  if (spec.kind === 'og') return renderOgHtml();
  return renderSplitCoverHtml(spec);
}

function main() {
  if (!fs.existsSync(EDGE_PATH)) {
    console.error(`Microsoft Edge not found at: ${EDGE_PATH}`);
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'kadrokit-render-'));
  const uddDir = path.join(tmpRoot, 'edge-udd');
  fs.mkdirSync(uddDir, { recursive: true });

  let failures = 0;
  try {
    for (const spec of COVERS) {
      const htmlPath = path.join(tmpRoot, `${spec.filename}.html`);
      const outPath = path.join(OUT_DIR, spec.filename);
      fs.writeFileSync(htmlPath, buildHtml(spec), 'utf8');

      execFileSync(
        EDGE_PATH,
        [
          '--headless',
          '--disable-gpu',
          '--no-sandbox',
          '--force-device-scale-factor=1',
          '--hide-scrollbars',
          `--user-data-dir=${uddDir}`,
          `--window-size=${spec.width},${spec.height}`,
          `--screenshot=${outPath}`,
          pathToFileURL(htmlPath).href,
        ],
        { stdio: 'pipe' }
      );

      const dims = readPngDimensions(outPath);
      const ok = dims.width === spec.width && dims.height === spec.height && dims.bytes > 10000;
      if (!ok) {
        failures++;
        console.error(`[FAIL] ${spec.filename}: expected ${spec.width}x${spec.height}, got ${dims.width}x${dims.height} (${dims.bytes} B)`);
      } else {
        console.log(`[OK]   ${spec.filename} -> ${dims.width}x${dims.height} (${dims.bytes} B)`);
      }
    }
  } finally {
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  }

  console.log(`\nRendered ${COVERS.length - failures}/${COVERS.length} covers into ${OUT_DIR}`);
  if (failures > 0) process.exit(1);
}

main();
