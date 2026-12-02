export interface ToolItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Notion' | 'n8n' | 'Finance' | 'Data';
  description: string;
  metaTitle: string;
  metaDescription: string;
  ctaLabel: string;
  ctaHref: string;
  ctaPackSlug?: string;
  showN8nAffiliate?: boolean;
  howItWorks: string[];
  faqs: { q: string; a: string }[];
}

export interface WidgetItem {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  defaultTitle: string;
  defaultParams: string;
  faqs: { q: string; a: string }[];
}

export interface PackItem {
  slug: string;
  name: string;
  price: string;
  isFree: boolean;
  category: 'Notion OS' | 'n8n Pack' | 'Notion Lite';
  tagline: string;
  highlights: string[];
  gumroadUrl: string;
}

export const BRAND = {
  name: 'KadroKit',
  tagline: 'Plug-and-Play Ops Tools, Notion Systems & n8n Workflows',
  siteUrl: 'https://kadrokit.pages.dev',
  gumroadBase: 'https://kadrokit.gumroad.com',
  githubUrl: 'https://github.com/kadrokit-Git/kadrokit-hub',
  email: 'kadrokit.hq@gmail.com',
  ogImage: 'https://kadrokit.pages.dev/og/kadrokit-og-1200x630.png',
  n8nAffiliateUrl: 'https://n8n.io/?ref=kadrokit',
};

