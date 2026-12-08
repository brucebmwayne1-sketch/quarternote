#!/usr/bin/env python3
"""
QuarterNote Mechanical Stock Onboarding CLI
Standard-library Python 3 (zero external pip dependencies).

Fetches verified NSE/BSE financials, H1 comparisons, 5Y P/E history, shareholding,
recent BSE filings, and 1Y weekly price series for any NSE ticker from
Yahoo Finance (.NS) + Screener.in and prints a QuarterNote-compatible JSON payload.

Usage:
  python3 scripts/onboard_stock.py KAYNES
  python3 scripts/onboard_stock.py ZENTEC --out /tmp/zentec.json
"""

from __future__ import annotations

import argparse
import datetime
import html as html_lib
import json
import re
import sys
import urllib.error
import urllib.request
from html.parser import HTMLParser
from typing import Any, Dict, List, Optional, Tuple


USER_AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"


class ScreenerTableParser(HTMLParser):
    """Lightweight stdlib HTML table extractor for Screener.in sections."""

    def __init__(self) -> None:
        super().__init__()
        self.in_table = False
        self.in_row = False
        self.in_cell = False
        self.tables: List[List[List[str]]] = []
        self.cur_table: List[List[str]] = []
        self.cur_row: List[str] = []
        self.cur_cell: List[str] = []

    def handle_starttag(self, tag: str, attrs: List[Tuple[str, Optional[str]]]) -> None:
        if tag == "table":
            self.in_table = True
            self.cur_table = []
        elif self.in_table and tag == "tr":
            self.in_row = True
            self.cur_row = []
        elif self.in_row and tag in ("th", "td"):
            self.in_cell = True
            self.cur_cell = []

    def handle_endtag(self, tag: str) -> None:
        if tag == "table" and self.in_table:
            self.in_table = False
            self.tables.append(self.cur_table)
        elif tag == "tr" and self.in_row:
            self.in_row = False
            if self.cur_row:
                self.cur_table.append(self.cur_row)
        elif tag in ("th", "td") and self.in_cell:
            self.in_cell = False
            text = re.sub(r"\s+", " ", "".join(self.cur_cell)).replace("+", "").strip()
            self.cur_row.append(text)

    def handle_data(self, data: str) -> None:
        if self.in_cell:
            self.cur_cell.append(data)


