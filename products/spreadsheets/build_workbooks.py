"""KadroKit Wave 1 — Formula-Driven Financial & Ops Workbook Generator."""

from pathlib import Path
import openpyxl
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

OUT_DIR = Path(__file__).resolve().parent

# KadroKit Brand Styling Tokens
FILL_HEADER = PatternFill("solid", fgColor="0F172A")       # Slate 900
FILL_SUBHDR = PatternFill("solid", fgColor="1E293B")       # Slate 800
FILL_ACCENT = PatternFill("solid", fgColor="0E7490")       # Cyan 700
FILL_TOTAL = PatternFill("solid", fgColor="ECFDF5")        # Emerald 50
FILL_ZEBRA = PatternFill("solid", fgColor="F8FAFC")        # Slate 50
FILL_INPUT = PatternFill("solid", fgColor="ECFEFF")        # Cyan 50 (editable assumptions)
FILL_CARD = PatternFill("solid", fgColor="F1F5F9")         # Slate 100

FONT_TITLE = Font(name="Calibri", size=16, bold=True, color="F8FAFC")
FONT_SUBTITLE = Font(name="Calibri", size=10, italic=True, color="22D3EE")
FONT_HDR = Font(name="Calibri", size=11, bold=True, color="F8FAFC")
FONT_SEC = Font(name="Calibri", size=11, bold=True, color="0F172A")
FONT_BODY = Font(name="Calibri", size=10, color="0F172A")
FONT_INPUT = Font(name="Calibri", size=10, bold=True, color="0E7490")
FONT_TOTAL = Font(name="Calibri", size=10, bold=True, color="065F46")
FONT_KPI_VAL = Font(name="Calibri", size=14, bold=True, color="0F172A")

THIN_SIDE = Side(border_style="thin", color="CBD5E1")
MED_BOTTOM = Side(border_style="medium", color="0F172A")
BORDER_CELL = Border(left=THIN_SIDE, right=THIN_SIDE, top=THIN_SIDE, bottom=THIN_SIDE)
BORDER_TOTAL = Border(top=THIN_SIDE, bottom=MED_BOTTOM, left=THIN_SIDE, right=THIN_SIDE)

FMT_USD = "$#,##0.00;($#,##0.00);\"-\""
FMT_USD0 = "$#,##0;($#,##0);\"-\""
FMT_PCT = "0.0%"
FMT_NUM = "#,##0"
FMT_DEC = "0.00"


def style_banner(ws, max_col: int, title: str, subtitle: str):
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=max_col)
    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=max_col)
    c1 = ws.cell(row=1, column=1, value=title)
    c1.font = FONT_TITLE
    c1.fill = FILL_HEADER
    c1.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    c2 = ws.cell(row=2, column=1, value=subtitle)
    c2.font = FONT_SUBTITLE
    c2.fill = FILL_SUBHDR
    c2.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.row_dimensions[1].height = 30
    ws.row_dimensions[2].height = 20
    ws.views.sheetView[0].showGridLines = True


def style_table_header(ws, row: int, headers: list):
    ws.row_dimensions[row].height = 24
    for col_idx, text in enumerate(headers, start=1):
        c = ws.cell(row=row, column=col_idx, value=text)
        c.font = FONT_HDR
        c.fill = FILL_SUBHDR
        c.alignment = Alignment(horizontal="center" if col_idx > 1 else "left", vertical="center", wrap_text=True)
        c.border = BORDER_CELL


def apply_row_style(ws, row: int, col_count: int, zebra: bool = False, is_total: bool = False):
    ws.row_dimensions[row].height = 20
    for col_idx in range(1, col_count + 1):
        c = ws.cell(row=row, column=col_idx)
        if is_total:
            c.font = FONT_TOTAL
            c.fill = FILL_TOTAL
            c.border = BORDER_TOTAL
        else:
            c.font = FONT_BODY
            if zebra:
                c.fill = FILL_ZEBRA
            c.border = BORDER_CELL


def set_widths(ws, widths: dict):
    for col_idx, width in widths.items():
        ws.column_dimensions[get_column_letter(col_idx)].width = width


