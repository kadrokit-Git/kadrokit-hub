#!/usr/bin/env python3
"""Validate Excel (.xlsx) workbooks under products/spreadsheets/ using openpyxl."""

from __future__ import annotations

import sys
from pathlib import Path

try:
    import openpyxl
except ModuleNotFoundError:
    openpyxl = None  # type: ignore[assignment]

REPO_ROOT = Path(__file__).resolve().parents[2]
SPREADSHEETS_DIR = REPO_ROOT / "products" / "spreadsheets"

EXPECTED_WORKBOOKS = (
    "KadroKit-Freelance-Finance-Tax-OS.xlsx",
    "KadroKit-SaaS-Unit-Economics-Runway-Model.xlsx",
    "KadroKit-Ecommerce-COGS-Profit-Command.xlsx",
)

EXCEL_ERRORS = ("#REF!", "#DIV/0!", "#VALUE!", "#NAME?", "#N/A", "#NUM!", "#NULL!")
FORMULA_ERRORS = ("#REF!", "#DIV/0!", "#VALUE!", "#NAME?", "#NUM!", "#NULL!")


def validate_workbook(path: Path) -> tuple[list[str], dict[str, int]]:
    """Validate sheet count, live formulas, and absence of Excel error values."""
    issues: list[str] = []
    stats = {"sheets": 0, "formulas": 0, "errors": 0}

    try:
        wb_formulas = openpyxl.load_workbook(path, data_only=False)
        wb_values = openpyxl.load_workbook(path, data_only=True)
    except Exception as exc:
        return [f"Failed to open workbook: {exc}"], stats

    try:
        sheet_names = wb_formulas.sheetnames
        stats["sheets"] = len(sheet_names)
        if len(sheet_names) < 2:
            issues.append(f"Expected >= 2 sheets, found {len(sheet_names)}: {sheet_names}")

        formula_count = 0
        error_hits: list[str] = []

        for sheet_name in sheet_names:
            ws_f = wb_formulas[sheet_name]
            for row in ws_f.iter_rows(values_only=False):
                for cell in row:
                    val = cell.value
                    if not isinstance(val, str):
                        continue
                    if val.startswith("="):
                        formula_count += 1
                        for err in FORMULA_ERRORS:
                            if err in val:
                                error_hits.append(f"{sheet_name}!{cell.coordinate} formula contains {err}")
                    else:
                        for err in EXCEL_ERRORS:
                            if err in val:
                                error_hits.append(f"{sheet_name}!{cell.coordinate} text contains {err}")

            if sheet_name in wb_values.sheetnames:
                ws_v = wb_values[sheet_name]
                for row in ws_v.iter_rows(values_only=False):
                    for cell in row:
                        val = cell.value
                        if isinstance(val, str):
                            for err in EXCEL_ERRORS:
                                if err in val:
                                    error_hits.append(f"{sheet_name}!{cell.coordinate} cached value contains {err}")

        stats["formulas"] = formula_count
        stats["errors"] = len(error_hits)

        if formula_count == 0:
            issues.append("No live formulas starting with '=' found (data_only=False)")

        for hit in error_hits[:15]:
            issues.append(hit)
        if len(error_hits) > 15:
            issues.append(f"... and {len(error_hits) - 15} more cell error(s)")
    finally:
        wb_formulas.close()
        wb_values.close()

    return issues, stats


def main() -> int:
    print(f"[validate_xlsx] Scanning {SPREADSHEETS_DIR}")
    if openpyxl is None:
        print("[validate_xlsx] FAIL: 'openpyxl' is not installed in the active Python environment.")
        return 1

    if not SPREADSHEETS_DIR.exists():
        print("[validate_xlsx] FAIL: products/spreadsheets/ directory does not exist.")
        return 1

    found_files = sorted(
        p for p in SPREADSHEETS_DIR.glob("*.xlsx") if not p.name.startswith("~$")
    )
    if not found_files:
        print("[validate_xlsx] FAIL: No .xlsx workbooks found under products/spreadsheets/")
        return 1

    found_names = {p.name for p in found_files}
    missing_expected = [name for name in EXPECTED_WORKBOOKS if name not in found_names]

    failures = 0
    for expected_missing in missing_expected:
        failures += 1
        print(f"  FAIL  products/spreadsheets/{expected_missing} (missing required workbook)")

    for path in found_files:
        rel = path.relative_to(REPO_ROOT)
        issues, stats = validate_workbook(path)
        if issues:
            failures += 1
            print(
                f"  FAIL  {rel} (sheets={stats['sheets']}, formulas={stats['formulas']}, errors={stats['errors']})"
            )
            for issue in issues:
                print(f"        - {issue}")
        else:
            print(
                f"  PASS  {rel} (sheets={stats['sheets']}, formulas={stats['formulas']}, errors=0)"
            )

    total_checked = len(found_files) + len(missing_expected)
    passed = total_checked - failures
    print(f"[validate_xlsx] Summary: {passed}/{total_checked} workbooks passed")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
