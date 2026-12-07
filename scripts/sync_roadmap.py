#!/usr/bin/env python3
"""
Sync QuarterNote Ideas & Roadmap from private Google Sheet -> roadmap-data.json.
Requires the `gsheets` CLI (already authenticated in Antigravity).
"""

from __future__ import annotations

import datetime
import json
import subprocess
import sys
from pathlib import Path
from typing import Any, Dict, List

SPREADSHEET_ID = "1pJcYO8DSSg5AknYe9_s_KOuFGwWLt_j2k-ahzwifTvg"
SHEET_TAB = "Ideas"
SCRIPT_DIR = Path(__file__).resolve().parent
ROOT_DIR = SCRIPT_DIR.parent
OUT_PATH = ROOT_DIR / "roadmap-data.json"
IST = datetime.timezone(datetime.timedelta(hours=5, minutes=30))


def to_num(val: Any, default: float = 0.0) -> float:
    try:
        return float(str(val).strip())
    except Exception:
        return default


def main() -> int:
    cmd = ["gsheets", "readonly", "read", SPREADSHEET_ID, f"{SHEET_TAB}!A1:K200", "--json"]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        print(f"ERROR running gsheets: {proc.stderr.strip() or proc.stdout.strip()}", file=sys.stderr)
        return 1

    raw = json.loads(proc.stdout)
    # Handle either {"values": [...]} or direct list of rows
    if isinstance(raw, dict):
        rows = raw.get("values") or raw.get("data") or raw.get("rows") or []
    elif isinstance(raw, list):
        rows = raw
    else:
        rows = []

    if len(rows) < 2:
        print("ERROR: No idea rows found in sheet.", file=sys.stderr)
        return 1

    items: List[Dict[str, Any]] = []
    for idx, row in enumerate(rows[1:], start=2):
        padded = list(row) + [""] * max(0, 11 - len(row))
        item_id = str(padded[0]).strip()
        title = str(padded[1]).strip()
        if not title:
            continue
        status = str(padded[2]).strip() or "Ideas"
        category = str(padded[3]).strip() or "Standout Feature"
        impact = int(round(to_num(padded[4], 3)))
        effort = int(round(to_num(padded[5], 3)))
        priority_val = to_num(padded[6], impact * 2 - effort)
        priority = int(round(priority_val)) if abs(priority_val - round(priority_val)) < 1e-6 else round(priority_val, 1)
        cost = str(padded[7]).strip() or "₹0/mo"
        where = str(padded[8]).strip() or "Website"
        summary = str(padded[9]).strip()
        notes = str(padded[10]).strip()

        items.append({
            "id": item_id or f"QN-{idx:02d}",
            "row": idx,
            "title": title,
            "status": status,
            "category": category,
            "impact": max(1, min(5, impact)),
            "effort": max(1, min(5, effort)),
            "priority": priority,
            "cost": cost,
            "where": where,
            "summary": summary,
            "notes": notes,
        })

    payload = {
        "spreadsheetId": SPREADSHEET_ID,
        "spreadsheetUrl": f"https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit",
        "syncedAt": datetime.datetime.now(IST).isoformat(timespec="seconds"),
        "syncedLabel": datetime.datetime.now(IST).strftime("%-d %b %Y, %I:%M %p IST"),
        "items": items,
    }
    OUT_PATH.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Synced {len(items)} roadmap items from Google Sheet -> {OUT_PATH.name}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
