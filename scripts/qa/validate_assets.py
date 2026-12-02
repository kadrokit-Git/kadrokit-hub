#!/usr/bin/env python3
"""Validate all required rendered PNG assets against docs/wave1-catalog.md."""

from __future__ import annotations

import re
import struct
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
CATALOG_PATH = REPO_ROOT / "docs" / "wave1-catalog.md"
RENDERED_DIR = REPO_ROOT / "assets" / "rendered"

PNG_SIGNATURE = b"\x89PNG\r\n\x1a\n"
PNG_SPEC_PATTERN = re.compile(r"`([a-z0-9-]+-(\d+)x(\d+)\.png)`")

CANONICAL_FALLBACK: dict[str, tuple[int, int]] = {
    "gumroad-freelance-agency-os-1280x720.png": (1280, 720),
    "gumroad-indie-saas-launch-os-1280x720.png": (1280, 720),
    "gumroad-job-search-interview-crm-1280x720.png": (1280, 720),
    "gumroad-ecommerce-profit-command-1280x720.png": (1280, 720),
    "gumroad-n8n-sales-ops-pack-1280x720.png": (1280, 720),
    "gumroad-n8n-finance-ops-pack-1280x720.png": (1280, 720),
    "gumroad-n8n-growth-ops-pack-1280x720.png": (1280, 720),
    "gumroad-freelance-portal-lite-1280x720.png": (1280, 720),
    "notion-freelance-agency-os-1600x900.png": (1600, 900),
    "gumroad-saas-launch-lite-1280x720.png": (1280, 720),
    "notion-indie-saas-launch-os-1600x900.png": (1600, 900),
    "gumroad-job-crm-lite-1280x720.png": (1280, 720),
    "notion-job-search-interview-crm-1600x900.png": (1600, 900),
    "gumroad-ecommerce-cogs-lite-1280x720.png": (1280, 720),
    "notion-ecommerce-profit-command-1600x900.png": (1600, 900),
    "kadrokit-banner-1600x400.png": (1600, 400),
    "kadrokit-og-1200x630.png": (1200, 630),
}


def load_expected_assets() -> dict[str, tuple[int, int]]:
    """Parse required PNG filenames and expected dimensions from docs/wave1-catalog.md."""
    expected: dict[str, tuple[int, int]] = {}
    if CATALOG_PATH.exists():
        text = CATALOG_PATH.read_text(encoding="utf-8")
        for filename, width_s, height_s in PNG_SPEC_PATTERN.findall(text):
            expected[filename] = (int(width_s), int(height_s))
    for name, dims in CANONICAL_FALLBACK.items():
        expected.setdefault(name, dims)
    return expected


def read_png_dimensions(path: Path) -> tuple[int, int]:
    """Parse width and height directly from the PNG IHDR chunk."""
    with path.open("rb") as fh:
        header = fh.read(24)
    if len(header) < 24:
        raise ValueError(f"File too short ({len(header)} bytes) to be a valid PNG")
    if header[:8] != PNG_SIGNATURE:
        raise ValueError("Invalid PNG magic signature")
    if header[12:16] != b"IHDR":
        raise ValueError(f"Expected IHDR chunk, found {header[12:16]!r}")
    width, height = struct.unpack(">II", header[16:24])
    return width, height


def main() -> int:
    print(f"[validate_assets] Checking PNGs in {RENDERED_DIR}")
    expected = load_expected_assets()
    if not RENDERED_DIR.exists():
        print("[validate_assets] FAIL: assets/rendered/ directory does not exist.")
        return 1

    failures = 0
    for filename, (exp_w, exp_h) in sorted(expected.items()):
        path = RENDERED_DIR / filename
        if not path.is_file():
            failures += 1
            print(f"  FAIL  {filename} (missing; expected {exp_w}x{exp_h})")
            continue

        size = path.stat().st_size
        if size <= 0:
            failures += 1
            print(f"  FAIL  {filename} (empty file: {size} bytes)")
            continue

        try:
            actual_w, actual_h = read_png_dimensions(path)
        except ValueError as exc:
            failures += 1
            print(f"  FAIL  {filename} ({exc})")
            continue

        if (actual_w, actual_h) != (exp_w, exp_h):
            failures += 1
            print(
                f"  FAIL  {filename} (dimensions {actual_w}x{actual_h} != expected {exp_w}x{exp_h})"
            )
        else:
            print(f"  PASS  {filename} ({actual_w}x{actual_h}, {size:,} bytes)")

    passed = len(expected) - failures
    print(f"[validate_assets] Summary: {passed}/{len(expected)} required PNGs passed")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