# ---------------------------------------------------------------------------
# 1. KadroKit-Freelance-Finance-Tax-OS.xlsx
# ---------------------------------------------------------------------------
def build_freelance_workbook():
    wb = openpyxl.Workbook()
    ws_dash = wb.active
    ws_dash.title = "Dashboard"
    ws_inc = wb.create_sheet("Income & Retainers")
    ws_exp = wb.create_sheet("Expenses")
    ws_tax = wb.create_sheet("Tax & Profit Split")

    # --- Tab 2: Income & Retainers ---
    style_banner(
        ws_inc,
        8,
        "KadroKit Freelance Finance & Tax OS — Income & Retainers",
        "Log client invoices & monthly retainers. Paid invoices automatically roll into Dashboard & Tax Reserve.",
    )
    inc_headers = ["Date", "Client", "Engagement Type", "Invoice #", "Hours", "Gross Amount", "Payment Status", "Paid Revenue"]
    style_table_header(ws_inc, 4, inc_headers)

    inc_rows = [
        ("2026-01-15", "Northstar Labs", "Retainer", "INV-1001", 32, 4800, "Paid"),
        ("2026-01-28", "Veloce SaaS", "Project", "INV-1002", 24, 3600, "Paid"),
        ("2026-02-12", "Northstar Labs", "Retainer", "INV-1003", 32, 4800, "Paid"),
        ("2026-02-22", "Apex Commerce", "Audit", "INV-1004", 18, 2900, "Paid"),
        ("2026-03-10", "Northstar Labs", "Retainer", "INV-1005", 32, 4800, "Paid"),
        ("2026-03-19", "Lumen AI", "Project", "INV-1006", 40, 6400, "Paid"),
        ("2026-03-29", "Kestrel Media", "Retainer", "INV-1007", 20, 3000, "Pending"),
        ("2026-04-05", "Brightline Ops", "Project", "INV-1008", 28, 4200, "Paid"),
    ]
    start_r = 5
    for idx, row_data in enumerate(inc_rows):
        r = start_r + idx
        for c_i, val in enumerate(row_data, start=1):
            ws_inc.cell(row=r, column=c_i, value=val)
        ws_inc.cell(row=r, column=8, value=f'=IF(G{r}="Paid",F{r},0)')
        apply_row_style(ws_inc, r, 8, zebra=(idx % 2 == 1))
        ws_inc.cell(row=r, column=5).number_format = FMT_NUM
        ws_inc.cell(row=r, column=6).number_format = FMT_USD
        ws_inc.cell(row=r, column=8).number_format = FMT_USD
    end_r = start_r + len(inc_rows) - 1
    tot_r = end_r + 1
    ws_inc.cell(row=tot_r, column=1, value="TOTAL")
    ws_inc.cell(row=tot_r, column=5, value=f"=SUM(E{start_r}:E{end_r})")
    ws_inc.cell(row=tot_r, column=6, value=f"=SUM(F{start_r}:F{end_r})")
    ws_inc.cell(row=tot_r, column=8, value=f"=SUM(H{start_r}:H{end_r})")
    apply_row_style(ws_inc, tot_r, 8, is_total=True)
    ws_inc.cell(row=tot_r, column=5).number_format = FMT_NUM
    ws_inc.cell(row=tot_r, column=6).number_format = FMT_USD
    ws_inc.cell(row=tot_r, column=8).number_format = FMT_USD
    ws_inc.freeze_panes = "A5"
    set_widths(ws_inc, {1: 14, 2: 22, 3: 18, 4: 13, 5: 10, 6: 16, 7: 16, 8: 16})

    # --- Tab 3: Expenses ---
    style_banner(
        ws_exp,
        7,
        "KadroKit Freelance Finance & Tax OS — Operating Expenses",
        "Track deductible software, contractor, hardware, and marketing expenses.",
    )
    exp_headers = ["Date", "Vendor", "Category", "Description", "Amount", "Deductible %", "Deductible Amount"]
    style_table_header(ws_exp, 4, exp_headers)

    exp_rows = [
        ("2026-01-04", "n8n Cloud", "Software", "Automation hosting plan", 50, 1.0),
        ("2026-01-12", "Figma", "Software", "Design seat", 15, 1.0),
        ("2026-01-20", "Alex Rivera", "Contractors", "Frontend sprint support", 850, 1.0),
        ("2026-02-05", "Notion", "Software", "Workspace Plus", 12, 1.0),
        ("2026-02-18", "Apple", "Hardware", "External 4K studio monitor", 699, 1.0),
        ("2026-03-03", "LinkedIn Ads", "Marketing", "Lead gen test campaign", 320, 1.0),
        ("2026-03-14", "CoWork Hub", "Office", "Monthly hotdesk pass", 240, 1.0),
        ("2026-04-02", "OpenAI API", "Software", "Client workflow token usage", 65, 1.0),
    ]
    for idx, row_data in enumerate(exp_rows):
        r = start_r + idx
        for c_i, val in enumerate(row_data, start=1):
            ws_exp.cell(row=r, column=c_i, value=val)
        ws_exp.cell(row=r, column=7, value=f"=E{r}*F{r}")
        apply_row_style(ws_exp, r, 7, zebra=(idx % 2 == 1))
        ws_exp.cell(row=r, column=5).number_format = FMT_USD
        ws_exp.cell(row=r, column=6).number_format = FMT_PCT
        ws_exp.cell(row=r, column=7).number_format = FMT_USD
    exp_end = start_r + len(exp_rows) - 1
    exp_tot = exp_end + 1
    ws_exp.cell(row=exp_tot, column=1, value="TOTAL")
    ws_exp.cell(row=exp_tot, column=5, value=f"=SUM(E{start_r}:E{exp_end})")
    ws_exp.cell(row=exp_tot, column=7, value=f"=SUM(G{start_r}:G{exp_end})")
    apply_row_style(ws_exp, exp_tot, 7, is_total=True)
    ws_exp.cell(row=exp_tot, column=5).number_format = FMT_USD
    ws_exp.cell(row=exp_tot, column=7).number_format = FMT_USD
    ws_exp.freeze_panes = "A5"
    set_widths(ws_exp, {1: 14, 2: 18, 3: 16, 4: 30, 5: 14, 6: 14, 7: 18})

    # --- Tab 4: Tax & Profit Split ---
    style_banner(
        ws_tax,
        4,
        "KadroKit Freelance Finance & Tax OS — Tax Vault & Profit-First Split",
        "Adjust highlighted cyan percentages to match your jurisdiction. All amounts update live.",
    )
    style_table_header(ws_tax, 4, ["Allocation Bucket", "Target %", "Calculated Amount", "Notes"])
    tax_rows = [
        ("Collected Gross Revenue", None, f"='Income & Retainers'!H{tot_r}", "Paid invoices only"),
        ("Deductible Operating Expenses", None, f"='Expenses'!G{exp_tot}", "100% business-deductible total"),
        ("Net Pre-Tax Profit", None, "=C5-C6", "Taxable operating profit"),
        ("Federal + Self-Employment Tax Reserve", 0.25, "=IF(C7>0,C7*B8,0)", "Transfer immediately to Tax Vault"),
        ("State / Local Tax Reserve", 0.05, "=IF(C7>0,C7*B9,0)", "Adjust for your state rate"),
        ("Owner Draw / Personal Compensation", 0.55, "=IF(C7>0,C7*B10,0)", "Bi-weekly owner salary transfer"),
        ("Retained Business Buffer (OpEx)", 0.15, "=IF(C7>0,C7*B11,0)", "3-month runway reserve"),
    ]
    for idx, (label, pct, formula, note) in enumerate(tax_rows):
        r = 5 + idx
        ws_tax.cell(row=r, column=1, value=label)
        c_pct = ws_tax.cell(row=r, column=2, value=pct if pct is not None else "")
        ws_tax.cell(row=r, column=3, value=formula)
        ws_tax.cell(row=r, column=4, value=note)
        apply_row_style(ws_tax, r, 4, zebra=(idx % 2 == 1), is_total=(idx == 2))
        if pct is not None:
            c_pct.number_format = FMT_PCT
            c_pct.fill = FILL_INPUT
            c_pct.font = FONT_INPUT
        ws_tax.cell(row=r, column=3).number_format = FMT_USD
    ws_tax.cell(row=12, column=1, value="Allocation Check (Must Equal 100%)")
    ws_tax.cell(row=12, column=2, value="=SUM(B8:B11)")
    ws_tax.cell(row=12, column=3, value="=SUM(C8:C11)")
    ws_tax.cell(row=12, column=4, value='=IF(ROUND(B12,4)=1,"Balanced (100%)","Check Allocation %")')
    apply_row_style(ws_tax, 12, 4, is_total=True)
    ws_tax.cell(row=12, column=2).number_format = FMT_PCT
    ws_tax.cell(row=12, column=3).number_format = FMT_USD
    set_widths(ws_tax, {1: 38, 2: 14, 3: 20, 4: 36})

    # --- Tab 1: Dashboard ---
    style_banner(
        ws_dash,
        5,
        "KadroKit Freelance Finance & Tax OS — Executive Dashboard",
        "Live summary driven by Income & Retainers, Expenses, and Tax & Profit Split tabs.",
    )
    style_table_header(ws_dash, 4, ["Executive KPI", "Value", "Benchmark / Formula Context", "Revenue By Category", "Amount"])
    kpis = [
        ("Collected Revenue", f"='Income & Retainers'!H{tot_r}", FMT_USD, "Paid invoices to date", "Retainer Revenue", f"=SUMIFS('Income & Retainers'!H5:H{end_r},'Income & Retainers'!C5:C{end_r},\"Retainer\")"),
        ("Pending Receivables", f"='Income & Retainers'!F{tot_r}-'Income & Retainers'!H{tot_r}", FMT_USD, "Awaiting client payment", "Project Revenue", f"=SUMIFS('Income & Retainers'!H5:H{end_r},'Income & Retainers'!C5:C{end_r},\"Project\")"),
        ("Total Operating Expenses", f"='Expenses'!E{exp_tot}", FMT_USD, "All logged expenses", "Audit Revenue", f"=SUMIFS('Income & Retainers'!H5:H{end_r},'Income & Retainers'!C5:C{end_r},\"Audit\")"),
        ("Net Pre-Tax Profit", "='Tax & Profit Split'!C7", FMT_USD, "Collected minus deductibles", "Software Expenses", f"=SUMIFS('Expenses'!E5:E{exp_end},'Expenses'!C5:C{exp_end},\"Software\")"),
        ("Net Profit Margin", "=IFERROR(B8/B5,0)", FMT_PCT, "Target >= 70% for solo ops", "Contractor Expenses", f"=SUMIFS('Expenses'!E5:E{exp_end},'Expenses'!C5:C{exp_end},\"Contractors\")"),
        ("Effective Hourly Rate", f"=IFERROR(B5/'Income & Retainers'!E{tot_r},0)", FMT_USD, "Collected / Total billed hours", "Total Tax Reserve Due", "='Tax & Profit Split'!C8+'Tax & Profit Split'!C9"),
        ("Recommended Owner Draw", "='Tax & Profit Split'!C10", FMT_USD, "Safe after-tax owner pay", "Retained Cash Buffer", "='Tax & Profit Split'!C11"),
    ]
    for idx, (k_lbl, k_form, k_fmt, k_note, b_lbl, b_form) in enumerate(kpis):
        r = 5 + idx
        ws_dash.cell(row=r, column=1, value=k_lbl)
        c_val = ws_dash.cell(row=r, column=2, value=k_form)
        ws_dash.cell(row=r, column=3, value=k_note)
        ws_dash.cell(row=r, column=4, value=b_lbl)
        c_bval = ws_dash.cell(row=r, column=5, value=b_form)
        apply_row_style(ws_dash, r, 5, zebra=(idx % 2 == 1))
        c_val.font = FONT_KPI_VAL
        c_val.number_format = k_fmt
        c_bval.number_format = FMT_USD
    set_widths(ws_dash, {1: 28, 2: 18, 3: 32, 4: 26, 5: 18})

    wb.save(OUT_DIR / "KadroKit-Freelance-Finance-Tax-OS.xlsx")


