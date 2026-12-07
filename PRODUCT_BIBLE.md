# QuarterNote — Product Bible

> **North Star:** Enable investors to **make a decision** in under 60 seconds. Never just dump data or summarize transcripts.

## Core Design Philosophy

1. **Decision-Enablement > Data-Dumping**
   - Legacy platforms (Screener.in, Trendlyne, Sovrenn) already have massive raw tables and long transcript summaries. Sophisticated investors can synthesize raw data in their heads; most investors get stuck asking "Okay, so how do I use this?"
   - Every widget on QuarterNote must answer a real decision question:
     - P&L Forecast: "If I believe X% growth and Yx P/E, what return do I make?"
     - What is Priced In?: "What growth rate is the market already demanding from today's price?"
     - H2 Ask Rate: "Is management's full-year target an easy glide or a steep hill?"
     - Congrats vs. Skepticism: "Are analysts cheering or pushing back on unresolved risks?"
     - Forensic Flags: "Are there real balance-sheet/governance red flags (negative CFO, debt surge, promoter selling, guidance cuts)?"
   - We **never** tell users "Buy" or "Sell" — we give them interactive lenses and clear visual signals so *they* can confidently decide.

2. **Show, Don't Write Essays**
   - Prefer visual meters, gauges, color-coded verdicts (`Cheap / Fair / Expensive`, `Easy glide / Steep hill`, `Convincing / Prove in H2 / Unresolved`), interactive fill-in-the-blank calculators, and scannable 1-line takeaways over paragraphs.
   - Put explanations behind clean `i` hover/focus info tooltips instead of cluttering the screen with subtext.

3. **Brutal Honesty Over Artificial Balance**
   - Never pad Green Flags and Red Flags to 4-vs-4. Valuation is a feature, not a red flag; 0% pledge is baseline normal, not a green flag.
   - Show `NA` when an order book does not exist, and omit empty quarters (`Q1/Q2`) when companies only guide annually.
   - Never use `bps` or `pp` jargon — use plain `%` and familiar Indian investor terminology (`TTM P/E`, `x TTM sales`, `50/200 DMA`, `Rs Cr`).

4. **Plain-English Naming — Zero Finance Jargon**
   - Every heading, badge, and metric must be immediately understood by someone who knows stock market basics (P/E, revenue, profit, guidance) — not just institutional analysts.
   - Never use insider jargon (`H2 Ask Rate`, `bps`, `pp`, `run-rate`, `reverse-DCF`, `TCV`) in UI labels. Use everyday language (`FY27 target progress`, `Cheap / Fair / Expensive`, `Pushback`, `39% done · 61% left`).
   - Never add redundant widgets when an existing tool already answers the question better (e.g., keep the P&L Forecast front and center instead of adding a duplicate Reverse Forecast box).

5. **Rs 0/mo-First Automated Engineering**
   - Keep data collection mechanical, reproducible, and free while scaling (Yahoo Finance 2Y daily closes for prices + 50/200 DMA, Screener public endpoints for fundamentals/CFO/5Y P/E, official BSE/IR PDFs for transcripts & Congrats Index).
   - Keep commercial upgrades (like EODHD NSE feed) cleanly pre-wired for when user scale justifies them.