export const TOOLS: ToolItem[] = [
  {
    slug: 'notion-formula-builder',
    title: 'Notion Formula 2.0 Generator & Debugger',
    shortTitle: 'Notion Formula Builder',
    category: 'Notion',
    description:
      'Build, debug, and format Notion Formulas 2.0 with live dot-notation snippets, lets() examples, and instant syntax checks.',
    metaTitle: 'Free Notion Formula 2.0 Generator & Debugger | KadroKit',
    metaDescription:
      'Build, debug, and format Notion Formulas 2.0 with live dot-notation snippets, lets() examples, and instant syntax checks. Free online tool by KadroKit.',
    ctaLabel: 'Explore Notion Pro Packs',
    ctaHref: 'https://kadrokit.gumroad.com/l/freelance-agency-os',
    ctaPackSlug: 'freelance-agency-os',
    howItWorks: [
      'Choose a Formula 2.0 preset (Progress Bar, Overdue Flag, Profit Margin, Status Badge, or Custom lets() block) or write an expression directly.',
      'Customize property names (e.g. prop("Due Date"), prop("Done"), prop("Revenue")) and verify balanced parentheses, quotes, and type-safety rules.',
      'Copy the formatted single-line or multi-line Notion Formula 2.0 snippet directly into your Notion database formula editor.'
    ],
    faqs: [
      {
        q: 'How does Notion Formulas 2.0 differ from legacy Notion formulas?',
        a: 'Formulas 2.0 introduces JavaScript-style dot notation, multi-line lets() local variables, direct relation traversal with .map() and .filter(), and rich text formatting via .style().'
      },
      {
        q: 'Why do I get a "Type Mismatch" error in Notion Formulas 2.0?',
        a: 'Notion enforces strict data types, so you cannot concatenate a number or date directly to text. Wrap non-string values in format() or .format() before combining them with strings.'
      },
      {
        q: 'Can I test lets(), .map(), and .style() snippets before pasting into Notion?',
        a: 'Yes. The KadroKit builder validates balanced parentheses, quotes, and common type rules while letting you customize property names and copy clean multi-line formulas in one click.'
      }
    ]
  },
  {
    slug: 'n8n-cron-builder',
    title: 'n8n Cron Expression & Schedule Builder',
    shortTitle: 'n8n Cron Builder',
    category: 'n8n',
    description:
      'Generate and validate 5-field cron expressions for n8n Schedule Trigger nodes with next execution previews and node JSON.',
    metaTitle: 'n8n Cron Expression & Schedule Builder Online | KadroKit',
    metaDescription:
      'Generate and validate 5-field cron expressions for n8n Schedule Trigger nodes. Preview next UTC and local run times with instant copy. Free by KadroKit.',
    ctaLabel: 'Grab n8n Sales Ops Pack ($39)',
    ctaHref: 'https://kadrokit.gumroad.com/l/n8n-sales-ops-pack',
    ctaPackSlug: 'n8n-sales-ops-pack',
    showN8nAffiliate: true,
    howItWorks: [
      'Pick a schedule preset (Every 15 min, Hourly, Daily 9 AM, Weekday Digest, Monday KPIs) or customize minute, hour, day-of-month, month, and weekday fields.',
      'Inspect the plain-English schedule translation and verify the next 5 exact trigger timestamps in UTC or local time.',
      'Copy either the raw cron expression or the ready-to-paste n8n Schedule Trigger node JSON.'
    ],
    faqs: [
      {
        q: 'Does n8n Schedule Trigger use 5-field or 6-field cron expressions?',
        a: 'Standard n8n Schedule Trigger cron mode uses 5-field expressions (minute hour day-of-month month day-of-week), though optional seconds can be configured in advanced setups. Use 5 fields for maximum portability across n8n Cloud and self-hosted instances.'
      },
      {
        q: 'What timezone does n8n use when running a cron schedule?',
        a: 'By default, n8n executes Schedule Triggers in the workflow configured timezone or the instance default timezone (often UTC on servers). Always check your Workflow Settings timezone before deploying production schedules.'
      },
      {
        q: 'How do I schedule an n8n workflow to run only on business days?',
        a: 'Set the day-of-week field (5th field) to 1-5 (Monday through Friday), for example 0 9 * * 1-5 to trigger every weekday at 09:00.'
      }
    ]
  },
  {
    slug: 'n8n-webhook-inspector',
    title: 'n8n Webhook JSON Payload Inspector & Path Extractor',
    shortTitle: 'n8n Webhook Inspector',
    category: 'n8n',
    description:
      'Paste webhook JSON payloads to inspect schemas and copy exact n8n {{ $json }} expressions and dot paths in one click.',
    metaTitle: 'n8n Webhook JSON Payload Inspector & Path Tool | KadroKit',
    metaDescription:
      'Paste webhook JSON payloads to inspect schemas and copy exact n8n $json expressions and dot paths in one click. Runs locally in browser by KadroKit.',
    ctaLabel: 'Get n8n Finance Ops Pack ($29)',
    ctaHref: 'https://kadrokit.gumroad.com/l/n8n-finance-ops-pack',
    ctaPackSlug: 'n8n-finance-ops-pack',
    showN8nAffiliate: true,
    howItWorks: [
      'Load a sample Stripe, GitHub, or Typeform payload—or paste your own Webhook Trigger JSON body.',
      'The inspector parses nested objects and arrays, detects value types, and builds safe n8n expression paths.',
      'Click any extracted path to copy {{ $json.body.field }} or {{ $json.field }} directly into your n8n Set, IF, or HTTP Request node.'
    ],
    faqs: [
      {
        q: 'Why do n8n webhook expressions often start with $json.body?',
        a: 'The n8n Webhook node wraps incoming HTTP request metadata (headers, params, query, body) into a single JSON item, so your submitted JSON payload typically lives under {{ $json.body.<field> }}.'
      },
      {
        q: 'Does this inspector send my webhook payload or API data to a server?',
        a: 'No. All JSON parsing, tree expansion, and $json path extraction run 100% client-side in your browser with zero payload logging or storage.'
      },
      {
        q: 'How do I reference nested arrays from a webhook inside an n8n node?',
        a: 'Click any array element or leaf node in the KadroKit inspector to copy its bracket/dot expression (for example {{ $json.body.items[0].sku }}) directly into Set, IF, or HTTP Request nodes.'
      }
    ]
  },
  {
    slug: 'freelance-rate-calculator',
    title: 'Freelance Hourly Rate, Retainer & Tax Cushion Calculator',
    shortTitle: 'Freelance Rate Calculator',
    category: 'Finance',
    description:
      'Calculate profitable freelance hourly rates, monthly retainers, billable utilization, and quarterly tax reserves in seconds.',
    metaTitle: 'Freelance Hourly Rate & Tax Cushion Calculator | KadroKit',
    metaDescription:
      'Calculate profitable freelance hourly rates, monthly retainers, billable utilization, and quarterly tax reserves in seconds. Free calculator by KadroKit.',
    ctaLabel: 'Freelance & Agency Client Portal OS ($24)',
    ctaHref: 'https://kadrokit.gumroad.com/l/freelance-agency-os',
    ctaPackSlug: 'freelance-agency-os',
    howItWorks: [
      'Enter your target take-home income, annual overhead/software expenses, effective tax rate, and realistic billable hours per week.',
      'Factor in non-billable admin/sales time and paid weeks off so you never underprice your capacity.',
      'Review your minimum viable hourly rate, recommended 25% buffer rate, suggested monthly retainers, and tax set-aside per invoice.'
    ],
    faqs: [
      {
        q: "Why shouldn't I calculate my freelance hourly rate by dividing target salary by 2,080 hours?",
        a: 'Full-time employees do not pay self-employment taxes, unbilled admin/sales time, software overhead, or unpaid PTO. Most solo operators achieve 55%–70% billable utilization, meaning only ~1,100–1,400 hours per year generate revenue.'
      },
      {
        q: 'How big of a tax cushion should freelancers build into their rate?',
        a: 'A practical baseline is 25%–35% of net profit depending on your jurisdiction, plus 10%–15% for operating buffer and equipment/software renewals.'
      },
      {
        q: 'How do I convert an hourly rate into a monthly retainer package?',
        a: 'Estimate scoped monthly hours, add a 10%–15% priority-access buffer for ad-hoc Slack/email support, and round to a clean fixed tier tied to deliverables rather than tracked minutes.'
      }
    ]
  },
  {
    slug: 'saas-unit-economics',
    title: 'SaaS Unit Economics (CAC, LTV, Payback & Runway) Calculator',
    shortTitle: 'SaaS Unit Economics',
    category: 'Finance',
    description:
      'Model SaaS CAC, LTV:CAC ratio, payback period, gross margin, net burn rate, and cash runway instantly.',
    metaTitle: 'Free SaaS Unit Economics & Runway Calculator | KadroKit',
    metaDescription:
      'Model SaaS CAC, LTV:CAC ratio, payback period, gross margin, burn rate, and cash runway instantly. Free browser-based founder calculator by KadroKit.',
    ctaLabel: 'Indie SaaS Launch & MRR OS ($29)',
    ctaHref: 'https://kadrokit.gumroad.com/l/indie-saas-launch-os',
    ctaPackSlug: 'indie-saas-launch-os',
    howItWorks: [
      'Input ARPU (monthly revenue per customer), gross margin %, monthly logo churn %, CAC, and current MRR & operating burn.',
      'The model computes gross-margin-adjusted LTV, LTV:CAC ratio, CAC payback period in months, and net burn runway.',
      'Use the exported Markdown summary for investor updates, pricing experiments, or Notion launch dashboards.'
    ],
    faqs: [
      {
        q: 'Should SaaS LTV include gross margin or just ARPU and churn?',
        a: 'Always include gross margin ((ARPU * Gross Margin %) / Monthly Logo Churn). Ignoring hosting, AI API, and support COGS overstates LTV and hides unsustainable acquisition spend.'
      },
      {
        q: 'What is a healthy LTV:CAC ratio and CAC payback period for indie or B2B SaaS?',
        a: 'Aim for an LTV:CAC ratio of at least 3:1 and a CAC payback period under 12 months (under 6 months for bootstrapped or PLG products).'
      },
      {
        q: 'How is net burn runway calculated in this tool?',
        a: 'Monthly net burn equals operating expenses minus gross profit (MRR * Gross Margin %), and runway equals current cash divided by monthly net burn.'
      }
    ]
  },
  {
    slug: 'ecommerce-margin-calculator',
    title: 'E-Commerce Landed Cost, COGS & Break-Even ROAS Calculator',
    shortTitle: 'E-Commerce Margin Calculator',
    category: 'Finance',
    description:
      'Calculate ecommerce landed COGS, shipping, payment fees, net contribution margin, and break-even ROAS per SKU accurately.',
    metaTitle: 'Ecommerce Landed Cost & Break-Even ROAS Tool | KadroKit',
    metaDescription:
      'Calculate ecommerce landed COGS, shipping, payment fees, net contribution margin, and break-even ROAS per SKU accurately. Free online tool by KadroKit.',
    ctaLabel: 'E-Commerce COGS & Profit Command ($24)',
    ctaHref: 'https://kadrokit.gumroad.com/l/ecommerce-profit-command',
    ctaPackSlug: 'ecommerce-profit-command',
    howItWorks: [
      'Enter retail selling price, unit manufacturing cost, inbound freight/duties, fulfillment & packaging, and payment/platform fee percentages.',
      'Optionally add your target ad CPA or test ad spend to inspect net contribution profit per order.',
      'See exact Gross Margin %, Break-Even ROAS (1 / Margin %), and Maximum Allowable CPA.'
    ],
    faqs: [
      {
        q: 'What costs belong in true landed COGS beyond factory unit price?',
        a: 'Include unit manufacturing cost, inbound freight, customs duties/tariffs, packaging inserts, 3PL pick-and-pack fees, outbound shipping subsidy, and payment processing fees (~2.9% + $0.30).'
      },
      {
        q: 'How is break-even ROAS calculated?',
        a: 'Break-even ROAS equals 1 / Contribution Margin % (or Selling Price / Pre-Ad Contribution Profit). For example, a 40% contribution margin means a 2.50x break-even ROAS.'
      },
      {
        q: 'Why can a store with a "good" 3x ROAS still lose money?',
        a: 'If returns, discounts, payment fees, and fulfillment costs compress contribution margin below 33%, a 3.0x ROAS leaves negative net cash per order.'
      }
    ]
  },
  {
    slug: 'csv-json-cleaner',
    title: 'CSV / JSON Cleaner & Schema Formatter for No-Code Imports',
    shortTitle: 'CSV / JSON Cleaner',
    category: 'Data',
    description:
      'Clean messy CSV and JSON files, trim whitespace, normalize headers, deduplicate rows, and export clean schemas for Notion and n8n.',
    metaTitle: 'CSV & JSON Cleaner & Schema Formatter Online | KadroKit',
    metaDescription:
      'Clean messy CSV and JSON files, trim whitespace, normalize headers, deduplicate rows, and export clean schemas for Notion and n8n. Free by KadroKit.',
    ctaLabel: 'Explore n8n Pro Ops Packs ($29–$39)',
    ctaHref: 'https://kadrokit.gumroad.com/l/n8n-growth-ops-pack',
    ctaPackSlug: 'n8n-growth-ops-pack',
    showN8nAffiliate: true,
    howItWorks: [
      'Paste raw CSV text or a JSON array of objects, or load the built-in messy CRM export sample.',
      'Toggle cleaning transforms: trim whitespace, drop blank rows, deduplicate records, and normalize headers to snake_case, camelCase, or Title Case.',
      'Convert between CSV and JSON in real time and copy or download the sanitized output file.'
    ],
    faqs: [
      {
        q: 'Why do Notion and n8n imports fail on raw CSV exports?',
        a: 'Common culprits include BOM characters, trailing spaces, inconsistent column casing, empty rows, or mismatched delimiters. Normalizing headers and trimming values prevents broken mappings.'
      },
      {
        q: 'Does this tool upload my CSV or JSON data to any backend?',
        a: 'No. All parsing, deduplication, header normalization (snake_case / camelCase / Title Case), and CSV/JSON conversions happen locally inside your browser.'
      },
      {
        q: 'Can I convert between CSV and JSON arrays for n8n testing?',
        a: 'Yes. You can paste either CSV or a JSON array of objects, clean and deduplicate fields, and export directly to clean CSV or formatted JSON.'
      }
    ]
  },
  {
    slug: 'markdown-to-notion',
    title: 'SOP & Checklist Markdown-to-Notion Block Formatter',
    shortTitle: 'Markdown to Notion',
    category: 'Notion',
    description:
      'Convert SOP Markdown docs into clean Notion-ready checklists, callouts, toggles, and code blocks in seconds.',
    metaTitle: 'Free Markdown to Notion SOP & Block Formatter | KadroKit',
    metaDescription:
      'Convert SOP Markdown docs into clean Notion-ready checklists, callouts, toggles, and code blocks in seconds. Zero sign-up browser tool by KadroKit.',
    ctaLabel: 'Freelance & Agency Client Portal OS ($24)',
    ctaHref: 'https://kadrokit.gumroad.com/l/freelance-agency-os',
    ctaPackSlug: 'freelance-agency-os',
    howItWorks: [
      'Paste raw Markdown, meeting notes, or AI-generated SOP text into the input panel.',
      'Choose formatting rules: convert [ ] tasks to Notion to-dos, wrap warnings as Notion callout blocks, normalize heading hierarchy, and add an SOP metadata header.',
      'Copy the Notion-optimized Markdown or download a .md file ready for Notion Import or direct paste.'
    ],
    faqs: [
      {
        q: 'Why does pasting raw AI Markdown into Notion sometimes break formatting?',
        a: 'Extra nested indentation, HTML tags, non-standard task lists, and mixed callout syntax often render as plain text in Notion. Cleaning and normalizing blocks first ensures clean checklists, headings, and code fences.'
      },
      {
        q: 'Which Notion block types work best when converting SOPs?',
        a: 'Structured H2/H3 sections, [ ] to-do checklists, > quote/callout blocks, fenced code blocks with language tags, and concise bulleted steps paste most reliably into Notion.'
      },
      {
        q: 'Can I copy formatted rich text or clean Markdown for Notion?',
        a: 'Yes. You can inspect the Notion-styled block preview and copy normalized Notion Markdown or download a clean .md file in one click.'
      }
    ]
  }
];