def http_get(url: str, timeout: int = 12) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json,text/html,*/*"})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def parse_num(raw: Optional[str]) -> Optional[float]:
    if raw is None:
        return None
    cleaned = raw.replace(",", "").replace("%", "").replace("₹", "").strip()
    if cleaned in ("", "-", "—", "NA", "N/A"):
        return None
    try:
        return float(cleaned)
    except ValueError:
        return None


def sample_evenly(points: List[Tuple[str, float]], target: int = 25) -> List[List[Any]]:
    if not points:
        return []
    if len(points) <= target:
        return [[d, round(p, 2)] for d, p in points]
    out: List[List[Any]] = []
    n = len(points)
    for i in range(target):
        idx = round(i * (n - 1) / (target - 1))
        d, p = points[idx]
        out.append([d, round(p, 2)])
    return out


def fetch_yahoo_1y(ticker: str) -> Dict[str, Any]:
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{ticker}.NS?range=2y&interval=1d"
    raw = http_get(url, timeout=12)
    data = json.loads(raw)
    result = data["chart"]["result"][0]
    meta = result["meta"]
    price = float(meta.get("regularMarketPrice") or 0)
    high52 = float(meta.get("fiftyTwoWeekHigh") or 0)
    low52 = float(meta.get("fiftyTwoWeekLow") or 0)

    timestamps = result.get("timestamp") or []
    closes = result["indicators"]["quote"][0].get("close") or []
    daily_pts: List[Tuple[str, float]] = []
    ist_tz = datetime.timezone(datetime.timedelta(hours=5, minutes=30))
    for ts, c in zip(timestamps, closes):
        if c is None:
            continue
        dt = datetime.datetime.fromtimestamp(ts, tz=datetime.timezone.utc).astimezone(ist_tz)
        dstr = dt.strftime("%Y-%m-%d")
        if daily_pts and daily_pts[-1][0] == dstr:
            daily_pts[-1] = (dstr, float(c))
        else:
            daily_pts.append((dstr, float(c)))

    if not daily_pts:
        raise ValueError(f"No valid close series returned by Yahoo for {ticker}.NS")

    # Anchor latest market point cleanly
    reg_time = meta.get("regularMarketTime")
    if reg_time and price > 0:
        latest_dt = datetime.datetime.fromtimestamp(reg_time, tz=datetime.timezone.utc).astimezone(ist_tz)
        latest_date = latest_dt.strftime("%Y-%m-%d")
        if daily_pts[-1][0] == latest_date:
            daily_pts[-1] = (latest_date, price)
        else:
            daily_pts.append((latest_date, price))
    elif price <= 0:
        price = daily_pts[-1][1]
        latest_date = daily_pts[-1][0]
    else:
        latest_date = daily_pts[-1][0]

    # Compute exact rolling 50 DMA and 200 DMA over daily closes
    all_closes = [p[1] for p in daily_pts]
    n_all = len(all_closes)
    prefix = [0.0] * (n_all + 1)
    for idx, val in enumerate(all_closes):
        prefix[idx + 1] = prefix[idx] + val

    def sma_at(i: int, win: int) -> Optional[float]:
        if i + 1 < win:
            return None
        return round((prefix[i + 1] - prefix[i + 1 - win]) / win, 2)

    # Filter to last ~366 calendar days for the 1Y chart
    latest_d = datetime.date.fromisoformat(latest_date)
    cutoff_1y = (latest_d - datetime.timedelta(days=366)).isoformat()
    cutoff_6m = (latest_d - datetime.timedelta(days=183)).isoformat()

    one_y_indices = [i for i, (d, _) in enumerate(daily_pts) if d >= cutoff_1y]
    if len(one_y_indices) < 2:
        one_y_indices = list(range(n_all))

    base_12m = daily_pts[one_y_indices[0]][1]
    six_m_indices = [i for i in one_y_indices if daily_pts[i][0] >= cutoff_6m]
    base_6m = daily_pts[six_m_indices[0]][1] if six_m_indices else daily_pts[one_y_indices[len(one_y_indices) // 2]][1]
    roc_12m = round(((price - base_12m) / base_12m) * 100, 2) if base_12m > 0 else 0.0
    roc_6m = round(((price - base_6m) / base_6m) * 100, 2) if base_6m > 0 else 0.0

    # Sample 120 evenly spaced daily points across 1Y along with their exact 50/200 DMA
    target = 120
    if len(one_y_indices) <= target:
        picked = one_y_indices
    else:
        picked = [one_y_indices[round(i * (len(one_y_indices) - 1) / (target - 1))] for i in range(target)]
    picked[-1] = one_y_indices[-1]

    sampled = [[daily_pts[i][0], round(daily_pts[i][1], 2)] for i in picked]
    dma50_series = [sma_at(i, 50) for i in picked]
    dma200_series = [sma_at(i, 200) for i in picked]
    latest_dma50 = sma_at(n_all - 1, 50)
    latest_dma200 = sma_at(n_all - 1, 200)

    one_y_closes = [daily_pts[i][1] for i in one_y_indices]
    return {
        "price": round(price, 2),
        "priceDate": latest_date,
        "high52W": round(high52 if high52 > 0 else max(one_y_closes)),
        "low52W": round(low52 if low52 > 0 else min(one_y_closes)),
        "priceHistory1Y": {
            "roc12mPct": roc_12m,
            "roc6mPct": roc_6m,
            "dma50": latest_dma50,
            "dma200": latest_dma200,
            "points": sampled,
            "dma50Series": dma50_series,
            "dma200Series": dma200_series,
        },
    }


def extract_section_table(html: str, section_id: str) -> Optional[List[List[str]]]:
    m = re.search(rf'<section id="{section_id}"[^>]*>(.*?)</section>', html, re.S)
    if not m:
        return None
    parser = ScreenerTableParser()
    parser.feed(m.group(1))
    return parser.tables[0] if parser.tables else None


def rows_to_map(table: Optional[List[List[str]]]) -> Tuple[List[str], Dict[str, List[str]]]:
    if not table or len(table) < 2:
        return [], {}
    headers = table[0]
    row_map: Dict[str, List[str]] = {}
    for row in table[1:]:
        if row:
            key = row[0].strip()
            row_map[key] = row
    return headers, row_map


def col_val(headers: List[str], row_map: Dict[str, List[str]], row_prefix: str, col_name: str) -> Optional[float]:
    if col_name not in headers:
        return None
    idx = headers.index(col_name)
    for k, row in row_map.items():
        if k.lower().startswith(row_prefix.lower()) and idx < len(row):
            return parse_num(row[idx])
    return None


def month_fmt(iso_date: str) -> str:
    dt = datetime.datetime.strptime(iso_date, "%Y-%m-%d")
    return dt.strftime("%b %Y")


def fetch_screener_data(ticker: str) -> Dict[str, Any]:
    url = f"https://www.screener.in/company/{ticker}/consolidated/"
    try:
        html = http_get(url, timeout=12)
    except urllib.error.HTTPError as exc:
        if exc.code == 404:
            url = f"https://www.screener.in/company/{ticker}/"
            html = http_get(url, timeout=12)
        else:
            raise

    cid_m = re.search(r'data-company-id="(\d+)"', html)
    if not cid_m:
        raise ValueError(f"Could not locate Screener company id for {ticker}")
    cid = cid_m.group(1)

    bse_m = re.search(r'bseindia\.com/stock-share-price/[^/]+/[^/]+/(\d+)/', html)
    bse_code = bse_m.group(1) if bse_m else ""

    h1_m = re.search(r'<h1[^>]*>(.*?)</h1>', html, re.S)
    company_name = ticker
    if h1_m:
        raw_name = re.sub(r"<[^>]+>", " ", h1_m.group(1))
        raw_name = html_lib.unescape(re.sub(r"\s+", " ", raw_name)).strip()
        company_name = re.sub(r"\s+Ltd\.?$", "", raw_name)

    ratios: Dict[str, List[float]] = {}
    top_m = re.search(r'<ul id="top-ratios">(.*?)</ul>', html, re.S)
    if top_m:
        for li in re.findall(r"<li[^>]*>(.*?)</li>", top_m.group(1), re.S):
            nm_m = re.search(r'<span class="name">(.*?)</span>', li, re.S)
            if not nm_m:
                continue
            nm = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", nm_m.group(1))).strip()
            nums = [parse_num(x) for x in re.findall(r'<span class="number">([^<]+)</span>', li)]
            ratios[nm] = [x for x in nums if x is not None]

    market_cap = ratios.get("Market Cap", [0])[0] if ratios.get("Market Cap") else 0.0
    scr_price = ratios.get("Current Price", [0])[0] if ratios.get("Current Price") else 0.0
    roce = ratios.get("ROCE", [0])[0] if ratios.get("ROCE") else 0.0
    roe = ratios.get("ROE", [0])[0] if ratios.get("ROE") else 0.0
    shares_cr = round(market_cap / scr_price, 2) if market_cap > 0 and scr_price > 0 else 0.0

    # Balance Sheet -> Debt/Equity
    bs_headers, bs_rows = rows_to_map(extract_section_table(html, "balance-sheet"))
    debt_to_equity = 0.0
    if bs_headers:
        latest_bs = bs_headers[-1]
        borrowings = col_val(bs_headers, bs_rows, "Borrowings", latest_bs) or 0.0
        eq_cap = col_val(bs_headers, bs_rows, "Equity Capital", latest_bs) or 0.0
        reserves = col_val(bs_headers, bs_rows, "Reserves", latest_bs) or 0.0
        net_worth = eq_cap + reserves
        if net_worth > 0:
            debt_to_equity = round(borrowings / net_worth, 2)

    # Shareholding -> Promoter / FII / DII
    sh_headers, sh_rows = rows_to_map(extract_section_table(html, "shareholding"))
    prom_pct, prom_chg, fii_pct, dii_pct = 0.0, 0.0, 0.0, 0.0
    if sh_headers and len(sh_headers) >= 2:
        last_sh = sh_headers[-1]
        prev_sh = sh_headers[-5] if len(sh_headers) >= 6 else sh_headers[1]
        prom_pct = round(col_val(sh_headers, sh_rows, "Promoters", last_sh) or 0.0, 2)
        prom_prev = col_val(sh_headers, sh_rows, "Promoters", prev_sh)
        if prom_prev is not None:
            prom_chg = round(prom_pct - prom_prev, 2)
        fii_pct = round(col_val(sh_headers, sh_rows, "FII", last_sh) or 0.0, 2)
        dii_pct = round(col_val(sh_headers, sh_rows, "DII", last_sh) or 0.0, 2)

    # Annual P&L -> FY21..FY26 + FY26 structured P&L
    pl_headers, pl_rows = rows_to_map(extract_section_table(html, "profit-loss"))
    fy_map = [("Mar 2021", "FY21"), ("Mar 2022", "FY22"), ("Mar 2023", "FY23"), ("Mar 2024", "FY24"), ("Mar 2025", "FY25"), ("Mar 2026", "FY26")]
    annual_sales_hist = []
    for h_col, fy_label in fy_map:
        val = col_val(pl_headers, pl_rows, "Sales", h_col)
        if val is not None:
            annual_sales_hist.append({"fy": fy_label, "sales": int(round(val))})

    def build_pl_block(h_list: List[str], r_map: Dict[str, List[str]], cols: List[str]) -> Dict[str, Any]:
        rev = sum((col_val(h_list, r_map, "Sales", c) or 0.0) for c in cols)
        ebitda = sum((col_val(h_list, r_map, "Operating Profit", c) or 0.0) for c in cols)
        da = sum((col_val(h_list, r_map, "Depreciation", c) or 0.0) for c in cols)
        fin = sum((col_val(h_list, r_map, "Interest", c) or 0.0) for c in cols)
        oth = sum((col_val(h_list, r_map, "Other Income", c) or 0.0) for c in cols)
        pbt = sum((col_val(h_list, r_map, "Profit before tax", c) or 0.0) for c in cols)
        pat = sum((col_val(h_list, r_map, "Net Profit", c) or 0.0) for c in cols)
        eps = sum((col_val(h_list, r_map, "EPS", c) or 0.0) for c in cols)
        ebit = round(ebitda - da)
        one_offs = round(pbt - (ebit - fin + oth))
        return {
            "revenue": round(rev),
            "opCosts": round(rev - ebitda),
            "ebitda": round(ebitda),
            "da": round(da),
            "ebit": ebit,
            "finance": round(fin),
            "otherIncome": round(oth),
            "oneOffs": one_offs if abs(one_offs) > 2 else 0,
            "pbt": round(pbt),
            "tax": round(pbt - pat),
            "netProfit": round(pat),
            "eps": round(eps, 2),
        }

    q_headers, q_rows = rows_to_map(extract_section_table(html, "quarters"))
    fy26_pl = build_pl_block(pl_headers, pl_rows, ["Mar 2026"]) if "Mar 2026" in pl_headers else {}
    h1fy26_pl = build_pl_block(q_headers, q_rows, ["Jun 2025", "Sep 2025"]) if all(c in q_headers for c in ["Jun 2025", "Sep 2025"]) else {}
    h1fy27_pl = build_pl_block(q_headers, q_rows, ["Jun 2026", "Sep 2026"]) if all(c in q_headers for c in ["Jun 2026", "Sep 2026"]) else {}

    # 5Y P/E history via Screener chart API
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

    pe_history: Dict[str, Any] = {}
    if pe_vals:
        sorted_pe = sorted(v for _, v in pe_vals)
        med = round(sorted_pe[len(sorted_pe) // 2], 1)
        lo_dt, lo_val = min(pe_vals, key=lambda x: x[1])
        hi_dt, hi_val = max(pe_vals, key=lambda x: x[1])
        start_dt = datetime.datetime.strptime(pe_vals[0][0], "%Y-%m-%d")
        end_dt = datetime.datetime.strptime(pe_vals[-1][0], "%Y-%m-%d")
        span_yrs = round((end_dt - start_dt).days / 365.25, 1)
        is_full = span_yrs >= 4.7
        span_label = f"5 years ({month_fmt(pe_vals[0][0])} – {month_fmt(pe_vals[-1][0])})" if is_full else f"Since {month_fmt(pe_vals[0][0])} ({span_yrs} years)"
        pe_history = {
            "spanLabel": span_label,
            "isFullFiveYear": is_full,
            "median": med,
            "low": round(lo_val, 1),
            "lowDate": month_fmt(lo_dt),
            "high": round(hi_val, 1),
            "highDate": month_fmt(hi_dt),
            "sourceUrl": f"https://www.screener.in/company/{ticker}/consolidated/#chart",
        }

    # Documents (latest transcript, PPT, AR 2026)
    transcript_url, ppt_url, ar_url = "", "", ""
    doc_m = re.search(r'<section id="documents"[^>]*>(.*?)</section>', html, re.S)
    if doc_m:
        for href, txt in re.findall(r'<a[^>]+href="(https?://[^"]+)"[^>]*>(.*?)</a>', doc_m.group(1), re.S):
            clean = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", txt)).strip()
            if clean == "Transcript" and not transcript_url:
                transcript_url = href
            elif clean == "PPT" and not ppt_url:
                ppt_url = href
            elif "Annual Report 2026" in clean and not ar_url:
                ar_url = href

    slug = re.sub(r"[^a-z0-9]+", "-", company_name.lower()).strip("-")

    return {
        "slug": slug,
        "name": company_name,
        "ticker": ticker,
        "bseCode": bse_code,
        "screenerCid": cid,
        "marketCapCr": round(market_cap),
        "sharesCr": shares_cr,
        "fundamentals": {
            "rocePct": round(roce, 1),
            "roePct": round(roe, 1),
            "debtToEquity": debt_to_equity,
            "promoterPct": prom_pct,
            "promoter1YChange": prom_chg,
            "pledgePct": 0.0,
            "fiiPct": fii_pct,
            "diiPct": dii_pct,
        },
        "peHistory": pe_history,
        "annualSalesHistory": annual_sales_hist,
        "pl": {
            "note": "Consolidated · ₹ crore unless stated",
            "fy26": fy26_pl,
            "h1fy26": h1fy26_pl,
            "h1fy27": h1fy27_pl,
        },
        "sources": {
            "transcriptLabel": "Q2 FY27 transcript (BSE)",
            "transcriptUrl": transcript_url,
            "pptLabel": "Q2 FY27 presentation",
            "pptUrl": ppt_url,
            "resultsLabel": "Q2 FY27 results",
            "resultsUrl": f"https://www.screener.in/company/source/quarter/{cid}/9/2026/",
            "annualReportUrl": ar_url,
            "screenerUrl": url,
        },
    }


def onboard_stock(ticker: str) -> Dict[str, Any]:
    sym = ticker.strip().upper()
    market = fetch_yahoo_1y(sym)
    scr = fetch_screener_data(sym)

    scr["price"] = market["price"]
    scr["priceDate"] = market["priceDate"]
    scr["fundamentals"]["high52W"] = market["high52W"]
    scr["fundamentals"]["low52W"] = market["low52W"]
    scr["priceHistory1Y"] = market["priceHistory1Y"]
    if scr["price"] > 0 and scr["marketCapCr"] > 0:
        scr["sharesCr"] = round(scr["marketCapCr"] / scr["price"], 2)
    return scr


def main() -> int:
    parser = argparse.ArgumentParser(description="Onboard an NSE stock into QuarterNote JSON format.")
    parser.add_argument("ticker", help="NSE symbol, e.g. KAYNES, ZENTEC, TARIL, TDPOWERSYS")
    parser.add_argument("--out", help="Optional path to write JSON output instead of stdout")
    args = parser.parse_args()

    try:
        payload = onboard_stock(args.ticker)
    except Exception as exc:
        print(f"ERROR onboarding {args.ticker}: {exc}", file=sys.stderr)
        return 1

    rendered = json.dumps(payload, indent=2, ensure_ascii=False)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(rendered + "\n")
        print(f"Wrote {args.out} ({payload['name']} · ₹{payload['price']})")
    else:
        print(rendered)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