# ---------------------------------------------------------------------------
# 2. KadroKit-Ecommerce-COGS-Profit-Command.xlsx
# ---------------------------------------------------------------------------
def build_ecommerce_workbook():
    wb = openpyxl.Workbook()
    ws_pnl = wb.active
    ws_pnl.title = "Executive P&L"
    ws_sku = wb.create_sheet("SKU Landed Cost & Margin")
    ws_ads = wb.create_sheet("Ad Spend & ROAS")

    # --- Tab 2: SKU Landed Cost & Margin ---
    style_banner(
        ws_sku,
        10,
        "KadroKit E-Commerce Profit Command — SKU Landed Cost & Margin",
        "Enter unit costs in cyan-shaded columns; landed cost, contribution margin, and break-even ROAS calculate automatically.",
    )
    sku_headers = [
        "SKU", "Product Name", "Retail Price", "Unit Mfg Cost", "Inbound Freight",
        "Pick/Pack & 3PL", "Payment Fee %", "Total Landed Cost", "Contribution Margin $", "Break-Even ROAS"
    ]
    style_table_header(ws_sku, 4, sku_headers)
    skus = [
        ("KK-001", "Ergo Desk Mat XL", 48.0, 9.50, 2.20, 4.10, 0.032),
        ("KK-002", "Modular Cable Tray", 64.0, 14.00, 3.10, 4.80, 0.032),
        ("KK-003", "MagSafe Aluminum Stand", 39.0, 7.20, 1.50, 3.80, 0.032),
        ("KK-004", "Mechanical Keycap Kit", 55.0, 11.40, 1.80, 3.90, 0.032),
        ("KK-005", "USB-C Studio Hub Pro", 89.0, 23.00, 2.50, 4.50, 0.032),
        ("KK-006", "Acoustic Felt Monitor Riser", 119.0, 31.00, 6.40, 7.20, 0.032),
    ]
    for idx, (sku, name, price, mfg, frt, ppl, fee) in enumerate(skus):
        r = 5 + idx
        ws_sku.cell(row=r, column=1, value=sku)
        ws_sku.cell(row=r, column=2, value=name)
        ws_sku.cell(row=r, column=3, value=price)
        ws_sku.cell(row=r, column=4, value=mfg)
        ws_sku.cell(row=r, column=5, value=frt)
        ws_sku.cell(row=r, column=6, value=ppl)
        ws_sku.cell(row=r, column=7, value=fee)
        ws_sku.cell(row=r, column=8, value=f"=D{r}+E{r}+F{r}+(C{r}*G{r})")
        ws_sku.cell(row=r, column=9, value=f"=C{r}-H{r}")
        ws_sku.cell(row=r, column=10, value=f"=IFERROR(C{r}/I{r},0)")
        apply_row_style(ws_sku, r, 10, zebra=(idx % 2 == 1))
        for col in (3, 4, 5, 6, 8, 9):
            ws_sku.cell(row=r, column=col).number_format = FMT_USD
        ws_sku.cell(row=r, column=7).number_format = FMT_PCT
        ws_sku.cell(row=r, column=10).number_format = FMT_DEC
    sku_end = 5 + len(skus) - 1
    sku_tot = sku_end + 1
    ws_sku.cell(row=sku_tot, column=1, value="AVERAGE / SUMMARY")
    ws_sku.cell(row=sku_tot, column=3, value=f"=AVERAGE(C5:C{sku_end})")
    ws_sku.cell(row=sku_tot, column=8, value=f"=AVERAGE(H5:H{sku_end})")
    ws_sku.cell(row=sku_tot, column=9, value=f"=AVERAGE(I5:I{sku_end})")
    ws_sku.cell(row=sku_tot, column=10, value=f"=IFERROR(C{sku_tot}/I{sku_tot},0)")
    apply_row_style(ws_sku, sku_tot, 10, is_total=True)
    for col in (3, 8, 9):
        ws_sku.cell(row=sku_tot, column=col).number_format = FMT_USD
    ws_sku.cell(row=sku_tot, column=10).number_format = FMT_DEC
    ws_sku.freeze_panes = "A5"
    set_widths(ws_sku, {1: 11, 2: 26, 3: 13, 4: 14, 5: 15, 6: 15, 7: 14, 8: 17, 9: 20, 10: 16})

    # --- Tab 3: Ad Spend & ROAS ---
    style_banner(
        ws_ads,
        8,
        "KadroKit E-Commerce Profit Command — Ad Spend & ROAS Tracker",
        "Monthly channel spend, attributed revenue, orders, CPA, and blended ROAS.",
    )
    ad_headers = ["Month", "Channel", "Ad Spend", "Attributed Revenue", "Orders", "ROAS", "CPA", "Share of Spend"]
    style_table_header(ws_ads, 4, ad_headers)
    ad_rows = [
        ("2026-01", "Meta Ads", 6200, 19840, 295),
        ("2026-01", "Google Shopping", 4100, 16810, 240),
        ("2026-02", "Meta Ads", 6800, 21760, 320),
        ("2026-02", "Google Shopping", 4500, 18900, 268),
        ("2026-03", "Meta Ads", 7400, 24420, 355),
        ("2026-03", "Google Shopping", 5000, 21500, 302),
        ("2026-03", "TikTok Spark", 2100, 5670, 88),
    ]
    ad_end = 5 + len(ad_rows) - 1
    ad_tot = ad_end + 1
    for idx, (mo, ch, sp, rev, orders) in enumerate(ad_rows):
        r = 5 + idx
        ws_ads.cell(row=r, column=1, value=mo)
        ws_ads.cell(row=r, column=2, value=ch)
        ws_ads.cell(row=r, column=3, value=sp)
        ws_ads.cell(row=r, column=4, value=rev)
        ws_ads.cell(row=r, column=5, value=orders)
        ws_ads.cell(row=r, column=6, value=f"=IFERROR(D{r}/C{r},0)")
        ws_ads.cell(row=r, column=7, value=f"=IFERROR(C{r}/E{r},0)")
        ws_ads.cell(row=r, column=8, value=f"=IFERROR(C{r}/$C${ad_tot},0)")
        apply_row_style(ws_ads, r, 8, zebra=(idx % 2 == 1))
        for col in (3, 4, 7):
            ws_ads.cell(row=r, column=col).number_format = FMT_USD
        ws_ads.cell(row=r, column=5).number_format = FMT_NUM
        ws_ads.cell(row=r, column=6).number_format = FMT_DEC
        ws_ads.cell(row=r, column=8).number_format = FMT_PCT
    ws_ads.cell(row=ad_tot, column=1, value="TOTAL")
    ws_ads.cell(row=ad_tot, column=3, value=f"=SUM(C5:C{ad_end})")
    ws_ads.cell(row=ad_tot, column=4, value=f"=SUM(D5:D{ad_end})")
    ws_ads.cell(row=ad_tot, column=5, value=f"=SUM(E5:E{ad_end})")
    ws_ads.cell(row=ad_tot, column=6, value=f"=IFERROR(D{ad_tot}/C{ad_tot},0)")
    ws_ads.cell(row=ad_tot, column=7, value=f"=IFERROR(C{ad_tot}/E{ad_tot},0)")
    ws_ads.cell(row=ad_tot, column=8, value=f"=SUM(H5:H{ad_end})")
    apply_row_style(ws_ads, ad_tot, 8, is_total=True)
    for col in (3, 4, 7):
        ws_ads.cell(row=ad_tot, column=col).number_format = FMT_USD
    ws_ads.cell(row=ad_tot, column=5).number_format = FMT_NUM
    ws_ads.cell(row=ad_tot, column=6).number_format = FMT_DEC
    ws_ads.cell(row=ad_tot, column=8).number_format = FMT_PCT
    ws_ads.freeze_panes = "A5"
    set_widths(ws_ads, {1: 12, 2: 20, 3: 15, 4: 19, 5: 12, 6: 12, 7: 14, 8: 16})

    # --- Tab 1: Executive P&L ---
    style_banner(
        ws_pnl,
        4,
        "KadroKit E-Commerce Profit Command — Executive P&L",
        "Blended store unit economics combining SKU margins and paid acquisition performance.",
    )
    style_table_header(ws_pnl, 4, ["P&L Line Item", "Amount / Metric", "% of Revenue", "Notes"])
    pnl_rows = [
        ("Gross Attributed Revenue", f"='Ad Spend & ROAS'!D{ad_tot}", "=IFERROR(B5/B5,0)", FMT_USD, "Total tracked store revenue"),
        ("Refunds & Returns Allowance (4%)", "=B5*0.04", "=IFERROR(B6/B5,0)", FMT_USD, "Estimated 4% return rate"),
        ("Net Revenue", "=B5-B6", "=IFERROR(B7/B5,0)", FMT_USD, "Gross minus returns"),
        ("Estimated Landed COGS & Fulfillment", f"='Ad Spend & ROAS'!E{ad_tot}*'SKU Landed Cost & Margin'!H{sku_tot}", "=IFERROR(B8/B7,0)", FMT_USD, "Orders x Avg SKU Landed Cost"),
        ("Gross Profit (Before Ads)", "=B7-B8", "=IFERROR(B9/B7,0)", FMT_USD, "Contribution before marketing"),
        ("Total Paid Ad Spend", f"='Ad Spend & ROAS'!C{ad_tot}", "=IFERROR(B10/B7,0)", FMT_USD, "All paid channels combined"),
        ("Contribution Profit (Post-Ad)", "=B9-B10", "=IFERROR(B11/B7,0)", FMT_USD, "True cash contribution"),
        ("Fixed Store Overhead (Apps/Team)", 4500, "=IFERROR(B12/B7,0)", FMT_USD, "Editable fixed OpEx"),
        ("Net Operating Profit (EBITDA)", "=B11-B12", "=IFERROR(B13/B7,0)", FMT_USD, "Bottom-line profit"),
        ("Blended ROAS", f"='Ad Spend & ROAS'!F{ad_tot}", None, FMT_DEC, "Revenue / Ad Spend"),
        ("Avg SKU Break-Even ROAS", f"='SKU Landed Cost & Margin'!J{sku_tot}", None, FMT_DEC, "Must stay below Blended ROAS"),
        ("Profitability Health Check", '=IF(B14>B15,"PROFITABLE ABOVE BREAK-EVEN","ACTION: ROAS BELOW BREAK-EVEN")', None, "@", "Automated margin gate"),
    ]
    for idx, (lbl, form, pct_form, fmt, note) in enumerate(pnl_rows):
        r = 5 + idx
        ws_pnl.cell(row=r, column=1, value=lbl)
        c_val = ws_pnl.cell(row=r, column=2, value=form)
        c_pct = ws_pnl.cell(row=r, column=3, value=pct_form if pct_form else "")
        ws_pnl.cell(row=r, column=4, value=note)
        is_tot = idx in (2, 4, 6, 8)
        apply_row_style(ws_pnl, r, 4, zebra=(idx % 2 == 1), is_total=is_tot)
        c_val.number_format = fmt
        if idx == 7:
            c_val.fill = FILL_INPUT
            c_val.font = FONT_INPUT
        if pct_form:
            c_pct.number_format = FMT_PCT
    set_widths(ws_pnl, {1: 36, 2: 24, 3: 16, 4: 34})

    wb.save(OUT_DIR / "KadroKit-Ecommerce-COGS-Profit-Command.xlsx")


