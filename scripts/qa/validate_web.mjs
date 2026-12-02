#!/usr/bin/env node
/**
 * Validate KadroKit web-hub build, static HTTP routes, and headless browser DOM/console health.
 */

import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "..", "..");
const WEB_HUB_DIR = path.join(REPO_ROOT, "web-hub");
const DIST_DIR = path.join(WEB_HUB_DIR, "dist");

const HTML_ROUTES = [
  "/",
  "/tools",
  "/widgets",
  "/packs",
  "/about",
  "/privacy",
  "/terms",
  "/widgets/progress",
  "/widgets/pomodoro",
  "/widgets/world-clock",
  "/widgets/countdown",
  "/tools/notion-formula-builder",
  "/tools/n8n-cron-builder",
  "/tools/n8n-webhook-inspector",
  "/tools/freelance-rate-calculator",
  "/tools/saas-unit-economics",
  "/tools/ecommerce-margin-calculator",
  "/tools/csv-json-cleaner",
  "/tools/markdown-to-notion",
];

const STATIC_ROUTES = [
  { route: "/404.html", type: "html" },
  { route: "/sitemap-index.xml", type: "xml" },
  { route: "/robots.txt", type: "text" },
  { route: "/kadrokit-indexnow-key.txt", type: "key" },
  { route: "/og/kadrokit-og-1200x630.png", type: "png" },
  { route: "/downloads/n8n/free-01-lead-intake-triage.json", type: "json" },
  { route: "/downloads/n8n/free-02-invoice-ocr-sheets.json", type: "json" },
  { route: "/downloads/n8n/free-03-competitor-price-monitor.json", type: "json" },
  { route: "/downloads/n8n/free-04-github-issue-to-notion.json", type: "json" },
  { route: "/downloads/n8n/free-05-weekly-stripe-kpis-digest.json", type: "json" },
];

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ico": "image/x-icon",
};

