"""Build upload-ready Gumroad .zip bundles (7 Pro + 4 Free Lite + 2 Storefront Bundles) into products/dist/."""

from __future__ import annotations

import pathlib
import zipfile

ROOT = pathlib.Path(__file__).resolve().parents[1]
DIST = ROOT / "products" / "dist"
ASSETS = ROOT / "assets" / "rendered"

BUNDLES = [
    # --- 7 Paid Pro Packs ---
    {
        "zip_name": "KadroKit-Freelance-Agency-OS-Pro.zip",
        "sources": [
            (ROOT / "products" / "notion-packs" / "freelance-agency-os", "notion-system"),
            (ROOT / "products" / "spreadsheets" / "KadroKit-Freelance-Finance-Tax-OS.xlsx", "KadroKit-Freelance-Finance-Tax-OS.xlsx"),
            (ASSETS / "gumroad-freelance-agency-os-1280x720.png", "cover-preview.png"),
        ],
    },
    {
        "zip_name": "KadroKit-Indie-SaaS-Launch-OS-Pro.zip",
        "sources": [
            (ROOT / "products" / "notion-packs" / "indie-saas-launch-os", "notion-system"),
            (ROOT / "products" / "spreadsheets" / "KadroKit-SaaS-Unit-Economics-Runway-Model.xlsx", "KadroKit-SaaS-Unit-Economics-Runway-Model.xlsx"),
            (ASSETS / "gumroad-indie-saas-launch-os-1280x720.png", "cover-preview.png"),
        ],
    },
    {
        "zip_name": "KadroKit-Job-Search-Interview-CRM-Pro.zip",
        "sources": [
            (ROOT / "products" / "notion-packs" / "job-search-interview-crm", "notion-system"),
            (ASSETS / "gumroad-job-search-interview-crm-1280x720.png", "cover-preview.png"),
        ],
    },
    {
        "zip_name": "KadroKit-Ecommerce-Profit-Command-Pro.zip",
        "sources": [
            (ROOT / "products" / "notion-packs" / "ecommerce-profit-command", "notion-system"),
            (ROOT / "products" / "spreadsheets" / "KadroKit-Ecommerce-COGS-Profit-Command.xlsx", "KadroKit-Ecommerce-COGS-Profit-Command.xlsx"),
            (ASSETS / "gumroad-ecommerce-profit-command-1280x720.png", "cover-preview.png"),
        ],
    },
    {
        "zip_name": "KadroKit-n8n-Sales-Ops-Pack-Pro.zip",
        "sources": [
            (ROOT / "products" / "n8n-packs" / "pro" / "pro-sales-ops-pack", "n8n-sales-ops-pack"),
            (ASSETS / "gumroad-n8n-sales-ops-pack-1280x720.png", "cover-preview.png"),
        ],
    },
    {
        "zip_name": "KadroKit-n8n-Finance-Ops-Pack-Pro.zip",
        "sources": [
            (ROOT / "products" / "n8n-packs" / "pro" / "pro-finance-ops-pack", "n8n-finance-ops-pack"),
            (ASSETS / "gumroad-n8n-finance-ops-pack-1280x720.png", "cover-preview.png"),
        ],
    },
    {
        "zip_name": "KadroKit-n8n-Growth-Ops-Pack-Pro.zip",
        "sources": [
            (ROOT / "products" / "n8n-packs" / "pro" / "pro-growth-ops-pack", "n8n-growth-ops-pack"),
            (ASSETS / "gumroad-n8n-growth-ops-pack-1280x720.png", "cover-preview.png"),
        ],
    },
    # --- 4 Free Lite Lead Magnets ($0+ Gumroad) ---
    {
        "zip_name": "KadroKit-Freelance-Portal-Lite.zip",
        "sources": [
            (ROOT / "products" / "notion-packs" / "freelance-agency-os" / "SETUP-GUIDE.md", "SETUP-GUIDE.md"),
            (ROOT / "products" / "notion-packs" / "freelance-agency-os" / "sample-data" / "clients.csv", "sample-data/clients.csv"),
            (ASSETS / "gumroad-freelance-portal-lite-1280x720.png", "cover-preview.png"),
        ],
    },
    {
        "zip_name": "KadroKit-SaaS-Launch-Lite.zip",
        "sources": [
            (ROOT / "products" / "notion-packs" / "indie-saas-launch-os" / "SETUP-GUIDE.md", "SETUP-GUIDE.md"),
            (ROOT / "products" / "notion-packs" / "indie-saas-launch-os" / "sample-data" / "launch_checklist.csv", "sample-data/launch_checklist.csv"),
            (ASSETS / "gumroad-saas-launch-lite-1280x720.png", "cover-preview.png"),
        ],
    },
    {
        "zip_name": "KadroKit-Job-CRM-Lite.zip",
        "sources": [
            (ROOT / "products" / "notion-packs" / "job-search-interview-crm" / "SETUP-GUIDE.md", "SETUP-GUIDE.md"),
            (ROOT / "products" / "notion-packs" / "job-search-interview-crm" / "sample-data" / "applications.csv", "sample-data/applications.csv"),
            (ASSETS / "gumroad-job-crm-lite-1280x720.png", "cover-preview.png"),
        ],
    },
    {
        "zip_name": "KadroKit-Ecommerce-COGS-Lite.zip",
        "sources": [
            (ROOT / "products" / "notion-packs" / "ecommerce-profit-command" / "SETUP-GUIDE.md", "SETUP-GUIDE.md"),
            (ROOT / "products" / "notion-packs" / "ecommerce-profit-command" / "sample-data" / "sku_catalog.csv", "sample-data/sku_catalog.csv"),
            (ASSETS / "gumroad-ecommerce-cogs-lite-1280x720.png", "cover-preview.png"),
        ],
    },
    # --- 2 Storefront Bundles ---
    {
        "zip_name": "KadroKit-Notion-Operator-Bundle.zip",
        "sources": [
            (ROOT / "products" / "notion-packs" / "freelance-agency-os", "01-freelance-agency-os"),
            (ROOT / "products" / "spreadsheets" / "KadroKit-Freelance-Finance-Tax-OS.xlsx", "01-freelance-agency-os/KadroKit-Freelance-Finance-Tax-OS.xlsx"),
            (ROOT / "products" / "notion-packs" / "indie-saas-launch-os", "02-indie-saas-launch-os"),
            (ROOT / "products" / "spreadsheets" / "KadroKit-SaaS-Unit-Economics-Runway-Model.xlsx", "02-indie-saas-launch-os/KadroKit-SaaS-Unit-Economics-Runway-Model.xlsx"),
            (ROOT / "products" / "notion-packs" / "job-search-interview-crm", "03-job-search-interview-crm"),
            (ROOT / "products" / "notion-packs" / "ecommerce-profit-command", "04-ecommerce-profit-command"),
            (ROOT / "products" / "spreadsheets" / "KadroKit-Ecommerce-COGS-Profit-Command.xlsx", "04-ecommerce-profit-command/KadroKit-Ecommerce-COGS-Profit-Command.xlsx"),
            (ASSETS / "kadrokit-banner-1600x400.png", "kadrokit-banner-1600x400.png"),
        ],
    },
    {
        "zip_name": "KadroKit-n8n-Automation-Suite.zip",
        "sources": [
            (ROOT / "products" / "n8n-packs" / "pro" / "pro-sales-ops-pack", "01-n8n-sales-ops-pack"),
            (ROOT / "products" / "n8n-packs" / "pro" / "pro-finance-ops-pack", "02-n8n-finance-ops-pack"),
            (ROOT / "products" / "n8n-packs" / "pro" / "pro-growth-ops-pack", "03-n8n-growth-ops-pack"),
            (ASSETS / "kadrokit-banner-1600x400.png", "kadrokit-banner-1600x400.png"),
        ],
    },
]


def add_path(zf: zipfile.ZipFile, src: pathlib.Path, arc_prefix: str) -> int:
    if not src.exists():
        raise FileNotFoundError(f"Missing bundle source: {src}")
    if src.is_file():
        zf.write(src, arc_prefix)
        return 1
    count = 0
    for item in sorted(src.rglob("*")):
        if item.is_file():
            rel = item.relative_to(src)
            zf.write(item, str(pathlib.PurePosixPath(arc_prefix) / rel.as_posix()))
            count += 1
    return count


def main() -> None:
    DIST.mkdir(parents=True, exist_ok=True)
    for old_zip in DIST.glob("*.zip"):
        old_zip.unlink()
    for bundle in BUNDLES:
        out_path = DIST / bundle["zip_name"]
        files_added = 0
        with zipfile.ZipFile(out_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
            for src, arc_prefix in bundle["sources"]:
                files_added += add_path(zf, src, arc_prefix)
        size_kb = out_path.stat().st_size / 1024
        print(f"OK {bundle['zip_name']}: {files_added} files ({size_kb:.1f} KB)")


if __name__ == "__main__":
    main()