export const WIDGETS: WidgetItem[] = [
  {
    slug: 'progress',
    title: 'Year / Quarter / Custom Goal Progress Bar Widget',
    shortTitle: 'Goal Progress Bar',
    description:
      'Embed a live year, quarter, month, week, or custom goal progress bar in Notion with dark/light mode and custom accents.',
    metaTitle: 'Free Notion Progress Bar Widget (Dark/Light) | KadroKit',
    metaDescription:
      'Embed a live year, quarter, month, or custom goal progress bar in Notion. Supports dark/light mode, custom accent colors, and ?embed=1 by KadroKit.',
    defaultTitle: '2026 Execution Progress',
    defaultParams: 'theme=dark&accent=22D3EE&mode=year&embed=1',
    faqs: [
      {
        q: 'How do I embed the KadroKit Progress Bar inside Notion?',
        a: 'Configure your mode (Year, Quarter, Month, Week, or Custom Dates), theme, and accent color, copy the generated ?embed=1 URL, type /embed in Notion, and paste the link.'
      },
      {
        q: 'Does this Notion progress widget match Notion Dark Mode?',
        a: 'Yes. Pass theme=dark (Slate #0F172A / #020617 palette) or theme=light in the URL parameters so it blends cleanly with your workspace theme.'
      },
      {
        q: 'Do I need an account or third-party login to use it?',
        a: 'No. All configuration lives directly in the URL query parameters (theme, accent, title, mode, start, end), so it loads fast with zero sign-up.'
      }
    ]
  },
  {
    slug: 'pomodoro',
    title: 'Focus Pomodoro Timer & Session Counter Widget',
    shortTitle: 'Focus Pomodoro Timer',
    description:
      'Embed a minimalist Pomodoro focus timer and session counter inside Notion with customizable durations and zero login.',
    metaTitle: 'Free Notion Pomodoro Focus Timer Widget Embed | KadroKit',
    metaDescription:
      'Embed a minimalist Pomodoro focus timer and session counter inside Notion. Customizable dark/light theme, accent color, and zero login by KadroKit.',
    defaultTitle: 'Deep Work Sprint',
    defaultParams: 'theme=dark&accent=22D3EE&work=25&break=5&embed=1',
    faqs: [
      {
        q: 'Can I customize focus and break intervals in the Notion Pomodoro widget?',
        a: 'Yes. Choose standard 25/5, deep-work 50/10, or custom durations in the configurator and embed the generated URL directly on your Notion dashboard.'
      },
      {
        q: 'Does the session counter persist if I reload my Notion page?',
        a: 'Yes. Completed focus sessions are saved locally in browser storage (localStorage) per widget instance without requiring any account.'
      },
      {
        q: 'Will it alert me when a focus block ends?',
        a: 'Yes. You can toggle an optional soft Web Audio chime inside the widget so you never miss a break or next sprint.'
      }
    ]
  },
  {
    slug: 'world-clock',
    title: 'Multi-Timezone Remote Team Clock Widget',
    shortTitle: 'Remote World Clock',
    description:
      'Track remote team timezones inside Notion with an embeddable multi-city world clock widget supporting dark/light themes.',
    metaTitle: 'Free Notion World Clock Multi-Timezone Widget | KadroKit',
    metaDescription:
      'Track remote team timezones inside Notion with an embeddable multi-city world clock widget. Supports dark/light mode and custom accents by KadroKit.',
    defaultTitle: 'Global Ops Clock',
    defaultParams: 'theme=dark&accent=22D3EE&zones=America/New_York,Europe/London,Asia/Singapore&embed=1',
    faqs: [
      {
        q: 'How many timezones can I display in the Notion World Clock widget?',
        a: 'You can add or remove multiple IANA timezones (such as New York, London, Berlin, Singapore, and Tokyo) via URL parameters or directly inside the widget.'
      },
      {
        q: 'Does it handle Daylight Saving Time automatically?',
        a: 'Yes. The widget uses standard browser Intl.DateTimeFormat IANA timezone rules, so DST shifts update automatically with zero manual adjustment.'
      },
      {
        q: 'Can I switch between 12-hour and 24-hour time formats?',
        a: 'Yes. Toggle 12h/24h display directly inside the widget or via URL parameters before copying your ?embed=1 Notion link.'
      }
    ]
  },
  {
    slug: 'countdown',
    title: 'Launch & Milestone Countdown Widget',
    shortTitle: 'Launch Countdown',
    description:
      'Add a sleek launch, sprint, or milestone countdown widget to any Notion page with customizable theme, accent hex, and target date.',
    metaTitle: 'Free Notion Launch & Milestone Countdown Widget | KadroKit',
    metaDescription:
      'Add a sleek launch, exam, or milestone countdown widget to any Notion page. Customize theme, accent hex, and target date with ?embed=1 by KadroKit.',
    defaultTitle: 'Wave 1 Launch Window',
    defaultParams: 'theme=dark&accent=34D399&date=2026-12-31&embed=1',
    faqs: [
      {
        q: 'How do I set a specific launch date and title for the Notion Countdown widget?',
        a: 'Pick your target ISO date and label in the KadroKit widget configurator—your settings are encoded into URL parameters (date, title, theme, accent, embed=1) ready for /embed.'
      },
      {
        q: 'What happens when the countdown reaches zero?',
        a: 'The timer cleanly transitions into a completed milestone badge (Milestone Reached / 00d 00h 00m 00s) instead of showing negative numbers.'
      },
      {
        q: 'Can I embed multiple countdowns on the same Notion workspace?',
        a: 'Yes. Each /embed URL stores its own parameters independently, so you can track Q4 OKRs, product launches, and client deadlines side by side.'
      }
    ]
  }
];