function resolveDistFile(urlPath) {
  const clean = decodeURIComponent(urlPath.split("?")[0]).replace(/\/+$/, "") || "/";
  const rel = clean === "/" ? "" : clean.replace(/^\/+/, "");
  const candidates = [];

  if (rel === "") {
    candidates.push(path.join(DIST_DIR, "index.html"));
  } else {
    candidates.push(path.join(DIST_DIR, rel));
    candidates.push(path.join(DIST_DIR, rel, "index.html"));
    candidates.push(path.join(DIST_DIR, `${rel}.html`));
  }

  for (const candidate of candidates) {
    const resolved = path.resolve(candidate);
    if (!resolved.startsWith(DIST_DIR)) continue;
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      return resolved;
    }
  }
  return null;
}

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const filePath = resolveDistFile(req.url || "/");
      if (!filePath) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
        return;
      }
      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || "application/octet-stream";
      res.writeHead(200, { "Content-Type": contentType });
      fs.createReadStream(filePath).pipe(res);
    });

    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function findBrowserExecutable() {
  const candidates = [
    process.env.KADROKIT_BROWSER,
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/microsoft-edge",
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

async function tryLoadPlaywright() {
  const pkgPath = path.join(WEB_HUB_DIR, "package.json");
  if (fs.existsSync(pkgPath)) {
    try {
      const req = createRequire(pkgPath);
      return req("playwright");
    } catch {
      // Fall through to global import check
    }
  }
  try {
    return await import("playwright");
  } catch {
    return null;
  }
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

/**
 * Minimal RFC 6455 WebSocket client for Chrome DevTools Protocol (no external deps).
 */
class CdpClient {
  constructor(wsUrl) {
    this.wsUrl = new URL(wsUrl);
    this.socket = null;
    this.buffer = Buffer.alloc(0);
    this.nextId = 1;
    this.pending = new Map();
    this.eventHandlers = new Map();
  }

  connect() {
    return new Promise((resolve, reject) => {
      const key = crypto.randomBytes(16).toString("base64");
      const port = Number(this.wsUrl.port) || 80;
      const socket = net.createConnection({ host: this.wsUrl.hostname, port });
      this.socket = socket;

      let upgraded = false;
      const onData = (chunk) => {
        this.buffer = Buffer.concat([this.buffer, chunk]);
        if (!upgraded) {
          const headerEnd = this.buffer.indexOf("\r\n\r\n");
          if (headerEnd === -1) return;
          const headers = this.buffer.subarray(0, headerEnd).toString("utf8");
          this.buffer = this.buffer.subarray(headerEnd + 4);
          if (!headers.includes("101")) {
            reject(new Error(`WebSocket upgrade failed: ${headers.split("\r\n")[0]}`));
            return;
          }
          upgraded = true;
          resolve();
        }
        this.drainFrames();
      };

      socket.on("data", onData);
      socket.on("error", reject);
      socket.on("connect", () => {
        const req = [
          `GET ${this.wsUrl.pathname}${this.wsUrl.search} HTTP/1.1`,
          `Host: ${this.wsUrl.host}`,
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Key: ${key}`,
          "Sec-WebSocket-Version: 13",
          "",
          "",
        ].join("\r\n");
        socket.write(req);
      });
    });
  }

  drainFrames() {
    while (this.buffer.length >= 2) {
      const b0 = this.buffer[0];
      const b1 = this.buffer[1];
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let payloadLen = b1 & 0x7f;
      let offset = 2;

      if (payloadLen === 126) {
        if (this.buffer.length < 4) return;
        payloadLen = this.buffer.readUInt16BE(2);
        offset = 4;
      } else if (payloadLen === 127) {
        if (this.buffer.length < 10) return;
        payloadLen = Number(this.buffer.readBigUInt64BE(2));
        offset = 10;
      }

      const maskLen = masked ? 4 : 0;
      if (this.buffer.length < offset + maskLen + payloadLen) return;

      let payload = this.buffer.subarray(offset + maskLen, offset + maskLen + payloadLen);
      if (masked) {
        const mask = this.buffer.subarray(offset, offset + 4);
        payload = Buffer.from(payload);
        for (let i = 0; i < payload.length; i++) {
          payload[i] ^= mask[i % 4];
        }
      }

      this.buffer = this.buffer.subarray(offset + maskLen + payloadLen);

      if (opcode === 0x8) {
        this.close();
        return;
      }
      if (opcode === 0x9) {
        this.sendFrame(0x0a, payload);
        continue;
      }
      if (opcode === 0x1 || opcode === 0x0) {
        const msg = JSON.parse(payload.toString("utf8"));
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve, reject } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) {
            reject(new Error(msg.error.message || JSON.stringify(msg.error)));
          } else {
            resolve(msg.result);
          }
        } else if (msg.method) {
          const handlers = this.eventHandlers.get(msg.method) || [];
          for (const handler of handlers) handler(msg.params || {});
        }
      }
    }
  }

  sendFrame(opcode, payloadBuf) {
    const mask = crypto.randomBytes(4);
    const len = payloadBuf.length;
    let header;
    if (len < 126) {
      header = Buffer.alloc(6);
      header[0] = 0x80 | opcode;
      header[1] = 0x80 | len;
      mask.copy(header, 2);
    } else if (len < 65536) {
      header = Buffer.alloc(8);
      header[0] = 0x80 | opcode;
      header[1] = 0x80 | 126;
      header.writeUInt16BE(len, 2);
      mask.copy(header, 4);
    } else {
      header = Buffer.alloc(14);
      header[0] = 0x80 | opcode;
      header[1] = 0x80 | 127;
      header.writeBigUInt64BE(BigInt(len), 2);
      mask.copy(header, 10);
    }

    const maskedPayload = Buffer.from(payloadBuf);
    for (let i = 0; i < maskedPayload.length; i++) {
      maskedPayload[i] ^= mask[i % 4];
    }
    this.socket.write(Buffer.concat([header, maskedPayload]));
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      const text = JSON.stringify({ id, method, params });
      this.sendFrame(0x1, Buffer.from(text, "utf8"));
    });
  }

  on(method, handler) {
    if (!this.eventHandlers.has(method)) {
      this.eventHandlers.set(method, []);
    }
    this.eventHandlers.get(method).push(handler);
  }

  async evaluate(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      const text = res.exceptionDetails.text || "Evaluation exception";
      throw new Error(text);
    }
    return res.result ? res.result.value : undefined;
  }

  close() {
    if (this.socket && !this.socket.destroyed) {
      this.socket.end();
      this.socket.destroy();
    }
  }
}

const TOOL_TEST_SCRIPTS = {
  "/tools/n8n-cron-builder": {
    inspect: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const before = main.innerText;
      const inputs = [...document.querySelectorAll('input, select')];
      const buttons = [...document.querySelectorAll('button')];
      const cronRegex = /([*0-9/,\\-]+\\s+){4}[*0-9/,\\-]+/;
      const hasInitialCron = cronRegex.test(before);
      let mutated = false;

      const selectEl = document.querySelector('select');
      if (selectEl && selectEl.options.length > 1) {
        const nextIdx = selectEl.selectedIndex === 0 ? 1 : 0;
        selectEl.selectedIndex = nextIdx;
        selectEl.dispatchEvent(new Event('change', { bubbles: true }));
        selectEl.dispatchEvent(new Event('input', { bubbles: true }));
        mutated = true;
      }
      const presetBtn = buttons.find((b) => /hourly|daily|weekly|every|month|min/i.test(b.innerText));
      if (presetBtn) {
        presetBtn.click();
        mutated = true;
      }
      if (!mutated && inputs.length > 0) {
        const inp = inputs[0];
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        if (setter && inp.tagName === 'INPUT') {
          setter.call(inp, inp.type === 'number' ? '15' : '*/15 * * * *');
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          inp.dispatchEvent(new Event('change', { bubbles: true }));
          mutated = true;
        }
      }
      return { before, mutated, hasInitialCron, controls: inputs.length + buttons.length };
    })()`,
    verifyAfter: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const after = main.innerText;
      const cronRegex = /([*0-9/,\\-]+\\s+){4}[*0-9/,\\-]+/;
      return {
        after,
        hasCron: cronRegex.test(after),
        hasNaN: /\\bNaN\\b|undefined/.test(after),
      };
    })()`,
  },
  "/tools/freelance-rate-calculator": {
    inspect: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const before = main.innerText;
      const numInputs = [...document.querySelectorAll('input[type="number"], input[type="range"], input:not([type])')];
      let mutated = false;
      if (numInputs.length > 0) {
        const inp = numInputs[0];
        const cur = Number(inp.value || 0);
        const next = cur === 120000 ? '145000' : '120000';
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        if (setter) {
          setter.call(inp, next);
        } else {
          inp.value = next;
        }
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
        mutated = true;
      }
      return { before, mutated, controls: numInputs.length };
    })()`,
    verifyAfter: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const after = main.innerText;
      return {
        after,
        hasNumericOutput: /\\$[\\d,]+|\\d+\\s*\\/\\s*hr|hourly/i.test(after),
        hasNaN: /\\bNaN\\b|undefined/.test(after),
      };
    })()`,
  },
  "/tools/saas-unit-economics": {
    inspect: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const before = main.innerText;
      const numInputs = [...document.querySelectorAll('input[type="number"], input[type="range"], input:not([type])')];
      let mutated = false;
      if (numInputs.length > 0) {
        const inp = numInputs[0];
        const cur = Number(inp.value || 0);
        const next = cur === 25000 ? '42000' : '25000';
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        if (setter) {
          setter.call(inp, next);
        } else {
          inp.value = next;
        }
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
        mutated = true;
      }
      return { before, mutated, controls: numInputs.length };
    })()`,
    verifyAfter: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const after = main.innerText;
      return {
        after,
        hasNumericOutput: /\\$[\\d,]+|LTV|CAC|payback|runway/i.test(after),
        hasNaN: /\\bNaN\\b|undefined/.test(after),
      };
    })()`,
  },
  "/tools/notion-formula-builder": {
    inspect: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const before = main.innerText;
      const controls = document.querySelectorAll('input, select, textarea, button');
      const btn = [...document.querySelectorAll('main button')].find((b) => !/copy/i.test(b.innerText)) || document.querySelector('main button');
      if (btn) btn.click();
      return { before, mutated: Boolean(btn || controls.length), controls: controls.length };
    })()`,
    verifyAfter: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const after = main.innerText;
      return { after, hasNaN: /\\bNaN\\b|undefined/.test(after) };
    })()`,
  },
  "/tools/n8n-webhook-inspector": {
    inspect: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const before = main.innerText;
      const controls = document.querySelectorAll('input, select, textarea, button');
      const btn = [...document.querySelectorAll('main button')].find((b) => /sample|stripe|github|parse|format|load/i.test(b.innerText)) || document.querySelector('main button');
      if (btn) btn.click();
      return { before, mutated: Boolean(btn || controls.length), controls: controls.length };
    })()`,
    verifyAfter: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const after = main.innerText;
      return { after, hasNaN: /\\bNaN\\b|undefined/.test(after) };
    })()`,
  },
  "/tools/ecommerce-margin-calculator": {
    inspect: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const before = main.innerText;
      const numInputs = [...document.querySelectorAll('input[type="number"], input[type="range"], input:not([type])')];
      let mutated = false;
      if (numInputs.length > 0) {
        const inp = numInputs[0];
        const next = Number(inp.value || 0) === 49 ? '59' : '49';
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        if (setter) setter.call(inp, next); else inp.value = next;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        inp.dispatchEvent(new Event('change', { bubbles: true }));
        mutated = true;
      }
      return { before, mutated, controls: numInputs.length };
    })()`,
    verifyAfter: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const after = main.innerText;
      return { after, hasNaN: /\\bNaN\\b|undefined/.test(after) };
    })()`,
  },
  "/tools/csv-json-cleaner": {
    inspect: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const before = main.innerText;
      const controls = document.querySelectorAll('input, select, textarea, button');
      const btn = [...document.querySelectorAll('main button')].find((b) => /sample|clean|convert|load/i.test(b.innerText)) || document.querySelector('main button');
      if (btn) btn.click();
      return { before, mutated: Boolean(btn || controls.length), controls: controls.length };
    })()`,
    verifyAfter: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const after = main.innerText;
      return { after, hasNaN: /\\bNaN\\b|undefined/.test(after) };
    })()`,
  },
  "/tools/markdown-to-notion": {
    inspect: () => `(() => {
      const main = document.querySelector('main') || document.body;
      const before = document.getElementById('mn-output')?.value || main.innerText;
      const controls = document.querySelectorAll('input, select, textarea, button');
      const btn = document.getElementById('mn-sample-btn');
      if (btn) btn.click();
      return { before, mutated: Boolean(btn), controls: controls.length };
    })()`,
    verifyAfter: () => `(() => {
      const out = document.getElementById('mn-output')?.value || '';
      const after = (document.querySelector('main') || document.body).innerText + out;
      return { after, hasNaN: /\\bNaN\\b|undefined/.test(after) };
    })()`,
  },
};

async function runPlaywrightChecks(playwright, baseUrl, browserExe) {
  const launchOpts = { headless: true };
  if (browserExe && browserExe.toLowerCase().includes("msedge")) {
    launchOpts.executablePath = browserExe;
  } else if (browserExe) {
    launchOpts.executablePath = browserExe;
  }

  const browser = await playwright.chromium.launch(launchOpts);
  const failures = [];
  const consoleErrors = [];
  const pageErrors = [];

  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(`${page.url()}: ${msg.text()}`);
      }
    });
    page.on("pageerror", (err) => {
      pageErrors.push(`${page.url()}: ${err.message}`);
    });

    const pagesToVisit = ["/", "/widgets/progress?embed=1", ...Object.keys(TOOL_TEST_SCRIPTS)];
    for (const route of pagesToVisit) {
      await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle", timeout: 20000 });
      await page.waitForTimeout(300);

      if (route in TOOL_TEST_SCRIPTS) {
        const spec = TOOL_TEST_SCRIPTS[route];
        const pre = await page.evaluate(spec.inspect());
        await page.waitForTimeout(250);
        const post = await page.evaluate(spec.verifyAfter());

        if (!pre.mutated || pre.controls === 0) {
          failures.push(`${route}: no interactive DOM controls found or mutated`);
        } else if (post.hasNaN) {
          failures.push(`${route}: rendered NaN/undefined after interaction`);
        } else if (route === "/tools/n8n-cron-builder" && !post.hasCron) {
          failures.push(`${route}: cron expression output missing after interaction`);
        } else if (
          (route === "/tools/freelance-rate-calculator" || route === "/tools/saas-unit-economics") &&
          !post.hasNumericOutput
        ) {
          failures.push(`${route}: numeric calculator output missing after interaction`);
        } else {
          const changed = pre.before !== post.after;
          console.log(
            `  PASS  [browser] ${route} (controls=${pre.controls}, domUpdated=${changed})`
          );
        }
      } else {
        console.log(`  PASS  [browser] ${route} (loaded cleanly)`);
      }
    }

    if (consoleErrors.length > 0) {
      failures.push(...consoleErrors.map((e) => `Console error: ${e}`));
    }
    if (pageErrors.length > 0) {
      failures.push(...pageErrors.map((e) => `Page error: ${e}`));
    }
  } finally {
    await browser.close();
  }

  return failures;
}

async function runCdpChecks(browserExe, baseUrl) {
  const port = await getFreePort();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "kadrokit-qa-cdp-"));
  const proc = spawn(
    browserExe,
    [
      "--headless=new",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-gpu",
      "--window-size=1280,800",
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  const failures = [];
  const consoleErrors = [];
  const pageErrors = [];
  let client = null;

  try {
    let targetWsUrl = null;
    const deadline = Date.now() + 12000;
    while (Date.now() < deadline) {
      try {
        const res = await fetch(`http://127.0.0.1:${port}/json/list`);
        if (res.ok) {
          const targets = await res.json();
          const pageTarget = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
          if (pageTarget) {
            targetWsUrl = pageTarget.webSocketDebuggerUrl;
            break;
          }
        }
      } catch {
        // Browser still starting
      }
      await new Promise((r) => setTimeout(r, 200));
    }

    if (!targetWsUrl) {
      return ["Failed to connect to headless browser CDP endpoint"];
    }

    client = new CdpClient(targetWsUrl);
    await client.connect();
    await client.send("Page.enable");
    await client.send("Runtime.enable");

    let currentRoute = "/";
    client.on("Runtime.consoleAPICalled", (params) => {
      if (params.type === "error") {
        const text = (params.args || []).map((a) => a.value ?? a.description ?? "").join(" ");
        consoleErrors.push(`${currentRoute}: ${text}`);
      }
    });
    client.on("Runtime.exceptionThrown", (params) => {
      const desc =
        params.exceptionDetails?.exception?.description ||
        params.exceptionDetails?.text ||
        "Uncaught exception";
      pageErrors.push(`${currentRoute}: ${desc}`);
    });

    const waitForLoad = () =>
      new Promise((resolve) => {
        const timer = setTimeout(resolve, 6000);
        const handler = () => {
          clearTimeout(timer);
          resolve();
        };
        client.on("Page.loadEventFired", handler);
      });

    const pagesToVisit = ["/", "/widgets/progress?embed=1", ...Object.keys(TOOL_TEST_SCRIPTS)];
    for (const route of pagesToVisit) {
      currentRoute = route;
      const loaded = waitForLoad();
      await client.send("Page.navigate", { url: `${baseUrl}${route}` });
      await loaded;
      await new Promise((r) => setTimeout(r, 400));

      if (route in TOOL_TEST_SCRIPTS) {
        const spec = TOOL_TEST_SCRIPTS[route];
        const pre = await client.evaluate(spec.inspect());
        await new Promise((r) => setTimeout(r, 250));
        const post = await client.evaluate(spec.verifyAfter());

        if (!pre || !pre.mutated || pre.controls === 0) {
          failures.push(`${route}: no interactive DOM controls found or mutated`);
        } else if (post.hasNaN) {
          failures.push(`${route}: rendered NaN/undefined after interaction`);
        } else if (route === "/tools/n8n-cron-builder" && !post.hasCron) {
          failures.push(`${route}: cron expression output missing after interaction`);
        } else if (
          (route === "/tools/freelance-rate-calculator" || route === "/tools/saas-unit-economics") &&
          !post.hasNumericOutput
        ) {
          failures.push(`${route}: numeric calculator output missing after interaction`);
        } else {
          const changed = pre.before !== post.after;
          console.log(
            `  PASS  [cdp-browser] ${route} (controls=${pre.controls}, domUpdated=${changed})`
          );
        }
      } else {
        console.log(`  PASS  [cdp-browser] ${route} (loaded cleanly)`);
      }
    }

    if (consoleErrors.length > 0) {
      failures.push(...consoleErrors.map((e) => `Console error: ${e}`));
    }
    if (pageErrors.length > 0) {
      failures.push(...pageErrors.map((e) => `Page error: ${e}`));
    }
  } finally {
    if (client) client.close();
    proc.kill("SIGTERM");
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // Ignore cleanup race on Windows
    }
  }

  return failures;
}

