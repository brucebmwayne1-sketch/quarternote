#!/usr/bin/env python3
"""
Sync Q Ideas from private Google Sheet -> roadmap-data.json.
Schema (A:L):
  ID | Title | Tier | Status | Area | Impact (1-10) | Effort (1-10) | Priority Score | Monthly Cost | Description | Why | Notes
Priority Score = ROUND(Impact * 7.5 + (11 - Effort) * 2.5)  (75% Impact + 25% Ease)
"""

from __future__ import annotations

import datetime
import json
import subprocess
import sys
from pathlib import Path
from typing import Any, Dict, List

SPREADSHEET_ID = "1o8aiQ06tNVIy8j96gUYL4yLTZ4SJiitDrvQYkTPqmTs"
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
    cmd = ["gsheets", "readonly", "read", SPREADSHEET_ID, f"{SHEET_TAB}!A1:L250", "--json"]
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        print(f"ERROR running gsheets: {proc.stderr.strip() or proc.stdout.strip()}", file=sys.stderr)
        return 1

    raw = json.loads(proc.stdout)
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
        padded = list(row) + [""] * max(0, 12 - len(row))
        item_id = str(padded[0]).strip()
        title = str(padded[1]).strip()
        if not title:
            continue
        tier = str(padded[2]).strip() or "Good to Have"
        status = str(padded[3]).strip() or "Idea"
        area = str(padded[4]).strip() or "Product"
        impact = max(1, min(10, int(round(to_num(padded[5], 5)))))
        effort = max(1, min(10, int(round(to_num(padded[6], 5)))))
        calc_prio = int(round(impact * 7.5 + (11 - effort) * 2.5))
        priority = int(round(to_num(padded[7], calc_prio)))
        cost = str(padded[8]).strip() or "₹0/mo"
        desc = str(padded[9]).strip()
        why = str(padded[10]).strip()
        notes = str(padded[11]).strip()

        items.append({
            "id": item_id or f"QI-{idx:02d}",
            "row": idx,
            "title": title,
            "tier": tier,
            "status": status,
            "area": area,
            "impact": impact,
            "effort": effort,
            "priority": priority,
            "cost": cost,
            "description": desc,
            "why": why,
            "notes": notes,
        })

    now = datetime.datetime.now(IST)
    payload = {
        "spreadsheetId": SPREADSHEET_ID,
        "spreadsheetUrl": f"https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit",
        "syncedAt": now.isoformat(timespec="seconds"),
        "updatedDate": now.strftime("%Y-%m-%d"),
        "syncedLabel": now.strftime("%-d %b %Y, %I:%M %p IST"),
        "items": items,
    }
    OUT_PATH.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Synced {len(items)} Q Ideas items from Google Sheet -> {OUT_PATH.name}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