# ---------------------------------------------------------------------------
# 3. KadroKit-SaaS-Unit-Economics-Runway-Model.xlsx
# ---------------------------------------------------------------------------
def build_saas_workbook():
    wb = openpyxl.Workbook()
    ws_exec = wb.active
    ws_exec.title = "Executive Summary"
    ws_mrr = wb.create_sheet("MRR & Churn Projections")
    ws_unit = wb.create_sheet("CAC LTV & Runway")

    # --- Tab 3: CAC LTV & Runway (inputs & unit economics) ---
    style_banner(
        ws_unit,
        4,
        "KadroKit SaaS Unit Economics — CAC, LTV & Runway Assumptions",
        "Edit cyan cells to model pricing, churn, acquisition cost, and cash burn.",
    )
    style_table_header(ws_unit, 4, ["Driver / Metric", "Value", "Unit / Formula", "Benchmark"])
    assumptions = [
        ("Starting Cash Balance", 185000, FMT_USD, "Bank cash on hand", True),
        ("Starting Paying Customers", 68, FMT_NUM, "Month 1 opening logos", True),
        ("ARPA (Avg Revenue Per Account / Mo)", 79, FMT_USD, "Blended monthly plan", True),
        ("Gross Margin %", 0.84, FMT_PCT, "Target >= 80% for B2B SaaS", True),
        ("Monthly Logo Churn %", 0.035, FMT_PCT, "Target <= 3.5% SMB / <= 1.5% MM", True),
        ("Monthly New Customer Growth %", 0.12, FMT_PCT, "Net new logo acquisition rate", True),
        ("Monthly Fixed Team & Infra Burn", 14500, FMT_USD, "Payroll + cloud + tools", True),
        ("Monthly Marketing & Sales Spend", 4200, FMT_USD, "Paid + outbound + content", True),
        ("New Customers Acquired (Month 1)", "=ROUND(B6*B10,0)", FMT_NUM, "Opening growth cohort", False),
        ("Blended CAC", "=IFERROR(B12/B13,0)", FMT_USD, "Sales & Marketing / New Logos", False),
        ("Customer LTV (Gross Margin Adjusted)", "=IFERROR((B7*B8)/B9,0)", FMT_USD, "(ARPA x GM%) / Churn%", False),
        ("LTV : CAC Ratio", "=IFERROR(B15/B14,0)", FMT_DEC, "Healthy >= 3.0x", False),
        ("CAC Payback Period (Months)", "=IFERROR(B14/(B7*B8),0)", FMT_DEC, "Healthy <= 12 months", False),
    ]
    for idx, (lbl, val, fmt, bench, is_inp) in enumerate(assumptions):
        r = 5 + idx
        ws_unit.cell(row=r, column=1, value=lbl)
        c_v = ws_unit.cell(row=r, column=2, value=val)
        ws_unit.cell(row=r, column=3, value="Input" if is_inp else "Live Formula")
        ws_unit.cell(row=r, column=4, value=bench)
        apply_row_style(ws_unit, r, 4, zebra=(idx % 2 == 1), is_total=(idx >= 9))
        c_v.number_format = fmt
        if is_inp:
            c_v.fill = FILL_INPUT
            c_v.font = FONT_INPUT
    set_widths(ws_unit, {1: 38, 2: 18, 3: 16, 4: 34})

    # --- Tab 2: MRR & Churn Projections (12-Month Model) ---
    style_banner(
        ws_mrr,
        10,
        "KadroKit SaaS Unit Economics — 12-Month MRR & Runway Projection",
        "Fully linked to CAC LTV & Runway assumptions. Tracks cohort churn, MRR, ARR, burn, and ending cash.",
    )
    mrr_headers = [
        "Month", "Opening Customers", "New Customers", "Churned Customers",
        "Ending Customers", "Ending MRR", "ARR Run-Rate", "Gross Profit", "Net Cash Flow", "Ending Cash"
    ]
    style_table_header(ws_mrr, 4, mrr_headers)
    for m in range(1, 13):
        r = 4 + m
        ws_mrr.cell(row=r, column=1, value=f"Month {m}")
        if m == 1:
            ws_mrr.cell(row=r, column=2, value="='CAC LTV & Runway'!B6")
            ws_mrr.cell(row=r, column=10, value="='CAC LTV & Runway'!B5+I5")
        else:
            ws_mrr.cell(row=r, column=2, value=f"=E{r-1}")
            ws_mrr.cell(row=r, column=10, value=f"=J{r-1}+I{r}")
        ws_mrr.cell(row=r, column=3, value=f"=ROUND(B{r}*'CAC LTV & Runway'!$B$10,0)")
        ws_mrr.cell(row=r, column=4, value=f"=ROUND(B{r}*'CAC LTV & Runway'!$B$9,0)")
        ws_mrr.cell(row=r, column=5, value=f"=B{r}+C{r}-D{r}")
        ws_mrr.cell(row=r, column=6, value=f"=E{r}*'CAC LTV & Runway'!$B$7")
        ws_mrr.cell(row=r, column=7, value=f"=F{r}*12")
        ws_mrr.cell(row=r, column=8, value=f"=F{r}*'CAC LTV & Runway'!$B$8")
        ws_mrr.cell(row=r, column=9, value=f"=H{r}-'CAC LTV & Runway'!$B$11-'CAC LTV & Runway'!$B$12")
        apply_row_style(ws_mrr, r, 10, zebra=(m % 2 == 0))
        for col in (2, 3, 4, 5):
            ws_mrr.cell(row=r, column=col).number_format = FMT_NUM
        for col in (6, 7, 8, 9, 10):
            ws_mrr.cell(row=r, column=col).number_format = FMT_USD0
    m_tot = 17
    ws_mrr.cell(row=m_tot, column=1, value="YEAR 1 SUMMARY")
    ws_mrr.cell(row=m_tot, column=3, value="=SUM(C5:C16)")
    ws_mrr.cell(row=m_tot, column=4, value="=SUM(D5:D16)")
    ws_mrr.cell(row=m_tot, column=5, value="=E16")
    ws_mrr.cell(row=m_tot, column=6, value="=F16")
    ws_mrr.cell(row=m_tot, column=7, value="=G16")
    ws_mrr.cell(row=m_tot, column=8, value="=SUM(H5:H16)")
    ws_mrr.cell(row=m_tot, column=9, value="=SUM(I5:I16)")
    ws_mrr.cell(row=m_tot, column=10, value="=J16")
    apply_row_style(ws_mrr, m_tot, 10, is_total=True)
    for col in (3, 4, 5):
        ws_mrr.cell(row=m_tot, column=col).number_format = FMT_NUM
    for col in (6, 7, 8, 9, 10):
        ws_mrr.cell(row=m_tot, column=col).number_format = FMT_USD0
    ws_mrr.freeze_panes = "A5"
    set_widths(ws_mrr, {1: 16, 2: 17, 3: 15, 4: 17, 5: 17, 6: 15, 7: 15, 8: 15, 9: 15, 10: 15})

    # --- Tab 1: Executive Summary ---
    style_banner(
        ws_exec,
        4,
        "KadroKit SaaS Unit Economics — Executive Summary",
        "Board-ready snapshot of SaaS unit economics, ARR trajectory, and cash runway.",
    )
    style_table_header(ws_exec, 4, ["SaaS KPI", "Current / Projected", "Target Status", "Notes"])
    exec_rows = [
        ("Month 1 Opening MRR", "='MRR & Churn Projections'!F5", '=IF(B5>0,"Active","Check")', FMT_USD0, "Opening month recurring revenue"),
        ("Month 12 Projected MRR", "='MRR & Churn Projections'!F16", '=IF(B6>B5,"Growing","Flat")', FMT_USD0, "End of Year 1 MRR"),
        ("Month 12 ARR Run-Rate", "='MRR & Churn Projections'!G16", '=IF(B7>=100000,"Scale Tier","Seed Tier")', FMT_USD0, "Annualized recurring revenue"),
        ("Blended CAC", "='CAC LTV & Runway'!B14", '=IF(B8<=600,"Efficient","Watch CAC")', FMT_USD, "Cost per new paying customer"),
        ("Customer LTV (GM-Adjusted)", "='CAC LTV & Runway'!B15", '=IF(B9>=1500,"Strong","Expand ARPU")', FMT_USD, "Lifetime gross margin per account"),
        ("LTV : CAC Ratio", "='CAC LTV & Runway'!B16", '=IF(B10>=3,"Healthy (>=3.0x)","Improve Funnel")', FMT_DEC, "Unit economics multiplier"),
        ("CAC Payback (Months)", "='CAC LTV & Runway'!B17", '=IF(B11<=12,"Healthy (<=12m)","Slow Payback")', FMT_DEC, "Months to recover CAC"),
        ("Month 1 Net Burn / Surplus", "='MRR & Churn Projections'!I5", '=IF(B12>=0,"Cash Positive","Burning Cash")', FMT_USD0, "Opening monthly cash flow"),
        ("Implied Opening Runway (Months)", "=IF('MRR & Churn Projections'!I5>=0,999,IFERROR(-'CAC LTV & Runway'!B5/'MRR & Churn Projections'!I5,0))", '=IF(B13>=18,"Safe (>=18m)","Raise / Cut Burn")', FMT_DEC, "999 = Cash Flow Positive"),
        ("Projected Cash at Month 12", "='MRR & Churn Projections'!J16", '=IF(B14>0,"Solvent","Cash Out Alert")', FMT_USD0, "Ending Year 1 bank balance"),
    ]
    for idx, (lbl, form, status_form, fmt, note) in enumerate(exec_rows):
        r = 5 + idx
        ws_exec.cell(row=r, column=1, value=lbl)
        c_v = ws_exec.cell(row=r, column=2, value=form)
        ws_exec.cell(row=r, column=3, value=status_form)
        ws_exec.cell(row=r, column=4, value=note)
        apply_row_style(ws_exec, r, 4, zebra=(idx % 2 == 1), is_total=(idx in (2, 5, 9)))
        c_v.number_format = fmt
    set_widths(ws_exec, {1: 34, 2: 22, 3: 22, 4: 34})

    wb.save(OUT_DIR / "KadroKit-SaaS-Unit-Economics-Runway-Model.xlsx")


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    build_freelance_workbook()
    build_ecommerce_workbook()
    build_saas_workbook()
    print(f"Generated 3 formula-driven workbooks in {OUT_DIR}")


if __name__ == "__main__":
    main()