async function main() {
  const skipBuild = process.argv.includes("--skip-build");
  console.log(`[validate_web] Checking ${WEB_HUB_DIR}`);

  if (!fs.existsSync(WEB_HUB_DIR)) {
    console.error("[validate_web] FAIL: web-hub/ directory does not exist.");
    return 1;
  }

  if (!skipBuild) {
    console.log("[validate_web] Running npm run build in web-hub/...");
    const buildRes = spawnSync("npm", ["run", "build"], {
      cwd: WEB_HUB_DIR,
      stdio: "inherit",
      shell: process.platform === "win32",
    });
    if (buildRes.status !== 0) {
      console.error("[validate_web] FAIL: npm run build failed.");
      return 1;
    }
  }

  if (!fs.existsSync(path.join(DIST_DIR, "index.html"))) {
    console.error("[validate_web] FAIL: web-hub/dist/index.html not found.");
    return 1;
  }

  const { server, baseUrl } = await startStaticServer();
  console.log(`[validate_web] Serving web-hub/dist at ${baseUrl}`);

  let routeFailures = 0;
  try {
    for (const route of HTML_ROUTES) {
      const res = await fetch(`${baseUrl}${route}`);
      const body = await res.text();
      const hasHtml = /<html[\s>]/i.test(body) && /<body[\s>]/i.test(body);
      const titleMatch = body.match(/<title>([^<]+)<\/title>/i);
      const hasTitle = Boolean(titleMatch && titleMatch[1].trim().length > 0);
      if (res.status !== 200 || body.trim().length < 100 || !hasHtml || !hasTitle) {
        routeFailures += 1;
        console.error(
          `  FAIL  ${route} (status=${res.status}, bytes=${body.length}, html=${hasHtml}, title=${hasTitle})`
        );
      } else {
        console.log(`  PASS  ${route} (200, ${body.length} bytes)`);
      }
    }

    for (const { route, type } of STATIC_ROUTES) {
      const res = await fetch(`${baseUrl}${route}`);
      const buf = Buffer.from(await res.arrayBuffer());
      let ok = res.status === 200 && buf.length > 0;
      if (ok && type === "html") {
        const txt = buf.toString("utf8");
        ok = /<html[\s>]/i.test(txt) && /<body[\s>]/i.test(txt);
      } else if (ok && type === "json") {
        try {
          const parsed = JSON.parse(buf.toString("utf8"));
          ok = Boolean(parsed && Array.isArray(parsed.nodes) && parsed.nodes.length > 0);
        } catch {
          ok = false;
        }
      } else if (ok && type === "xml") {
        const txt = buf.toString("utf8");
        ok = /<(sitemapindex|urlset)\b/i.test(txt);
      } else if (ok && type === "key") {
        const txt = buf.toString("utf8").trim();
        ok = /^[a-f0-9]{16,}$/i.test(txt);
      } else if (ok && type === "png") {
        ok = buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
      }

      if (!ok) {
        routeFailures += 1;
        console.error(`  FAIL  ${route} (status=${res.status}, bytes=${buf.length})`);
      } else {
        console.log(`  PASS  ${route} (200, ${buf.length} bytes)`);
      }
    }

    const totalRoutes = HTML_ROUTES.length + STATIC_ROUTES.length;
    console.log(`[validate_web] HTTP routes: ${totalRoutes - routeFailures}/${totalRoutes} passed`);

    let browserFailures = [];
    const playwright = await tryLoadPlaywright();
    const browserExe = findBrowserExecutable();

    if (playwright) {
      console.log("[validate_web] Running headless browser checks via Playwright...");
      browserFailures = await runPlaywrightChecks(playwright, baseUrl, browserExe);
    } else if (browserExe) {
      console.log(`[validate_web] Running headless browser checks via CDP (${path.basename(browserExe)})...`);
      browserFailures = await runCdpChecks(browserExe, baseUrl);
    } else {
      console.log("[validate_web] SKIP: Neither Playwright nor Edge/Chrome executable found for browser checks.");
    }

    for (const err of browserFailures) {
      console.error(`  FAIL  [browser] ${err}`);
    }

    const totalFailures = routeFailures + browserFailures.length;
    console.log(`[validate_web] Summary: failures=${totalFailures}`);
    return totalFailures === 0 ? 0 : 1;
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

main()
  .then((code) => process.exit(code))
  .catch((err) => {
    console.error("[validate_web] Unhandled error:", err);
    process.exit(1);
  });