export const PRO_PACKS: PackItem[] = [
  {
    slug: 'freelance-agency-os',
    name: 'Freelance & Agency Client Portal OS + Finance Workbook',
    price: '$24',
    isFree: false,
    category: 'Notion OS',
    tagline: 'Look like a $10k/mo agency from day one with client portals, retainers, and quarterly tax tracking.',
    highlights: [
      '4 linked Notion databases (Clients, Projects, Deliverables, Invoices)',
      'Formula-driven Freelance Finance & Tax Split .xlsx workbook',
      'Client onboarding SOPs + pre-configured KadroKit widget embeds'
    ],
    gumroadUrl: 'https://kadrokit.gumroad.com/l/freelance-agency-os'
  },
  {
    slug: 'indie-saas-launch-os',
    name: 'Indie SaaS Launch & MRR Operating System + Runway Model',
    price: '$29',
    isFree: false,
    category: 'Notion OS',
    tagline: 'Ship faster from MVP backlog to MRR milestones with an automated SaaS unit economics runway workbook.',
    highlights: [
      'Roadmap, Bug Triage, Launch Checklist, and Churn Feedback Notion DBs',
      'SaaS Unit Economics & 24-Month Runway .xlsx model',
      'Go-to-market launch sequence & metrics dashboard'
    ],
    gumroadUrl: 'https://kadrokit.gumroad.com/l/indie-saas-launch-os'
  },
  {
    slug: 'job-search-interview-crm',
    name: 'Job Search & Technical Interview CRM + Follow-up Engine',
    price: '$15',
    isFree: false,
    category: 'Notion OS',
    tagline: 'Structured pipeline for applications, technical prep, recruiter contacts, and offer comparisons.',
    highlights: [
      'Pipeline Kanban + Interview Loop tracker + Company Research DB',
      'Follow-up cadence formulas & STAR story bank',
      'Compensation comparison & offer evaluation matrix'
    ],
    gumroadUrl: 'https://kadrokit.gumroad.com/l/job-search-interview-crm'
  },
  {
    slug: 'ecommerce-profit-command',
    name: 'E-Commerce COGS & Profit Command Center + Excel Workbook',
    price: '$24',
    isFree: false,
    category: 'Notion OS',
    tagline: 'Control landed SKU margins, ad ROAS thresholds, and supplier inventory in one system.',
    highlights: [
      'SKU Catalog, Suppliers, Ad Campaigns, and Fulfillment Ops Notion DBs',
      'Formula-driven E-Commerce COGS & ROAS .xlsx command workbook',
      'Break-even CPA & inventory reorder alert formulas'
    ],
    gumroadUrl: 'https://kadrokit.gumroad.com/l/ecommerce-profit-command'
  },
  {
    slug: 'n8n-sales-ops-pack',
    name: 'n8n AI Sales Ops Pack (8 Production Workflows)',
    price: '$39',
    isFree: false,
    category: 'n8n Pack',
    tagline: 'Automate lead enrichment, AI qualification, CRM routing, and Slack/Notion deal alerts.',
    highlights: [
      '8 import-ready n8n workflow JSONs with sticky-note setup docs',
      'AI lead scoring, calendar follow-up & HubSpot/Notion sync',
      'Sample webhook payloads & error-handler branches included'
    ],
    gumroadUrl: 'https://kadrokit.gumroad.com/l/n8n-sales-ops-pack'
  },
  {
    slug: 'n8n-finance-ops-pack',
    name: 'n8n Finance & Bookkeeping Ops Pack (6 Workflows)',
    price: '$29',
    isFree: false,
    category: 'n8n Pack',
    tagline: 'Automate invoice OCR parsing, Stripe reconciliation, expense tagging, and weekly P&L digests.',
    highlights: [
      '6 production n8n JSON workflows for solo founders & finance ops',
      'Stripe payout digest, receipt extraction & overdue invoice nudges',
      'Clean schema mapping to Google Sheets & Notion'
    ],
    gumroadUrl: 'https://kadrokit.gumroad.com/l/n8n-finance-ops-pack'
  },
  {
    slug: 'n8n-growth-ops-pack',
    name: 'n8n Growth & Competitive Intel Ops Pack (6 Workflows)',
    price: '$39',
    isFree: false,
    category: 'n8n Pack',
    tagline: 'Monitor competitor pricing, changelog updates, SEO mentions, and content distribution on autopilot.',
    highlights: [
      '6 import-ready n8n growth & monitoring JSON workflows',
      'Competitor diff alerts, GitHub/RSS digests & social repurposing',
      'Built-in rate limiting & Slack/Email notification templates'
    ],
    gumroadUrl: 'https://kadrokit.gumroad.com/l/n8n-growth-ops-pack'
  }
];

