#!/usr/bin/env python3
"""Run all KadroKit Wave 1 automated QA checks and print a consolidated summary."""

from __future__ import annotations

import importlib.util
import subprocess
import sys
import time
from pathlib import Path

QA_DIR = Path(__file__).resolve().parent
REPO_ROOT = QA_DIR.parents[1]


def find_openpyxl_python() -> str:
    """Return a Python interpreter that has openpyxl installed, if available."""
    if importlib.util.find_spec("openpyxl") is not None:
        return sys.executable

    candidates = [
        REPO_ROOT / ".venv" / "Scripts" / "python.exe",
        REPO_ROOT / "venv" / "Scripts" / "python.exe",
        REPO_ROOT / ".venv" / "bin" / "python",
        REPO_ROOT / "venv" / "bin" / "python",
    ]
    for candidate in candidates:
        if candidate.is_file():
            probe = subprocess.run(
                [str(candidate), "-c", "import openpyxl"],
                capture_output=True,
                text=True,
            )
            if probe.returncode == 0:
                return str(candidate)
    return sys.executable


def run_step(name: str, cmd: list[str]) -> tuple[bool, float]:
    """Execute a single QA check command, streaming its output."""
    print(f"\n=== {name} ===")
    start = time.monotonic()
    proc = subprocess.run(cmd, cwd=str(REPO_ROOT))
    elapsed = time.monotonic() - start
    return proc.returncode == 0, elapsed


def main() -> int:
    xlsx_python = find_openpyxl_python()
    checks = [
        ("n8n Workflows", [sys.executable, str(QA_DIR / "validate_n8n.py")]),
        ("Excel Workbooks", [xlsx_python, str(QA_DIR / "validate_xlsx.py")]),
        ("Rendered PNG Assets", [sys.executable, str(QA_DIR / "validate_assets.py")]),
        ("Web Hub & Tools", ["node", str(QA_DIR / "validate_web.mjs")]),
    ]

    results: list[tuple[str, bool, float]] = []
    for name, cmd in checks:
        ok, elapsed = run_step(name, cmd)
        results.append((name, ok, elapsed))

    print("\n=== KadroKit Wave 1 QA Summary ===")
    all_passed = True
    for name, ok, elapsed in results:
        status = "PASS" if ok else "FAIL"
        if not ok:
            all_passed = False
        print(f"  {status:4s}  {name:22s}  ({elapsed:.2f}s)")

    print(f"\nOverall QA Gate: {'PASS' if all_passed else 'FAIL'}")
    return 0 if all_passed else 1


if __name__ == "__main__":
    sys.exit(main())
