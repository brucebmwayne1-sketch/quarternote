#!/usr/bin/env python3
"""
QuarterNote Daily EOD Market & Score Sync
Standard-library Python 3 (zero external pip dependencies).

Reads all {slug, ticker} entries from data.js and updates live_market.json with:
- Latest NSE close / regularMarketPrice, 52W High/Low, 1Y price curve (25 pts), 12M & 6M ROC
- Fresh Screener fundamentals (Market Cap, ROCE, ROE, Debt/Equity, Shareholding) & 5Y P/E stats

Supports two data engines:
1. Default Free Engine (₹0/mo): Yahoo Finance v8 JSON (.NS) + Screener.in public endpoints
2. Commercial Drop-in (if EODHD_API_KEY env var is set): EODHD NSE EOD API
"""

from __future__ import annotations

import datetime
import json
import math
import os
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

SCRIPT_DIR = Path(__file__).resolve().parent
ROOT_DIR = SCRIPT_DIR.parent
DATA_JS_PATH = ROOT_DIR / "data.js"
OUT_JSON_PATH = ROOT_DIR / "live_market.json"

sys.path.insert(0, str(SCRIPT_DIR))
from onboard_stock import (  # noqa: E402
    ScreenerTableParser,
    col_val,
    extract_section_table,
    fetch_yahoo_1y,
    http_get,
    month_fmt,
    parse_num,
    rows_to_map,
    sample_evenly,
)

IST = datetime.timezone(datetime.timedelta(hours=5, minutes=30))


def extract_registry_from_data_js(path: Path) -> List[Dict[str, str]]:
    text = path.read_text(encoding="utf-8")
    pattern = re.compile(r'"?slug"?\s*:\s*"([^"]+)"[\s\S]*?"?ticker"?\s*:\s*"([^"]+)"', re.M)
    stocks: List[Dict[str, str]] = []
    seen = set()
    for slug, ticker in pattern.findall(text):
        if slug not in seen:
            seen.add(slug)
            stocks.append({"slug": slug, "ticker": ticker})
    return stocks


def fetch_eodhd_1y(ticker: str, api_key: str) -> Dict[str, Any]:
    today = datetime.datetime.now(IST).date()
    start = today - datetime.timedelta(days=372)
    url = (
        f"https://eodhd.com/api/eod/{ticker}.NSE"
        f"?api_token={api_key}&fmt=json&from={start.isoformat()}&to={today.isoformat()}"
    )
    raw = http_get(url, timeout=12)
    rows = json.loads(raw)
    if not isinstance(rows, list) or not rows:
        raise ValueError(f"Empty EODHD series for {ticker}.NSE")

    pts: List[Tuple[str, float]] = []
    high52 = 0.0
    low52 = float("inf")
    for r in rows:
        close = r.get("adjusted_close") or r.get("close")
        dt = r.get("date")
        if close is None or not dt:
            continue
        c = float(close)
        if not math.isfinite(c) or c <= 0:
            continue
        pts.append((str(dt), c))
        hi = float(r.get("high") or c)
        lo = float(r.get("low") or c)
        high52 = max(high52, hi)
        low52 = min(low52, lo)

    if not pts:
        raise ValueError(f"No valid closes from EODHD for {ticker}.NSE")

    latest_date, price = pts[-1]
    base_12m = pts[0][1]
    mid_idx = len(pts) // 2
    base_6m = pts[mid_idx][1]
    roc_12m = round(((price - base_12m) / base_12m) * 100, 2) if base_12m > 0 else 0.0
    roc_6m = round(((price - base_6m) / base_6m) * 100, 2) if base_6m > 0 else 0.0

    sampled = sample_evenly(pts, 25)
    sampled[-1] = [latest_date, round(price, 2)]
    return {
        "price": round(price, 2),
        "priceDate": latest_date,
        "high52W": round(high52),
        "low52W": round(low52 if low52 < float("inf") else price),
        "priceHistory1Y": {
            "roc12mPct": roc_12m,
            "roc6mPct": roc_6m,
            "points": sampled,
        },
    }