export const FREE_LEAD_MAGNETS: PackItem[] = [
  {
    slug: 'freelance-portal-lite',
    name: 'Freelance Client Tracker Lite (Notion)',
    price: '$0+',
    isFree: true,
    category: 'Notion Lite',
    tagline: 'Clean starter Notion database for tracking active clients, deliverables, and invoice status.',
    highlights: [
      'Ready-to-duplicate Notion Client & Task starter view',
      'Sample CSV data for instant onboarding',
      'Direct upgrade path to Freelance & Agency OS'
    ],
    gumroadUrl: 'https://kadrokit.gumroad.com/l/freelance-portal-lite'
  },
  {
    slug: 'saas-launch-lite',
    name: 'Indie SaaS Launch Checklist Lite (Notion)',
    price: '$0+',
    isFree: true,
    category: 'Notion Lite',
    tagline: 'Essential pre-launch checklist covering domain, auth, billing, SEO, and launch day ops.',
    highlights: [
      '30+ launch readiness tasks grouped by function',
      'Built-in countdown widget embed preset',
      'CSV import template included'
    ],
    gumroadUrl: 'https://kadrokit.gumroad.com/l/saas-launch-lite'
  },
  {
    slug: 'job-crm-lite',
    name: 'Job Application Tracker Lite (Notion)',
    price: '$0+',
    isFree: true,
    category: 'Notion Lite',
    tagline: 'Minimalist Notion pipeline for applications, interview dates, and recruiter notes.',
    highlights: [
      'Status Kanban board from Applied to Offer',
      'Next follow-up date tracking',
      'Sample roles CSV included'
    ],
    gumroadUrl: 'https://kadrokit.gumroad.com/l/job-crm-lite'
  },
  {
    slug: 'ecommerce-cogs-lite',
    name: 'E-Commerce SKU Margin Lite (Notion)',
    price: '$0+',
    isFree: true,
    category: 'Notion Lite',
    tagline: 'Quick Notion SKU margin table to audit unit cost, platform fees, and break-even ROAS.',
    highlights: [
      'Pre-built Notion formula for gross margin %',
      'Sample SKU catalog CSV for rapid testing',
      'Pairs with our free online E-Commerce Margin Calculator'
    ],
    gumroadUrl: 'https://kadrokit.gumroad.com/l/ecommerce-cogs-lite'
  }
];

export const FREE_N8N_WORKFLOWS = [
  {
    file: 'free-01-lead-intake-triage.json',
    title: 'AI Lead Intake & Slack/Email Triage'
  },
  {
    file: 'free-02-invoice-ocr-sheets.json',
    title: 'Automated Invoice Intake to Google Sheets'
  },
  {
    file: 'free-03-competitor-price-monitor.json',
    title: 'Competitor Pricing & Page Change Alert'
  },
  {
    file: 'free-04-github-issue-to-notion.json',
    title: 'GitHub Issue Sync to Notion Task Database'
  },
  {
    file: 'free-05-weekly-stripe-kpis-digest.json',
    title: 'Weekly Stripe Revenue KPI Digest'
  }
];
