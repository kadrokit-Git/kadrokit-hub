#!/usr/bin/env python3
"""Validate n8n workflow JSON files under products/n8n-packs/."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parents[2]
N8N_ROOT = REPO_ROOT / "products" / "n8n-packs"

ALLOWED_EMAILS = {
    "kadrokit.hq@gmail.com",
}

ALLOWED_EMAIL_DOMAINS = {
    "example.com",
    "example.org",
    "example.net",
    "test.com",
    "placeholder.com",
    "yourdomain.com",
    "domain.com",
    "company.com",
    "acme.com",
    "sample.com",
    "demo.com",
    "client.com",
    "localhost",
}

PLACEHOLDER_MARKERS = (
    "placeholder",
    "example",
    "your_",
    "your-",
    "replace_",
    "replace-",
    "changeme",
    "dummy",
    "sample",
    "redacted",
    "xxxx",
    "***",
)

SK_PATTERN = re.compile(r"(?<![A-Za-z0-9_-])sk-(?:proj-|ant-api\d*-|live-|test-)?[A-Za-z0-9_-]{6,}")
GH_TOKEN_PATTERN = re.compile(r"(?<![A-Za-z0-9_])gh[pousr]_[A-Za-z0-9_]{6,}")
SLACK_TOKEN_PATTERN = re.compile(r"(?<![A-Za-z0-9_])xox[baprs]-[A-Za-z0-9-]{10,}")
AWS_KEY_PATTERN = re.compile(r"(?<![A-Za-z0-9])AKIA[0-9A-Z]{16}(?![A-Za-z0-9])")
GOOGLE_KEY_PATTERN = re.compile(r"(?<![A-Za-z0-9_-])AIza[0-9A-Za-z_-]{20,}")
BEARER_PATTERN = re.compile(r"Bearer\s+([^\s\"'`,;]+)")
EMAIL_PATTERN = re.compile(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}")
URL_CRED_PATTERN = re.compile(r"https?://([^:\s/@]+):([^@\s/]+)@[^\s\"']+")

SENSITIVE_KEYS = {
    "password",
    "passwd",
    "pwd",
    "secret",
    "client_secret",
    "clientsecret",
    "api_secret",
    "apisecret",
    "private_key",
    "privatekey",
    "access_token",
    "accesstoken",
    "refresh_token",
    "refreshtoken",
    "api_key",
    "apikey",
}


def is_placeholder(value: str) -> bool:
    """Return True when a value is clearly an n8n expression or placeholder."""
    stripped = value.strip()
    if not stripped:
        return True
    lower = stripped.lower()
    if stripped.startswith(("=", "{{", "<", "$")):
        return True
    if "{{" in stripped and "}}" in stripped:
        return True
    if any(marker in lower for marker in PLACEHOLDER_MARKERS):
        return True
    if stripped.isupper() and "_" in stripped:
        return True
    if stripped in {"TOKEN", "API_KEY", "SECRET", "PASSWORD", "ACCESS_TOKEN"}:
        return True
    return False


def is_allowed_email(email: str) -> bool:
    """Allow KadroKit canonical email and obvious placeholder/example domains."""
    lower = email.lower()
    if lower in ALLOWED_EMAILS:
        return True
    _, domain = lower.rsplit("@", 1)
    if domain in ALLOWED_EMAIL_DOMAINS or domain.endswith(".example.com"):
        return True
    local = lower.split("@", 1)[0]
    if any(tok in local for tok in ("placeholder", "your-", "your_", "example")):
        return True
    return False


def scan_strings(obj: Any, path: str, issues: list[str]) -> None:
    """Recursively scan parsed JSON for leaked secrets, passwords, and personal emails."""
    if isinstance(obj, dict):
        for key, val in obj.items():
            key_str = str(key)
            next_path = f"{path}.{key_str}" if path else key_str
            if key_str.lower() in SENSITIVE_KEYS and isinstance(val, str):
                if val.strip() and not is_placeholder(val):
                    issues.append(f"Hardcoded sensitive key '{next_path}' with non-placeholder value")
            scan_strings(val, next_path, issues)
        return

    if isinstance(obj, list):
        for idx, item in enumerate(obj):
            scan_strings(item, f"{path}[{idx}]", issues)
        return

    if not isinstance(obj, str):
        return

    for match in SK_PATTERN.finditer(obj):
        token = match.group(0)
        if not is_placeholder(token):
            issues.append(f"Potential API key '{token[:12]}...' at {path}")

    for match in GH_TOKEN_PATTERN.finditer(obj):
        token = match.group(0)
        if not is_placeholder(token):
            issues.append(f"Potential GitHub token '{token[:10]}...' at {path}")

    for pattern, label in (
        (SLACK_TOKEN_PATTERN, "Slack token"),
        (AWS_KEY_PATTERN, "AWS access key"),
        (GOOGLE_KEY_PATTERN, "Google API key"),
    ):
        for match in pattern.finditer(obj):
            token = match.group(0)
            if not is_placeholder(token):
                issues.append(f"Potential {label} '{token[:10]}...' at {path}")

    for match in BEARER_PATTERN.finditer(obj):
        token = match.group(1)
        if not is_placeholder(token):
            issues.append(f"Potential hardcoded Bearer token at {path}")

    for match in URL_CRED_PATTERN.finditer(obj):
        user, pwd = match.group(1), match.group(2)
        if not (is_placeholder(user) or is_placeholder(pwd)):
            issues.append(f"Embedded URL credentials at {path}")

    for match in EMAIL_PATTERN.finditer(obj):
        email = match.group(0)
        if not is_allowed_email(email):
            issues.append(f"Disallowed email '{email}' at {path}")


def collect_workflow_files() -> list[Path]:
    """Collect all n8n workflow JSON files excluding sample-payloads/ and manifest.json."""
    if not N8N_ROOT.exists():
        return []
    files: list[Path] = []
    for path in sorted(N8N_ROOT.rglob("*.json")):
        rel = path.relative_to(N8N_ROOT)
        if "sample-payloads" in rel.parts:
            continue
        if path.name.lower() == "manifest.json":
            continue
        files.append(path)
    return files


def validate_workflow(path: Path) -> list[str]:
    """Validate structure and secret hygiene of a single n8n workflow JSON file."""
    issues: list[str] = []
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except Exception as exc:
        return [f"Invalid JSON: {exc}"]

    if not isinstance(data, dict):
        return ["Root JSON value must be an object"]

    nodes = data.get("nodes")
    if not isinstance(nodes, list) or len(nodes) == 0:
        issues.append("Missing or empty 'nodes' list")
    else:
        sticky_count = sum(
            1
            for node in nodes
            if isinstance(node, dict) and node.get("type") == "n8n-nodes-base.stickyNote"
        )
        if sticky_count < 1:
            issues.append("Missing at least 1 'n8n-nodes-base.stickyNote' node")

    connections = data.get("connections")
    if not isinstance(connections, dict):
        issues.append("Missing or invalid 'connections' object")

    settings = data.get("settings")
    if not isinstance(settings, dict):
        issues.append("Missing or invalid 'settings' object")

    scan_strings(data, "", issues)
    return issues


def main() -> int:
    print(f"[validate_n8n] Scanning {N8N_ROOT}")
    files = collect_workflow_files()
    if not files:
        print("[validate_n8n] FAIL: No workflow JSON files found under products/n8n-packs/")
        return 1

    failures = 0
    for file_path in files:
        rel = file_path.relative_to(REPO_ROOT)
        issues = validate_workflow(file_path)
        if issues:
            failures += 1
            print(f"  FAIL  {rel}")
            for issue in issues:
                print(f"        - {issue}")
        else:
            data = json.loads(file_path.read_text(encoding="utf-8"))
            node_count = len(data.get("nodes", []))
            sticky_count = sum(
                1
                for n in data.get("nodes", [])
                if isinstance(n, dict) and n.get("type") == "n8n-nodes-base.stickyNote"
            )
            print(f"  PASS  {rel} (nodes={node_count}, stickyNotes={sticky_count})")

    passed = len(files) - failures
    print(f"[validate_n8n] Summary: {passed}/{len(files)} workflows passed")
    return 0 if failures == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