def fetch_screener_light_refresh(ticker: str) -> Dict[str, Any]:
    """Refresh Market Cap, ROCE/ROE, D/E, shareholding & 5Y PE without failing the whole sync on throttle."""
    url = f"https://www.screener.in/company/{ticker}/consolidated/"
    try:
        html = http_get(url, timeout=10)
    except urllib.error.HTTPError as exc:
        if exc.code == 404:
            html = http_get(f"https://www.screener.in/company/{ticker}/", timeout=10)
        else:
            raise

    out: Dict[str, Any] = {}
    cid_m = re.search(r'data-company-id="(\d+)"', html)
    top_m = re.search(r'<ul id="top-ratios">(.*?)</ul>', html, re.S)
    if top_m:
        ratios: Dict[str, List[float]] = {}
        for li in re.findall(r"<li[^>]*>(.*?)</li>", top_m.group(1), re.S):
            nm_m = re.search(r'<span class="name">(.*?)</span>', li, re.S)
            if not nm_m:
                continue
            nm = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", nm_m.group(1))).strip()
            nums = [parse_num(x) for x in re.findall(r'<span class="number">([^<]+)</span>', li)]
            ratios[nm] = [x for x in nums if x is not None]
        if ratios.get("Market Cap"):
            out["marketCapCr"] = round(ratios["Market Cap"][0])
        fund: Dict[str, Any] = {}
        if ratios.get("ROCE"):
            fund["rocePct"] = round(ratios["ROCE"][0], 1)
        if ratios.get("ROE"):
            fund["roePct"] = round(ratios["ROE"][0], 1)

        bs_headers, bs_rows = rows_to_map(extract_section_table(html, "balance-sheet"))
        if bs_headers:
            latest_bs = bs_headers[-1]
            borrowings = col_val(bs_headers, bs_rows, "Borrowings", latest_bs) or 0.0
            eq_cap = col_val(bs_headers, bs_rows, "Equity Capital", latest_bs) or 0.0
            reserves = col_val(bs_headers, bs_rows, "Reserves", latest_bs) or 0.0
            if eq_cap + reserves > 0:
                fund["debtToEquity"] = round(borrowings / (eq_cap + reserves), 2)

        sh_headers, sh_rows = rows_to_map(extract_section_table(html, "shareholding"))
        if sh_headers and len(sh_headers) >= 2:
            last_sh = sh_headers[-1]
            prev_sh = sh_headers[-5] if len(sh_headers) >= 6 else sh_headers[1]
            p_cur = col_val(sh_headers, sh_rows, "Promoters", last_sh)
            p_prev = col_val(sh_headers, sh_rows, "Promoters", prev_sh)
            fii = col_val(sh_headers, sh_rows, "FII", last_sh)
            dii = col_val(sh_headers, sh_rows, "DII", last_sh)
            if p_cur is not None:
                fund["promoterPct"] = round(p_cur, 2)
                if p_prev is not None:
                    fund["promoter1YChange"] = round(p_cur - p_prev, 2)
            if fii is not None:
                fund["fiiPct"] = round(fii, 2)
            if dii is not None:
                fund["diiPct"] = round(dii, 2)

        if fund:
            out["fundamentals"] = fund

    if cid_m:
        cid = cid_m.group(1)
        pe_url = f"https://www.screener.in/api/company/{cid}/chart/?q=Price+to+Earning-Median+PE-EPS&days=1825&consolidated=true"
        pe_json = json.loads(http_get(pe_url, timeout=10))
        pe_vals: List[Tuple[str, float]] = []
        for ds in pe_json.get("datasets", []):
            if ds.get("metric") == "Price to Earning":
                for pt in ds.get("values", []):
                    if pt[1] is not None:
                        v = float(pt[1])
                        if 0 < v < 2000:
                            pe_vals.append((pt[0], v))
                break
        if pe_vals:
            svals = sorted(v for _, v in pe_vals)
            lo_dt, lo_val = min(pe_vals, key=lambda x: x[1])
            hi_dt, hi_val = max(pe_vals, key=lambda x: x[1])
            out["peHistory"] = {
                "median": round(svals[len(svals) // 2], 1),
                "low": round(lo_val, 1),
                "lowDate": month_fmt(lo_dt),
                "high": round(hi_val, 1),
                "highDate": month_fmt(hi_dt),
            }

    doc_m = re.search(r'<section id="documents"[\s\S]*$', html)
    if doc_m:
        tx_count = len(re.findall(r">Transcript<", doc_m.group(0)))
        if tx_count > 0:
            out["concallCount"] = tx_count

    return out


def format_date_label(iso_date: str) -> str:
    dt = datetime.datetime.strptime(iso_date, "%Y-%m-%d")
    return dt.strftime("%-d %b %Y") if sys.platform != "win32" else dt.strftime("%#d %b %Y")


def main() -> int:
    registry = extract_registry_from_data_js(DATA_JS_PATH)
    if not registry:
        print("No stocks found in data.js", file=sys.stderr)
        return 1

    prev_payload: Dict[str, Any] = {}
    if OUT_JSON_PATH.exists():
        try:
            prev_payload = json.loads(OUT_JSON_PATH.read_text(encoding="utf-8"))
        except Exception:
            prev_payload = {}
    prev_stocks: Dict[str, Any] = prev_payload.get("stocks", {}) if isinstance(prev_payload, dict) else {}

    eodhd_key = os.environ.get("EODHD_API_KEY", "").strip()
    provider = "eodhd+screener" if eodhd_key else "yahoo+screener"

    updated_stocks: Dict[str, Any] = {}
    latest_dates: List[str] = []
    ok_count = 0

    for item in registry:
        slug = item["slug"]
        ticker = item["ticker"]
        entry: Dict[str, Any] = dict(prev_stocks.get(slug, {}))

        # 1. Price & 1Y curve (Yahoo Finance or EODHD)
        try:
            mkt = fetch_eodhd_1y(ticker, eodhd_key) if eodhd_key else fetch_yahoo_1y(ticker)
            if math.isfinite(mkt["price"]) and mkt["price"] > 0:
                entry["price"] = mkt["price"]
                entry["priceDate"] = mkt["priceDate"]
                entry["priceHistory1Y"] = mkt["priceHistory1Y"]
                fund = dict(entry.get("fundamentals", {}))
                fund["high52W"] = mkt["high52W"]
                fund["low52W"] = mkt["low52W"]
                entry["fundamentals"] = fund
                latest_dates.append(mkt["priceDate"])
                ok_count += 1
        except Exception as exc:
            print(f"[warn] price sync skipped for {ticker}: {exc}", file=sys.stderr)

        # 2. Fundamentals & 5Y P/E refresh from Screener (non-blocking if throttled)
        try:
            scr = fetch_screener_light_refresh(ticker)
            if "marketCapCr" in scr:
                entry["marketCapCr"] = scr["marketCapCr"]
            if "fundamentals" in scr:
                merged_fund = dict(entry.get("fundamentals", {}))
                merged_fund.update(scr["fundamentals"])
                entry["fundamentals"] = merged_fund
            if "peHistory" in scr:
                entry["peHistory"] = scr["peHistory"]
            if "concallCount" in scr:
                entry["concallCount"] = scr["concallCount"]
        except Exception as exc:
            print(f"[warn] screener sync skipped for {ticker}: {exc}", file=sys.stderr)

        if entry:
            updated_stocks[slug] = entry
        time.sleep(0.25)

    if ok_count == 0 and not prev_stocks:
        print("ERROR: Failed to sync all stocks and no prior cache exists.", file=sys.stderr)
        return 1

    now_ist = datetime.datetime.now(IST)
    snap_date = max(latest_dates) if latest_dates else prev_payload.get("snapshotDate") or now_ist.strftime("%Y-%m-%d")
    payload = {
        "schemaVersion": 1,
        "provider": provider,
        "updatedAt": now_ist.isoformat(timespec="seconds"),
        "snapshotDate": snap_date,
        "snapshotDateLabel": format_date_label(snap_date),
        "syncedCount": ok_count,
        "totalCount": len(registry),
        "stocks": updated_stocks,
    }

    OUT_JSON_PATH.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Synced {ok_count}/{len(registry)} stocks via {provider} (snapshot {snap_date})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
