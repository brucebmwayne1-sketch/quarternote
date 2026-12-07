// QuarterNote — Verified Q2 FY27 Indian Stock Dataset
// All financial figures in ₹ crore unless stated; prices and EPS in ₹.
// Closing prices, 1Y price history, ROCE/ROE/D/E, shareholding & P/E history dated 4 Dec 2026 from Screener.in.
// Earnings-call guidance, past guidance vs actuals, and credit/governance flags sourced from BSE/NSE filings & rating agencies.

const SNAPSHOT_DATE = "2026-12-07";
const SNAPSHOT_DATE_LABEL = "7 Dec 2026";

const DISCOVERY_THEMES = [
  {
    id: "guided",
    label: "Guided compounders",
    description: "Companies with explicit forward revenue targets from management filings & Q2 FY27 calls."
  },
  {
    id: "raised",
    label: "Raised guidance",
    description: "Management lifted FY27 revenue targets (or moved to the top end) after strong H1 execution."
  },
  {
    id: "order-giants",
    label: "Big order books (≥1.5×)",
    description: "Contracted backlog exceeding 1.5× trailing 12-month revenue for multi-year visibility."
  },
  {
    id: "ai-power",
    label: "AI, Power & Defence",
    description: "Generators, transformers, liquid cooling, fuel cells & anti-drone defence systems."
  },
  {
    id: "below-median",
    label: "Below median P/E",
    description: "Companies trading below their historical 5-year (or post-listing) median P/E multiple."
  },
  {
    id: "unguided",
    label: "Benchmarks (No guide)",
    description: "Blue-chip reference compounders without formal annual revenue guidance (5Y CAGR baseline)."
  },
  {
    id: "all",
    label: "All tracked",
    description: "Complete universe spanning forward-guided companies and benchmark compounders."
  }
];

const STOCKS = [
  {
    slug: "td-power-systems",
    name: "TD Power Systems",
    ticker: "TDPOWERSYS",
    bseCode: "533553",
    sector: "Power & Data-Center Infra",
    oneLiner: "AC generators & electric motors for gas turbines, AI data centers, and renewable plants.",
    themes: ["raised", "ai-power"],
    featured: true,
    price: 684.20,
    priceDate: SNAPSHOT_DATE,
    marketCapCr: 21994,
    sharesCr: 31.28,
    ownerShareRatio: 1.0,
    fundamentals: {
      rocePct: 34.0,
      roePct: 24.7,
      debtToEquity: 0.0,
      high52W: 856,
      low52W: 301,
      promoterPct: 26.51,
      promoter1YChange: -0.36,
      pledgePct: 0.0,
      fiiPct: 22.66,
      diiPct: 29.21,
      creditRating: "CRISIL AA- / Stable"
    },
    industryBenchmark: {
      name: "Heavy Electrical Equipment",
      industryPe: 56.5,
      industryGrowthCagr: "16–18%",
      industryGrowthMid: 17,
      note: "Global gas-turbine & data-center power equipment cycle"
    },
    orderBook: {
      hasOrderBook: true,
      amountCr: 2319,
      asOf: "Sep 2026",
      inflowNote: "Q2 inflows +70% YoY"
    },
    priceHistory1Y: {
      roc12mPct: 88.65,
      roc6mPct: 3.24,
      points: [
        ["2025-12-04", 362.68], ["2025-12-19", 358.05], ["2026-01-05", 347.15], ["2026-01-19", 329.48],
        ["2026-02-04", 410.75], ["2026-02-19", 442.05], ["2026-03-04", 438.23], ["2026-03-19", 416.75],
        ["2026-04-06", 439.50], ["2026-04-20", 515.35], ["2026-05-04", 581.25], ["2026-05-19", 628.15],
        ["2026-06-04", 662.75], ["2026-06-19", 636.35], ["2026-07-06", 587.10], ["2026-07-20", 570.55],
        ["2026-08-04", 563.75], ["2026-08-19", 772.80], ["2026-09-04", 740.10], ["2026-09-18", 763.75],
        ["2026-10-05", 812.90], ["2026-10-19", 737.00], ["2026-11-04", 728.40], ["2026-11-19", 637.85],
        ["2026-12-04", 684.20]
      ]
    },
    flags: {
      green: [
        { tag: "Zero debt", detail: "D/E 0.00 · Net cash balance sheet" },
        { tag: "Credit upgrade", detail: "CRISIL AA- / Stable (A1+ short-term)" },
        { tag: "0% pledge", detail: "Promoter lock-in & warrant subscription" },
        { tag: "DII accumulation", detail: "DIIs rose to 29.2% (+1.3 pp QoQ)" },
        { tag: "Order surge", detail: "Q2 inflows +70% YoY · Siemens JV live" }
      ],
      red: [
        { tag: "Low promoter %", detail: "26.5% headline stake (after declassifications)" },
        { tag: "Export concentration", detail: "92% of H1 inflows from overseas orders" },
        { tag: "Plant setup drag", detail: "Siemens facility pre-op costs near term" },
        { tag: "Above median P/E", detail: "63.3× vs 41.2× 5Y median (+54%)" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 92,
      reliabilityLabel: "High",
      periods: [
        { period: "FY24", guided: "+12–15%", actual: "+14.8%", delta: "Beat +1.3%", status: "beat" },
        { period: "FY25", guided: "+20–25%", actual: "+27.8%", delta: "Beat +5.3%", status: "beat" },
        { period: "FY26", guided: "+20–25%", actual: "+45.2%", delta: "Beat +22.7%", status: "beat" },
        { period: "Q1 FY27", guided: "₹600 Cr", actual: "₹640 Cr", delta: "Beat +6.7%", status: "beat" },
        { period: "Q2 FY27", guided: "₹725 Cr", actual: "₹841 Cr", delta: "Beat +16.0%", status: "beat" },
        { period: "FY27E", guided: "₹2,900–3,000 Cr", actual: "₹1,481 Cr H1", delta: "50.2% done", status: "progress", progressPct: 50.2 }
      ]
    },
    peHistory: {
      spanLabel: "5 years (Dec 2021 – Dec 2026)",
      isFullFiveYear: true,
      median: 41.2,
      low: 19.2,
      lowDate: "Nov 2022",
      high: 91.5,
      highDate: "Sep 2026",
      sourceUrl: "https://www.screener.in/company/TDPOWERSYS/consolidated/#chart"
    },
    guidance: {
      status: "raised",
      statusLabel: "Guidance raised",
      revenueDisplay: "56–62%",
      revenueNote: "₹2,900–3,000 Cr FY27 · ₹3,400–3,500 Cr FY28",
      shortDetail: "56–62% · ₹2.9–3k Cr FY27",
      lines: [
        { label: "Range", value: "56–62%" },
        { label: "FY27 Guide", value: "₹2,900–3,000 Cr" },
        { label: "FY28 Guide", value: "₹3,400–3,500 Cr" }
      ],
      sortGrowthPct: 58.9,
      callLabel: "Q2 FY27 call · 13 Nov 2026",
      callUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=dab07915-b382-4b02-bbe8-f8b5724cb3c4.pdf",
      forecastRevenueRates: [
        { year: "FY27E", rate: 58.9, basis: "guided", note: "Midpoint of ₹2,900–3,000 Cr FY27 revenue guidance" },
        { year: "FY28E", rate: 16.9, basis: "guided", note: "Midpoint of initial ₹3,400–3,500 Cr FY28 guidance" },
        { year: "FY29E", rate: 16.9, basis: "carried", note: "Carries forward FY28E guided growth rate" }
      ],
      defaultMarginMode: "ebitda",
      guidedEbitdaMargin: 19.5,
      guidedEbitdaYears: ["FY27E"],
      guidedMarginNote: "19–20% EBITDA margin guidance from Q2 FY27 call",
      targets: [
        { label: "FY27 revenue", value: "₹2,900–3,000 Cr", detail: "Raised from >₹2,400 Cr (+56–62% YoY)" },
        { label: "FY28 revenue", value: "₹3,400–3,500 Cr", detail: "Initial floor; upside likely" },
        { label: "EBITDA margin", value: "19–20%", detail: ">20% once Siemens plant scales" }
      ]
    },
    whatChanged: {
      headline: "Raised FY27 revenue target to ₹2,900–3,000 Cr and put FY28 on the board.",
      summary: "Exports drove 92% of H1 inflows across AI data-center power and gas turbines (+70% YoY Q2 bookings), prompting a ₹500+ Cr FY27 upgrade.",
      catalysts: [
        "Q2 order inflows +70% YoY; visibility stretches to 2030.",
        "Siemens Energy two-pole generator JV live with bookings underway.",
        "H1 revenue ₹1,481 Cr = 50.2% of raised FY27 midpoint."
      ],
      watchouts: [
        "Siemens plant setup costs may trim near-term margins.",
        "63.3× P/E vs 41.2× 5Y median leaves less cushion.",
        "92% export inflow skew adds FX & global capex sensitivity."
      ]
    },
    trackRecord: {
      fy26Projected: "~₹1,500–1,600 Cr (+20–25% init.)",
      fy26Delivered: "₹1,856 Cr (+45.2% YoY)",
      fy26Verdict: "Beat",
      fy26Note: "Closed FY26 well ahead of early-year projections.",
      fy27TargetMidCr: 2950,
      fy27TargetLabel: "₹2,900–3,000 Cr",
      h1ActualCr: 1481,
      h1Note: "50.2% reached in H1; H2 guided at ₹725–750 Cr/qtr."
    },
    annualSalesHistory: [
      { fy: "FY21", sales: 594 },
      { fy: "FY22", sales: 797 },
      { fy: "FY23", sales: 872 },
      { fy: "FY24", sales: 1001 },
      { fy: "FY25", sales: 1279 },
      { fy: "FY26", sales: 1856 }
    ],
    pl: {
      note: "Consolidated · ₹ crore unless stated",
      fy26:  { revenue: 1856, opCosts: 1521, ebitda: 335, da: 23, ebit: 312, finance: 8,  otherIncome: 22, oneOffs: 0, pbt: 326, tax: 87,  netProfit: 239, eps: 7.64 },
      h1fy26:{ revenue: 824,  opCosts: 672,  ebitda: 152, da: 10, ebit: 142, finance: 1,  otherIncome: 8,  oneOffs: 0, pbt: 149, tax: 39,  netProfit: 110, eps: 3.53 },
      h1fy27:{ revenue: 1481, opCosts: 1186, ebitda: 295, da: 15, ebit: 280, finance: 0,  otherIncome: 5,  oneOffs: 0, pbt: 285, tax: 75,  netProfit: 210, eps: 6.70 }
    },
    sources: {
      transcriptLabel: "Q2 FY27 transcript (BSE)",
      transcriptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=dab07915-b382-4b02-bbe8-f8b5724cb3c4.pdf",
      pptLabel: "Q2 FY27 presentation",
      pptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5a12caf6-cf27-425c-8a63-9300311df871.pdf",
      resultsLabel: "Q2 FY27 results",
      resultsUrl: "https://www.screener.in/company/source/quarter/3385/9/2026/",
      annualReportUrl: "https://www.bseindia.com/xml-data/corpfiling/AttachHis/424c4c46-8b6d-4689-8ab9-68f43e6bdeaf.pdf",
      irUrl: "https://www.tdps.co.in/",
      screenerUrl: "https://www.screener.in/company/TDPOWERSYS/consolidated/"
    },
    concallIndex: {
      congrats: 10,
      count: 45,
      tone: "Bullish",
      takeaways: {
        positive: [
          "Raised FY27 revenue guidance by ₹500+ Cr to ₹2,900–3,000 Cr.",
          "Q2 order inflows surged +70% YoY on AI data-center & gas-turbine demand.",
          "Siemens Energy two-pole generator JV is live with fresh bookings underway."
        ],
        negative: [
          "Pre-operating costs for the new Siemens facility may trim near-term margins.",
          "92% of H1 inflows came from exports, keeping FX and global capex risk high.",
          "Domestic steam-turbine demand grew slower than overseas gas-turbine orders."
        ],
        neutral: [
          "Put initial FY28 revenue floor on the board at ₹3,400–3,500 Cr.",
          "Guided 19–20% EBITDA margin near term, rising >20% once new plant scales.",
          "H2 FY27 quarterly run-rate projected around ₹725–750 Cr/quarter."
        ]
      }
    },
    compareWith: ["mtar-technologies", "aeroflex-industries"]
  },
  {
    slug: "mtar-technologies",
    name: "MTAR Technologies",
    ticker: "MTARTECH",
    bseCode: "543270",
    sector: "Clean Energy & Defence",
    oneLiner: "Precision components for solid-oxide fuel cells, civil nuclear, aerospace, and defence.",
    themes: ["order-giants", "ai-power"],
    featured: false,
    price: 7019.00,
    priceDate: SNAPSHOT_DATE,
    marketCapCr: 21590,
    sharesCr: 3.076,
    ownerShareRatio: 1.0,
    fundamentals: {
      rocePct: 15.1,
      roePct: 12.4,
      debtToEquity: 0.46,
      high52W: 8715,
      low52W: 2238,
      promoterPct: 29.23,
      promoter1YChange: -2.18,
      pledgePct: 0.52,
      fiiPct: 20.87,
      diiPct: 27.09,
      creditRating: "ICRA A+ / Stable"
    },
    industryBenchmark: {
      name: "Precision Engg & Clean Energy",
      industryPe: 109.5,
      industryGrowthCagr: "20–25%",
      industryGrowthMid: 22.5,
      note: "Defence, nuclear & global fuel-cell supply chain"
    },
    orderBook: {
      hasOrderBook: true,
      amountCr: 5977,
      asOf: "Sep 2026",
      inflowNote: "2× since Mar '26"
    },
    priceHistory1Y: {
      roc12mPct: 178.73,
      roc6mPct: -9.50,
      points: [
        ["2025-12-04", 2518.2], ["2025-12-19", 2339.4], ["2026-01-05", 2473.9], ["2026-01-19", 2646.9],
        ["2026-02-04", 3391.9], ["2026-02-19", 3647.9], ["2026-03-04", 3504.5], ["2026-03-19", 3492.5],
        ["2026-04-06", 3624.5], ["2026-04-20", 4942.0], ["2026-05-04", 6127.5], ["2026-05-19", 6810.0],
        ["2026-06-04", 7755.5], ["2026-06-19", 8374.5], ["2026-07-06", 7047.0], ["2026-07-20", 5744.0],
        ["2026-08-04", 6312.5], ["2026-08-19", 6918.5], ["2026-09-04", 7161.0], ["2026-09-18", 7202.0],
        ["2026-10-05", 7654.0], ["2026-10-19", 7178.0], ["2026-11-04", 6036.5], ["2026-11-19", 5954.0],
        ["2026-12-04", 7019.0]
      ]
    },
    flags: {
      green: [
        { tag: "Credit upgrade", detail: "ICRA A+ / Stable on order surge" },
        { tag: "Pledge released", detail: "Encumbered shares cut down to ~0.52%" },
        { tag: "Working capital fix", detail: "Dropped from 172 days → 50 days in Q2" },
        { tag: "Massive backlog", detail: "Order book ₹5,976.5 Cr (6.8× FY26 sales)" }
      ],
      red: [
        { tag: "Promoter selling", detail: "Promoter stake trimmed -2.18 pp YoY (to 29.2%)" },
        { tag: "Past guidance cuts", detail: "Missed & cut FY24–FY25 revenue/margin guides" },
        { tag: "Residual pledge", detail: "~0.52% equity remains pledged" },
        { tag: "Client concentration", detail: "Heavy reliance on Bloom Energy dispatches" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 54,
      reliabilityLabel: "Mixed",
      periods: [
        { period: "FY24", guided: "+45–50%", actual: "+1.2%", delta: "Missed -46.3%", status: "miss" },
        { period: "FY25", guided: "+30–35%", actual: "+16.4%", delta: "Missed -16.1%", status: "miss" },
        { period: "FY26", guided: "+25–30%", actual: "+29.6%", delta: "Beat +2.1%", status: "beat" },
        { period: "Q1 FY27", guided: "No guide", actual: "₹361 Cr (+130%)", delta: "—", status: "none" },
        { period: "Q2 FY27", guided: "24% EBITDA", actual: "₹407 Cr (24.4%)", delta: "Beat +0.4%", status: "beat" },
        { period: "FY27E", guided: "+80% (₹1,577 Cr)", actual: "₹768 Cr H1", delta: "48.7% done", status: "progress", progressPct: 48.7 }
      ]
    },
    peHistory: {
      spanLabel: "5 years (Dec 2021 – Dec 2026)",
      isFullFiveYear: true,
      median: 93.5,
      low: 52.8,
      lowDate: "Mar 2023",
      high: 496.2,
      highDate: "Jun 2026",
      sourceUrl: "https://www.screener.in/company/MTARTECH/consolidated/#chart"
    },
    guidance: {
      status: "maintained",
      statusLabel: "Guidance maintained",
      revenueDisplay: "80%",
      revenueNote: "Management expects to exceed",
      shortDetail: "Expects to beat · ₹1,577 Cr",
      lines: [
        { label: "FY27 Guide", value: "₹1,577 Cr (+80%)" },
        { label: "EBITDA Guide", value: "24% (may beat)" }
      ],
      sortGrowthPct: 80.0,
      callLabel: "Q2 FY27 call · 30 Oct 2026",
      callUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=315a79b0-dc7d-4251-a6c8-3bb01c937c99.pdf",
      forecastRevenueRates: [
        { year: "FY27E", rate: 80.0, basis: "guided", note: "80% FY27 revenue growth guidance reaffirmed on Q2 FY27 call" },
        { year: "FY28E", rate: 80.0, basis: "carried", note: "Carries forward FY27E guided growth rate" },
        { year: "FY29E", rate: 80.0, basis: "carried", note: "Carries forward FY28E growth rate" }
      ],
      defaultMarginMode: "ebitda",
      guidedEbitdaMargin: 24.0,
      guidedEbitdaYears: ["FY27E"],
      guidedMarginNote: "24% FY27 EBITDA margin guidance from Q2 FY27 call",
      targets: [
        { label: "FY27 revenue growth", value: "80%", detail: "Reaffirmed; management expects to beat" },
        { label: "FY27 EBITDA margin", value: "24%", detail: "H1 already hit 24.0%" },
        { label: "FY27 ROCE target", value: "~23%", detail: "WC days cut 172 → 50" }
      ]
    },
    whatChanged: {
      headline: "Reaffirmed 80% FY27 growth target as order book swelled to ₹5,977 Cr.",
      summary: "Q2 revenue tripled YoY to ₹406.8 Cr at 24.4% EBITDA margin; management expects to exceed both 80% growth and 24% margin.",
      catalysts: [
        "Order book more than doubled since March to ₹5,976.5 Cr.",
        "Working capital days compressed from 172 to 50.",
        "H1 revenue ₹768 Cr (+163% YoY) = 48.7% of FY27 goal."
      ],
      watchouts: [
        "Past FY24–FY25 guidance cuts urge caution beyond FY27.",
        "Promoters trimmed stake by 2.18 pp YoY.",
        "114.2× trailing P/E prices in flawless multi-year execution."
      ]
    },
    trackRecord: {
      fy26Projected: "+25–30% revenue & 20–21% EBITDA",
      fy26Delivered: "₹876 Cr (+29.6%), 19.5% EBITDA",
      fy26Verdict: "Met",
      fy26Note: "Hit revenue target; EBITDA finished ~0.5% shy.",
      fy27TargetMidCr: 1577,
      fy27TargetLabel: "₹1,577 Cr (+80%)",
      h1ActualCr: 768,
      h1Note: "48.7% achieved in H1; H2 carries heavier dispatches."
    },
    annualSalesHistory: [
      { fy: "FY21", sales: 246 },
      { fy: "FY22", sales: 322 },
      { fy: "FY23", sales: 574 },
      { fy: "FY24", sales: 581 },
      { fy: "FY25", sales: 676 },
      { fy: "FY26", sales: 876 }
    ],
    pl: {
      note: "Consolidated · ₹ crore unless stated (trailing P/E reflects filed H1 FY27)",
      fy26:  { revenue: 876, opCosts: 705, ebitda: 171, da: 35, ebit: 136, finance: 29, otherIncome: 23, oneOffs: -4, pbt: 126, tax: 32, netProfit: 94,  eps: 30.57 },
      h1fy26:{ revenue: 292, opCosts: 247, ebitda: 45,  da: 17, ebit: 28,  finance: 12, otherIncome: 4,  oneOffs: 0,  pbt: 20,  tax: 5,  netProfit: 15,  eps: 4.89 },
      h1fy27:{ revenue: 768, opCosts: 583, ebitda: 184, da: 21, ebit: 163, finance: 32, otherIncome: 16, oneOffs: 0,  pbt: 148, tax: 38, netProfit: 110, eps: 35.78 }
    },
    sources: {
      transcriptLabel: "Q2 FY27 transcript (BSE)",
      transcriptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=315a79b0-dc7d-4251-a6c8-3bb01c937c99.pdf",
      pptLabel: "Q2 FY27 presentation",
      pptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8bb8233b-c500-40b9-b1f4-46c4b4923074.pdf",
      resultsLabel: "MTAR IR filings",
      resultsUrl: "https://www.mtar.in/",
      annualReportUrl: "https://www.bseindia.com/xml-data/corpfiling/AttachHis/99b4f1ca-070a-4ee0-b54e-37e99d14d78b.pdf",
      irUrl: "https://www.mtar.in/",
      screenerUrl: "https://www.screener.in/company/MTARTECH/consolidated/"
    },
    concallIndex: {
      congrats: 5,
      count: 28,
      tone: "Bullish",
      takeaways: {
        positive: [
          "Order book doubled since March to ₹5,977 Cr across clean energy & nuclear.",
          "Q2 sales tripled YoY to ₹407 Cr at 24.4% EBITDA margin; expects to beat FY27 guide.",
          "Working capital cycle compressed sharply from 172 days down to 50 days."
        ],
        negative: [
          "Customer concentration remains elevated around Bloom Energy fuel-cell dispatches.",
          "Past FY24–FY25 guidance cuts still weigh on multi-year forecasting credibility.",
          "Finance costs stepped up in H1 to fund rapid raw-material mobilization."
        ],
        neutral: [
          "Reaffirmed 80% FY27 revenue growth and 24% EBITDA margin targets.",
          "Targeting ~23% ROCE in FY27 as plant utilization climbs across Hyderabad units.",
          "H2 FY27 scheduled to carry heavier nuclear and aerospace dispatch milestones."
        ]
      }
    },
    compareWith: ["td-power-systems", "syrma-sgs"]
  },
  {
    slug: "aeroflex-industries",
    name: "Aeroflex Industries",
    ticker: "AEROFLEX",
    bseCode: "543972",
    sector: "Industrial Flow & Liquid Cooling",
    oneLiner: "Stainless-steel flexible hoses and AI data-center liquid-cooling skids.",
    themes: ["raised", "ai-power"],
    featured: false,
    price: 505.50,
    priceDate: SNAPSHOT_DATE,
    marketCapCr: 6689,
    sharesCr: 13.23,
    ownerShareRatio: 1.0,
    fundamentals: {
      rocePct: 18.9,
      roePct: 14.1,
      debtToEquity: 0.05,
      high52W: 614,
      low52W: 158,
      promoterPct: 65.47,
      promoter1YChange: -1.52,
      pledgePct: 0.0,
      fiiPct: 3.93,
      diiPct: 1.42,
      creditRating: "Investment Grade · Low Debt"
    },
    industryBenchmark: {
      name: "Industrial Flow & Cooling",
      industryPe: 39.1,
      industryGrowthCagr: "14–16%",
      industryGrowthMid: 15,
      note: "Industrial steel products (liquid cooling growing faster)"
    },
    orderBook: {
      hasOrderBook: false,
      amountCr: null,
      modelLabel: "3M rolling",
      inflowNote: "Short-cycle skids & hoses"
    },
    priceHistory1Y: {
      roc12mPct: 183.48,
      roc6mPct: 15.04,
      points: [
        ["2025-12-04", 178.32], ["2025-12-19", 193.69], ["2026-01-05", 200.22], ["2026-01-19", 173.61],
        ["2026-02-04", 188.38], ["2026-02-19", 228.36], ["2026-03-04", 218.22], ["2026-03-19", 230.66],
        ["2026-04-06", 255.15], ["2026-04-20", 300.89], ["2026-05-04", 302.35], ["2026-05-19", 381.80],
        ["2026-06-04", 439.40], ["2026-06-19", 507.25], ["2026-07-06", 458.95], ["2026-07-20", 406.25],
        ["2026-08-04", 463.80], ["2026-08-19", 474.15], ["2026-09-04", 537.45], ["2026-09-18", 510.90],
        ["2026-10-05", 544.35], ["2026-10-19", 505.20], ["2026-11-04", 567.20], ["2026-11-19", 489.60],
        ["2026-12-04", 505.50]
      ]
    },
    flags: {
      green: [
        { tag: "0% pledge", detail: "65.5% promoter holding completely unencumbered" },
        { tag: "Near debt-free", detail: "D/E just 0.05 (₹24 Cr borrowings vs ₹497 Cr equity)" },
        { tag: "AI cooling ramp", detail: "24% of H1 sales · 12k skids hit ahead of plan" },
        { tag: "₹202 Cr capex", detail: "Adds ₹500–550 Cr peak revenue potential" }
      ],
      red: [
        { tag: "Accounting shift", detail: "WDV → SLM depreciation lifted Q2 FY27 PAT" },
        { tag: "Promoter trim", detail: "Promoter stake down -1.52 pp YoY (67.0% → 65.5%)" },
        { tag: "Premium to peers", detail: "75.1× P/E vs 39.1× industry P/E (+92%)" },
        { tag: "Low DII/FII base", detail: "Combined institutional holding only ~5.4%" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 80,
      reliabilityLabel: "Good",
      periods: [
        { period: "FY24", guided: "+18–20%", actual: "+18.2%", delta: "Met", status: "met" },
        { period: "FY25", guided: "+15–20%", actual: "+18.2%", delta: "Beat +0.7%", status: "beat" },
        { period: "FY26", guided: "+15–18%", actual: "+17.5%", delta: "Met", status: "met" },
        { period: "Q1 FY27", guided: "No guide", actual: "₹145 Cr (+73%)", delta: "—", status: "none" },
        { period: "Q2 FY27", guided: "₹200 Cr", actual: "₹207 Cr (+87%)", delta: "Beat +3.5%", status: "beat" },
        { period: "FY27E", guided: "₹715–725 Cr", actual: "₹352 Cr H1", delta: "48.9% done", status: "progress", progressPct: 48.9 }
      ]
    },
    peHistory: {
      spanLabel: "Since Sep 2023 listing (3.3 years)",
      isFullFiveYear: false,
      median: 52.8,
      low: 35.5,
      lowDate: "Mar 2024",
      high: 120.9,
      highDate: "Jun 2026",
      sourceUrl: "https://www.screener.in/company/AEROFLEX/consolidated/#chart"
    },
    guidance: {
      status: "raised",
      statusLabel: "Guidance raised",
      revenueDisplay: "~60–63%",
      revenueNote: "₹715–725 Cr FY27 · ₹1,500 Cr FY30 goal",
      shortDetail: "60–63% · ₹715–725 Cr FY27",
      lines: [
        { label: "Range", value: "60–63%" },
        { label: "FY27 Guide", value: "₹715–725 Cr" },
        { label: "FY30 Goal", value: "₹1,500 Cr" }
      ],
      sortGrowthPct: 62.9,
      callLabel: "Q2 FY27 call · 29 Oct 2026",
      callUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c26bfa06-ac5f-4156-9e28-7c1839fbbf9f.pdf",
      forecastRevenueRates: [
        { year: "FY27E", rate: 62.9, basis: "guided", note: "Midpoint of raised ₹715–725 Cr FY27 revenue outlook" },
        { year: "FY28E", rate: 62.9, basis: "carried", note: "Carries forward FY27E guided growth rate" },
        { year: "FY29E", rate: 62.9, basis: "carried", note: "Carries forward FY28E growth rate" }
      ],
      defaultMarginMode: "ebitda",
      guidedEbitdaMargin: 23.5,
      guidedEbitdaYears: ["FY27E"],
      guidedMarginNote: "~23–24% EBITDA margin supported by liquid-cooling mix",
      targets: [
        { label: "FY27 revenue", value: "₹715–725 Cr", detail: "Raised to ~63% YoY after first ₹200 Cr qtr" },
        { label: "FY30 goal", value: "₹1,500 Cr", detail: "Backed by ₹202 Cr capex through Mar 2028" },
        { label: "Liquid cooling", value: "24% of H1", detail: "12k skids active; scaling to 30k" }
      ]
    },
    whatChanged: {
      headline: "Crossed ₹200 Cr in a quarter for the first time and raised FY27 guidance to ₹715–725 Cr.",
      summary: "AI liquid-cooling skids hit 24% of H1 revenue, driving +87% YoY Q2 sales and a ₹202 Cr expansion roadmap.",
      catalysts: [
        "12,000 liquid-cooling skids achieved ahead of plan.",
        "₹202 Cr capex adds ₹500–550 Cr peak revenue capacity.",
        "H1 revenue ₹352 Cr (+81% YoY) tracks on schedule."
      ],
      watchouts: [
        "WDV → SLM depreciation change flattered Q2 PAT.",
        "75.1× P/E vs 39.1× industry P/E.",
        "Promoter stake trimmed 1.52 pp YoY."
      ]
    },
    trackRecord: {
      fy26Projected: "Steady double-digit compounding",
      fy26Delivered: "₹442 Cr (+17.5% YoY)",
      fy26Verdict: "Met",
      fy26Note: "Steady FY26 before liquid-cooling orders inflected in H1 FY27.",
      fy27TargetMidCr: 720,
      fy27TargetLabel: "₹715–725 Cr",
      h1ActualCr: 352,
      h1Note: "48.9% reached in H1; Q2 run-rate crossed ₹207 Cr/qtr."
    },
    annualSalesHistory: [
      { fy: "FY21", sales: 144 },
      { fy: "FY22", sales: 241 },
      { fy: "FY23", sales: 269 },
      { fy: "FY24", sales: 318 },
      { fy: "FY25", sales: 376 },
      { fy: "FY26", sales: 442 }
    ],
    pl: {
      note: "Consolidated · ₹ crore unless stated (H1 FY27 D&A reflects WDV → SLM shift)",
      fy26:  { revenue: 442, opCosts: 342, ebitda: 100, da: 26, ebit: 74, finance: 2, otherIncome: 2, oneOffs: 0, pbt: 74, tax: 18, netProfit: 56, eps: 4.20 },
      h1fy26:{ revenue: 195, opCosts: 154, ebitda: 41,  da: 12, ebit: 29, finance: 0, otherIncome: 1, oneOffs: 0, pbt: 30, tax: 9,  netProfit: 21, eps: 1.65 },
      h1fy27:{ revenue: 352, opCosts: 269, ebitda: 83,  da: 8,  ebit: 75, finance: 1, otherIncome: 2, oneOffs: 0, pbt: 76, tax: 20, netProfit: 56, eps: 4.18 }
    },
    sources: {
      transcriptLabel: "Q2 FY27 transcript (BSE)",
      transcriptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c26bfa06-ac5f-4156-9e28-7c1839fbbf9f.pdf",
      pptLabel: "Q2 FY27 presentation",
      pptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e1a520e0-0759-4e33-9459-54e5f41143d2.pdf",
      resultsLabel: "Q2 FY27 results",
      resultsUrl: "https://www.screener.in/company/source/quarter/1284464/9/2026/",
      annualReportUrl: "https://www.bseindia.com/xml-data/corpfiling/AttachHis/495241e9-b8bc-421c-a545-e105b1907145.pdf",
      irUrl: "https://www.aeroflexindia.com/",
      screenerUrl: "https://www.screener.in/company/AEROFLEX/consolidated/"
    },
    concallIndex: {
      congrats: 8,
      count: 16,
      tone: "Bullish",
      takeaways: {
        positive: [
          "Crossed ₹200 Cr quarterly sales for the first time (₹207 Cr, +87% YoY).",
          "AI data-center liquid-cooling skids reached 24% of H1 sales ahead of schedule.",
          "Raised FY27 revenue guidance to ₹715–725 Cr (+60–63% YoY)."
        ],
        negative: [
          "Depreciation method change (WDV to SLM) flattered reported Q2 net profit.",
          "Legacy flexible-hose exports face routine global industrial tariff/freight swings.",
          "Short-cycle ordering limits visibility beyond a 3-month rolling schedule."
        ],
        neutral: [
          "Approved ₹202 Cr capex plan through Mar 2028 adding ₹500–550 Cr peak revenue.",
          "Scaling liquid-cooling skid capacity from 12,000 units toward 30,000 units.",
          "Reiterated long-term ₹1,500 Cr FY30 revenue aspiration."
        ]
      }
    },
    compareWith: ["td-power-systems", "aditya-infotech"]
  },
  {
    slug: "aditya-infotech",
    name: "Aditya Infotech (CP PLUS)",
    ticker: "CPPLUS",
    bseCode: "544466",
    sector: "Video Security & Surveillance",
    oneLiner: "Maker of CP PLUS, India's #1 CCTV & video surveillance brand (~42% share).",
    themes: ["raised", "below-median"],
    featured: false,
    price: 4194.00,
    priceDate: SNAPSHOT_DATE,
    marketCapCr: 51450,
    sharesCr: 12.27,
    ownerShareRatio: 1.0,
    fundamentals: {
      rocePct: 28.6,
      roePct: 25.4,
      debtToEquity: 0.11,
      high52W: 4620,
      low52W: 1348,
      promoterPct: 71.80,
      promoter1YChange: -5.32,
      pledgePct: 0.0,
      fiiPct: 6.78,
      diiPct: 16.12,
      creditRating: "CRISIL A / CARE A"
    },
    industryBenchmark: {
      name: "Electronic Security & Surveillance",
      industryPe: 70.3,
      industryGrowthCagr: "22–26%",
      industryGrowthMid: 24,
      note: "STQC localization & Indian CCTV consolidation wave"
    },
    orderBook: {
      hasOrderBook: false,
      amountCr: null,
      modelLabel: "Channel / B2C",
      inflowNote: "42% CCTV market share"
    },
    priceHistory1Y: {
      roc12mPct: 176.72,
      roc6mPct: 18.55,
      points: [
        ["2025-12-04", 1515.6], ["2025-12-19", 1559.4], ["2026-01-05", 1465.0], ["2026-01-19", 1385.0],
        ["2026-02-04", 1557.0], ["2026-02-19", 1553.9], ["2026-03-04", 1685.7], ["2026-03-19", 1674.5],
        ["2026-04-06", 1815.9], ["2026-04-20", 2273.8], ["2026-05-04", 2395.8], ["2026-05-19", 2375.1],
        ["2026-06-04", 3537.6], ["2026-06-19", 3637.8], ["2026-07-06", 3611.4], ["2026-07-20", 3565.9],
        ["2026-08-04", 3499.2], ["2026-08-19", 3303.5], ["2026-09-04", 3704.6], ["2026-09-18", 3355.1],
        ["2026-10-05", 3989.5], ["2026-10-19", 4010.0], ["2026-11-04", 3999.8], ["2026-11-19", 4023.2],
        ["2026-12-04", 4194.0]
      ]
    },
    flags: {
      green: [
        { tag: "0% pledge", detail: "71.8% promoter stake with zero shares pledged" },
        { tag: "Debt-free Oct '26", detail: "₹1,500 Cr QIP cleared debt → >₹1,000 Cr net cash" },
        { tag: "High ROCE / ROE", detail: "28.6% ROCE & 25.4% ROE · 42% market share" },
        { tag: "Below post-IPO med", detail: "84.8× P/E vs 95.4× post-IPO median" }
      ],
      red: [
        { tag: "Plant fire losses", detail: "₹34.4 Cr Q2 Kadapa fire charge (+ FY25 warehouse fire)" },
        { tag: "QIP stake dilution", detail: "Promoter % fell -5.32 pp YoY via ₹1,500 Cr QIP" },
        { tag: "H2 margin cool-off", detail: "Guided 14–15% EBITDA vs Q2 peak 17.4%" },
        { tag: "Short listing history", detail: "Listed Aug 2025 (no full 5Y public track record)" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 86,
      reliabilityLabel: "High",
      periods: [
        { period: "FY24", guided: "Pre-IPO", actual: "₹2,782 Cr (+22%)", delta: "—", status: "none" },
        { period: "FY25", guided: "Pre-IPO", actual: "₹3,112 Cr (+12%)", delta: "—", status: "none" },
        { period: "FY26", guided: "₹3,900–4,100 Cr", actual: "₹4,221 Cr (+36%)", delta: "Beat +5.5%", status: "beat" },
        { period: "Q1 FY27", guided: "No guide", actual: "₹1,402 Cr (+89%)", delta: "—", status: "none" },
        { period: "Q2 FY27", guided: "14–15% EBITDA", actual: "₹1,746 Cr (17.4%)", delta: "Beat +2.9%", status: "beat" },
        { period: "FY27E", guided: "₹6,500–6,800 Cr", actual: "₹3,148 Cr H1", delta: "47.3% done", status: "progress", progressPct: 47.3 }
      ]
    },
    peHistory: {
      spanLabel: "Since Aug 2025 IPO (1.3 years)",
      isFullFiveYear: false,
      median: 95.4,
      low: 69.6,
      lowDate: "Feb 2026",
      high: 119.3,
      highDate: "Aug 2026",
      sourceUrl: "https://www.screener.in/company/CPPLUS/consolidated/#chart"
    },
    guidance: {
      status: "raised",
      statusLabel: "Guidance raised",
      revenueDisplay: "54–61%",
      revenueNote: "₹6,500–6,800 Cr FY27 · 9–10% PAT margin",
      shortDetail: "54–61% · ₹6.5–6.8k Cr FY27",
      lines: [
        { label: "Range", value: "54–61%" },
        { label: "FY27 Guide", value: "₹6,500–6,800 Cr" },
        { label: "PAT Margin", value: "9–10%" }
      ],
      sortGrowthPct: 57.5,
      callLabel: "Q2 FY27 call · 6 Nov 2026",
      callUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c1903e99-00a8-4d4d-8707-e38e4a52474a.pdf",
      forecastRevenueRates: [
        { year: "FY27E", rate: 57.5, basis: "guided", note: "Midpoint of raised ₹6,500–6,800 Cr FY27 guidance" },
        { year: "FY28E", rate: 57.5, basis: "carried", note: "Carries forward FY27E guided growth rate" },
        { year: "FY29E", rate: 57.5, basis: "carried", note: "Carries forward FY28E growth rate" }
      ],
      defaultMarginMode: "ebitda",
      guidedEbitdaMargin: 14.5,
      guidedEbitdaYears: ["FY27E"],
      guidedMarginNote: "14–15% FY27 EBITDA margin guidance (PAT margin 9–10%)",
      targets: [
        { label: "FY27 revenue", value: "₹6,500–6,800 Cr", detail: "Raised to 54–61% YoY on STQC shift" },
        { label: "FY27 EBITDA margin", value: "14–15%", detail: "Normalizing in H2 from Q2's 17.4%" },
        { label: "FY27 PAT margin", value: "9–10%", detail: "Lifted after debt elimination" }
      ]
    },
    whatChanged: {
      headline: "Lifted FY27 revenue target to ₹6,500–6,800 Cr and turned net-cash after ₹1,500 Cr QIP.",
      summary: "Q2 sales jumped 90% YoY to ₹1,746 Cr as STQC compliance boosted CP PLUS to ~42% share; QIP cleared all debt.",
      catalysts: [
        "Debt fully repaid by Oct 2026 (>₹1,000 Cr net cash).",
        "₹650 Cr capex scaling Kadapa & Greater Noida plants.",
        "Adjusted Q2 PAT (ex-fire) surged 214% YoY to ₹220 Cr."
      ],
      watchouts: [
        "₹34.4 Cr exceptional charge from Kadapa plant fire.",
        "H2 EBITDA margins guided down from Q2's 17.4%.",
        "Post-IPO P/E history only covers 1.3 years."
      ]
    },
    trackRecord: {
      fy26Projected: "~₹3,900–4,100 Cr post-IPO scale",
      fy26Delivered: "₹4,221 Cr (+35.6% YoY)",
      fy26Verdict: "Beat",
      fy26Note: "Closed FY26 above ₹4,200 Cr with Q4 up 45.5% YoY.",
      fy27TargetMidCr: 6650,
      fy27TargetLabel: "₹6,500–6,800 Cr",
      h1ActualCr: 3148,
      h1Note: "47.3% reached in H1; Q2 alone hit ₹1,746 Cr."
    },
    annualSalesHistory: [
      { fy: "FY21", sales: 1149 },
      { fy: "FY22", sales: 1646 },
      { fy: "FY23", sales: 2285 },
      { fy: "FY24", sales: 2782 },
      { fy: "FY25", sales: 3112 },
      { fy: "FY26", sales: 4221 }
    ],
    pl: {
      note: "Consolidated · ₹ crore unless stated (forecast EPS uses post-QIP 12.27 Cr shares)",
      fy26:  { revenue: 4221, opCosts: 3655, ebitda: 566, da: 56, ebit: 510, finance: 30, otherIncome: 13, oneOffs: 0,   pbt: 493, tax: 125, netProfit: 368, eps: 31.24 },
      h1fy26:{ revenue: 1660, opCosts: 1490, ebitda: 170, da: 21, ebit: 149, finance: 18, otherIncome: 7,  oneOffs: 0,   pbt: 138, tax: 35,  netProfit: 103, eps: 8.96 },
      h1fy27:{ revenue: 3148, opCosts: 2642, ebitda: 507, da: 28, ebit: 479, finance: 10, otherIncome: 8,  oneOffs: -34, pbt: 443, tax: 115, netProfit: 328, eps: 27.20 }
    },
    sources: {
      transcriptLabel: "Q2 FY27 transcript (BSE)",
      transcriptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c1903e99-00a8-4d4d-8707-e38e4a52474a.pdf",
      pptLabel: "Q2 FY27 presentation",
      pptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=46823a7d-6dc1-415f-8023-72ef1c3bf70b.pdf",
      resultsLabel: "Q2 FY27 results",
      resultsUrl: "https://www.screener.in/company/source/quarter/1285570/9/2026/",
      annualReportUrl: "https://www.bseindia.com/xml-data/corpfiling/AttachHis/145d752e-658e-4c6f-b8e5-b03fc587004a.pdf",
      irUrl: "https://www.adityagroup.com/",
      screenerUrl: "https://www.screener.in/company/CPPLUS/consolidated/"
    },
    concallIndex: {
      congrats: 4,
      count: 6,
      tone: "Bullish",
      takeaways: {
        positive: [
          "Lifted FY27 revenue guidance to ₹6,500–6,800 Cr (+54–61% YoY).",
          "Turned debt-free with >₹1,000 Cr net cash after completing ₹1,500 Cr QIP.",
          "STQC compliance shift expanded CP PLUS share to ~42% with Q2 sales +90% YoY."
        ],
        negative: [
          "Booked ₹34.4 Cr exceptional charge from Kadapa plant fire (insurance pending).",
          "Guided H2 EBITDA margin to normalize to 14–15% vs Q2's peak 17.4%.",
          "QIP diluted promoter holding by 5.3% over the past year."
        ],
        neutral: [
          "Deploying ₹650 Cr capex to expand Kadapa and Greater Noida manufacturing lines.",
          "Guided FY27 PAT margin of 9–10% aided by lower interest costs.",
          "Distribution-led CCTV model operates without a formal order backlog."
        ]
      }
    },
    compareWith: ["syrma-sgs", "polycab-india"]
  },
  {
    slug: "syrma-sgs",
    name: "Syrma SGS Technology",
    ticker: "SYRMA",
    bseCode: "543573",
    sector: "Electronics Manufacturing (EMS)",
    oneLiner: "Contract-manufactures electronics & ODM assemblies across auto, industrial, and healthcare.",
    themes: ["raised"],
    featured: false,
    price: 1608.30,
    priceDate: SNAPSHOT_DATE,
    marketCapCr: 31013,
    sharesCr: 19.28,
    ownerShareRatio: 0.935,
    fundamentals: {
      rocePct: 16.8,
      roePct: 14.0,
      debtToEquity: 0.27,
      high52W: 1823,
      low52W: 634,
      promoterPct: 41.72,
      promoter1YChange: -1.26,
      pledgePct: 0.0,
      fiiPct: 9.52,
      diiPct: 14.47,
      creditRating: "IND AA / Stable"
    },
    industryBenchmark: {
      name: "Indian EMS & Electronics",
      industryPe: 71.4,
      industryGrowthCagr: "28–32%",
      industryGrowthMid: 30,
      note: "PLI-backed domestic electronics manufacturing boom"
    },
    orderBook: {
      hasOrderBook: true,
      amountCr: 7420,
      asOf: "Sep 2026",
      inflowNote: "Exports >₹1,700 Cr FY27"
    },
    priceHistory1Y: {
      roc12mPct: 104.55,
      roc6mPct: 31.66,
      points: [
        ["2025-12-04", 786.25], ["2025-12-19", 729.70], ["2026-01-05", 750.25], ["2026-01-19", 685.65],
        ["2026-02-04", 850.20], ["2026-02-19", 841.15], ["2026-03-04", 738.85], ["2026-03-19", 757.90],
        ["2026-04-06", 808.50], ["2026-04-20", 963.35], ["2026-05-04", 1018.55], ["2026-05-19", 984.15],
        ["2026-06-04", 1221.60], ["2026-06-19", 1334.00], ["2026-07-06", 1391.10], ["2026-07-20", 1340.80],
        ["2026-08-04", 1421.60], ["2026-08-19", 1494.80], ["2026-09-04", 1457.30], ["2026-09-18", 1728.90],
        ["2026-10-05", 1700.40], ["2026-10-19", 1547.60], ["2026-11-04", 1512.60], ["2026-11-19", 1517.00],
        ["2026-12-04", 1608.30]
      ]
    },
    flags: {
      green: [
        { tag: "IND AA / Stable", detail: "Strong investment-grade rating by India Ratings" },
        { tag: "0% pledge", detail: "Tandon Group 41.7% stake fully unpledged" },
        { tag: "Net cash ₹258 Cr", detail: "Working capital improved to 63 days" },
        { tag: "₹7,420 Cr order book", detail: "Exports raised >₹1,700 Cr for FY27" }
      ],
      red: [
        { tag: "FY26 sales miss", detail: "27.2% headline growth vs ~30% guide (pruned consumer)" },
        { tag: "Margin slip", detail: "Q2 EBITDA margin -0.3% YoY to 9.7% (chip pass-through)" },
        { tag: "ESOP / stake drift", detail: "Promoter % eased -1.26 pp YoY via ESOPs/trust" },
        { tag: "Heavy PCB capex", detail: "Multi-layer PCB backward integration execution risk" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 76,
      reliabilityLabel: "Good",
      periods: [
        { period: "FY24", guided: "+40–45%", actual: "+54.0%", delta: "Beat +11.5%", status: "beat" },
        { period: "FY25", guided: "+35–40%", actual: "+20.1%", delta: "Missed -17.4%", status: "miss" },
        { period: "FY26", guided: "+30%", actual: "+27.2%", delta: "Missed -2.8%", status: "miss" },
        { period: "Q1 FY27", guided: "No guide", actual: "₹1,589 Cr (+68%)", delta: "—", status: "none" },
        { period: "Q2 FY27", guided: "10% EBITDA", actual: "₹1,990 Cr (9.7%)", delta: "Met -0.3%", status: "met" },
        { period: "FY27E", guided: "+40–45% (₹6,867 Cr)", actual: "₹3,579 Cr H1", delta: "52.1% done", status: "progress", progressPct: 52.1 }
      ]
    },
    peHistory: {
      spanLabel: "Since Aug 2022 listing (4.3 years)",
      isFullFiveYear: false,
      median: 71.2,
      low: 48.7,
      lowDate: "May 2023",
      high: 105.5,
      highDate: "Jan 2025",
      sourceUrl: "https://www.screener.in/company/SYRMA/consolidated/#chart"
    },
    guidance: {
      status: "raised",
      statusLabel: "Guidance raised",
      revenueDisplay: "40–45%",
      revenueNote: "Up from 35%+ · 30–35% 3–5Y CAGR",
      shortDetail: "40–45% · 30–35% 3–5Y",
      lines: [
        { label: "FY27 Guide", value: "40–45% (₹6,867 Cr)" },
        { label: "3–5Y CAGR", value: "30–35% ($1B FY28)" }
      ],
      sortGrowthPct: 42.5,
      callLabel: "Q2 FY27 call · Nov 2026",
      callUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=57d2288c-61ce-4573-b2ea-d6140b9b2eac.pdf",
      forecastRevenueRates: [
        { year: "FY27E", rate: 42.5, basis: "guided", note: "Midpoint of raised 40–45% FY27 growth guidance" },
        { year: "FY28E", rate: 32.5, basis: "guided", note: "Midpoint of 30–35% 3–5Y CAGR & $1B FY28 goal" },
        { year: "FY29E", rate: 32.5, basis: "guided", note: "Within reiterated 30–35% 3–5Y CAGR guidance" }
      ],
      defaultMarginMode: "ebitda",
      guidedEbitdaMargin: 10.25,
      guidedEbitdaYears: ["FY27E"],
      guidedMarginNote: "10–10.5% FY27 operating EBITDA margin guidance",
      targets: [
        { label: "FY27 revenue growth", value: "40–45%", detail: "Upgraded from 35%+ after 71% H1 jump" },
        { label: "3–5 year CAGR", value: "30–35%", detail: "Targeting US$1B by FY28" },
        { label: "FY27 EBITDA margin", value: "10–10.5%", detail: "Exports raised >₹1,700 Cr" }
      ]
    },
    whatChanged: {
      headline: "Upgraded FY27 revenue growth to 40–45% as open order book hit ₹7,420 Cr.",
      summary: "H1 sales jumped 71% YoY to ₹3,579 Cr with 63-day working capital; management raised FY27 guidance and kept 30–35% 3–5Y CAGR.",
      catalysts: [
        "₹7,420 Cr diversified order book across Auto, Industrial & MedTech.",
        "Exports raised >₹1,700 Cr FY27; ODM >₹1,000 Cr.",
        "Net cash ₹258 Cr & IND AA credit profile."
      ],
      watchouts: [
        "Q2 EBITDA margin dipped 0.3% to 9.7%.",
        "Missed exact 30% FY26 sales guide (27.2%) while beating EBITDA.",
        "Minority interest takes ~6.5% of consolidated PAT."
      ]
    },
    trackRecord: {
      fy26Projected: "~30% revenue & ~₹400 Cr EBITDA",
      fy26Delivered: "₹4,819 Cr (+27.2%) & ₹546 Cr EBITDA",
      fy26Verdict: "Mixed / Beat profit",
      fy26Note: "Sales slightly shy due to pruning low-margin consumer; EBITDA beat by 36%.",
      fy27TargetMidCr: 6867,
      fy27TargetLabel: "40–45% (~₹6,867 Cr)",
      h1ActualCr: 3579,
      h1Note: "52.1% already delivered in H1 FY27."
    },
    annualSalesHistory: [
      { fy: "FY21", sales: 886 },
      { fy: "FY22", sales: 1267 },
      { fy: "FY23", sales: 2048 },
      { fy: "FY24", sales: 3154 },
      { fy: "FY25", sales: 3787 },
      { fy: "FY26", sales: 4819 }
    ],
    pl: {
      note: "Consolidated · ₹ crore unless stated (EPS reflects ~93.5% owner share of PAT)",
      fy26:  { revenue: 4819, opCosts: 4273, ebitda: 546, da: 84, ebit: 462, finance: 48, otherIncome: 31, oneOffs: 0, pbt: 445, tax: 99, netProfit: 346, eps: 16.48 },
      h1fy26:{ revenue: 2090, opCosts: 1888, ebitda: 202, da: 43, ebit: 159, finance: 28, otherIncome: 25, oneOffs: 0, pbt: 157, tax: 41, netProfit: 116, eps: 6.12 },
      h1fy27:{ revenue: 3579, opCosts: 3224, ebitda: 355, da: 45, ebit: 310, finance: 28, otherIncome: 25, oneOffs: 0, pbt: 306, tax: 76, netProfit: 230, eps: 11.27 }
    },
    sources: {
      transcriptLabel: "Q2 FY27 transcript (BSE)",
      transcriptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=57d2288c-61ce-4573-b2ea-d6140b9b2eac.pdf",
      pptLabel: "Q2 FY27 presentation",
      pptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c2f0bfeb-6675-4440-881b-4da2bc4d4f3c.pdf",
      resultsLabel: "Q2 FY27 results",
      resultsUrl: "https://www.screener.in/company/source/quarter/1275268/9/2026/",
      annualReportUrl: "https://www.bseindia.com/xml-data/corpfiling/AttachHis/6a57268a-76e7-4813-bfc8-86a0e2d02428.pdf",
      irUrl: "https://www.syrmasgs.com/investor-relations",
      screenerUrl: "https://www.screener.in/company/SYRMA/consolidated/"
    },
    concallIndex: {
      congrats: 5,
      count: 20,
      tone: "Optimistic",
      takeaways: {
        positive: [
          "Upgraded FY27 revenue growth guidance to 40–45% (up from 35%+).",
          "Open order book reached ₹7,420 Cr; raised FY27 export outlook above ₹1,700 Cr.",
          "Maintained net cash of ₹258 Cr while tightening working capital to 63 days."
        ],
        negative: [
          "Q2 EBITDA margin slipped 0.3% YoY to 9.7% due to pass-through chip mix.",
          "Multi-layer PCB backward integration carries capex and ramp-up execution risk.",
          "Low-margin consumer pruning had caused slight FY26 top-line miss (27.2% vs 30%)."
        ],
        neutral: [
          "Maintained 30–35% 3–5Y revenue CAGR and US$1B FY28 revenue target.",
          "Guided FY27 operating EBITDA margin at 10–10.5%.",
          "ODM business expected to cross ₹1,000 Cr in FY27."
        ]
      }
    },
    compareWith: ["avalon-technologies", "aditya-infotech"]
  },
  {
    slug: "avalon-technologies",
    name: "Avalon Technologies",
    ticker: "AVALON",
    bseCode: "543896",
    sector: "High-Mix EMS & Semi Equipment",
    oneLiner: "Box-build electronics for clean energy, industrial automation, rail, aerospace & semi-equip.",
    themes: ["raised"],
    featured: false,
    price: 1974.80,
    priceDate: SNAPSHOT_DATE,
    marketCapCr: 13211,
    sharesCr: 6.69,
    ownerShareRatio: 1.0,
    fundamentals: {
      rocePct: 19.3,
      roePct: 16.7,
      debtToEquity: 0.43,
      high52W: 2620,
      low52W: 777,
      promoterPct: 40.35,
      promoter1YChange: -4.11,
      pledgePct: 0.0,
      fiiPct: 11.13,
      diiPct: 21.82,
      creditRating: "CRISIL A / ICRA A-"
    },
    industryBenchmark: {
      name: "High-Mix EMS & Electricals",
      industryPe: 71.4,
      industryGrowthCagr: "25–30%",
      industryGrowthMid: 27.5,
      note: "High-complexity industrial & semiconductor EMS"
    },
    orderBook: {
      hasOrderBook: true,
      amountCr: 2367,
      asOf: "Sep 2026",
      inflowNote: "~14M visibility + Semi"
    },
    priceHistory1Y: {
      roc12mPct: 120.51,
      roc6mPct: 20.58,
      points: [
        ["2025-12-04", 895.55], ["2025-12-19", 875.30], ["2026-01-05", 908.70], ["2026-01-19", 895.50],
        ["2026-02-04", 1030.30], ["2026-02-19", 1027.30], ["2026-03-04", 945.90], ["2026-03-19", 931.30],
        ["2026-04-06", 962.50], ["2026-04-20", 1076.90], ["2026-05-04", 1140.00], ["2026-05-19", 1356.70],
        ["2026-06-04", 1637.70], ["2026-06-19", 1744.60], ["2026-07-06", 1737.10], ["2026-07-20", 1716.50],
        ["2026-08-04", 1805.40], ["2026-08-19", 2245.60], ["2026-09-04", 2196.60], ["2026-09-18", 2537.70],
        ["2026-10-05", 2256.30], ["2026-10-19", 2020.50], ["2026-11-04", 2041.00], ["2026-11-19", 1782.60],
        ["2026-12-04", 1974.80]
      ]
    },
    flags: {
      green: [
        { tag: "0% pledge", detail: "Zero promoter shares pledged" },
        { tag: "9 straight QoQ rises", detail: "Q2 EBITDA +71% YoY · margin +2.5%" },
        { tag: "CRISIL A / Positive", detail: "Stable-to-positive credit outlook" },
        { tag: "Zollner JV + Semi", detail: "51:49 German JV & semi-equip revenue live" }
      ],
      red: [
        { tag: "Promoter stake drop", detail: "Promoter % fell -4.11 pp YoY (44.5% → 40.4%)" },
        { tag: "₹425 Cr warrants", detail: "Preferential warrant issue brings equity dilution" },
        { tag: "Rich PEG (3.4×)", detail: "88.9× P/E vs 26% 3Y revenue CAGR" },
        { tag: "No EBITDA % guide", detail: "Guides gross margin (33–35%) only" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 78,
      reliabilityLabel: "Good",
      periods: [
        { period: "FY24", guided: "+10–15%", actual: "-8.3%", delta: "Missed -20.8%", status: "miss" },
        { period: "FY25", guided: "+18–22%", actual: "+26.6%", delta: "Beat +6.6%", status: "beat" },
        { period: "FY26", guided: "+40%", actual: "+46.0%", delta: "Beat +6.0%", status: "beat" },
        { period: "Q1 FY27", guided: "No guide", actual: "₹484 Cr (+50%)", delta: "—", status: "none" },
        { period: "Q2 FY27", guided: "33–35% GM", actual: "₹525 Cr (34.1%)", delta: "Met", status: "met" },
        { period: "FY27E", guided: "₹2,084 Cr (+30%)", actual: "₹1,009 Cr H1", delta: "48.4% done", status: "progress", progressPct: 48.4 }
      ]
    },
    peHistory: {
      spanLabel: "Since Apr 2023 listing (3.6 years)",
      isFullFiveYear: false,
      median: 86.4,
      low: 47.8,
      lowDate: "May 2023",
      high: 232.5,
      highDate: "Dec 2024",
      sourceUrl: "https://www.screener.in/company/AVALON/consolidated/#chart"
    },
    guidance: {
      status: "raised",
      statusLabel: "Guidance: upper end",
      revenueDisplay: "~30%",
      revenueNote: "Top of 26–30% · Double FY26–FY29",
      shortDetail: "Top of 26–30% · 2× by FY29",
      lines: [
        { label: "FY27 Guide", value: "26–30% (₹2,084 Cr)" },
        { label: "FY29 Goal", value: "2× FY26 revenue" }
      ],
      sortGrowthPct: 30.0,
      callLabel: "Q2 FY27 call · 13 Nov 2026",
      callUrl: "https://www.avalontec.com/investor/weblink/Avalon-Technologies-Earning-call-Transcript-Q2-FY27.pdf",
      forecastRevenueRates: [
        { year: "FY27E", rate: 30.0, basis: "guided", note: "Tightened to top end (~30%) of FY27 band" },
        { year: "FY28E", rate: 24.0, basis: "guided", note: "Path toward doubling FY26 revenue by FY29" },
        { year: "FY29E", rate: 24.0, basis: "carried", note: "Reaches ~2.0× FY26 revenue by FY29" }
      ],
      defaultMarginMode: "ebitda",
      guidedEbitdaMargin: null,
      guidedEbitdaYears: [],
      guidedMarginNote: "No formal EBITDA margin target (gross margin 33–35%); starts at FY26 10.79%",
      targets: [
        { label: "FY27 revenue growth", value: "~30%", detail: "Moved to top end of 26–30%" },
        { label: "FY26–FY29 target", value: "2× revenue", detail: "~26% implied 3Y CAGR" },
        { label: "Gross margin", value: "33–35%", detail: "Q2 at 34.1% gross · 12.6% EBITDA" }
      ]
    },
    whatChanged: {
      headline: "Posted 9th straight sequential revenue rise, moved to top of FY27 range, and signed Zollner JV.",
      summary: "Q2 revenue +37.4% YoY and EBITDA +71% YoY (12.6% margin) as semiconductor-equipment revenue went live.",
      catalysts: [
        "Beat FY26 guidance (+46% vs 40%) and +43% YoY in H1 FY27.",
        "Semiconductor equipment scaling toward ~10% of sales.",
        "51:49 JV with Germany's Zollner Elektronik."
      ],
      watchouts: [
        "₹425 Cr warrants will dilute share count.",
        "88.9× P/E (~3.4× PEG) leaves little valuation margin.",
        "Promoter stake down 4.11 pp YoY."
      ]
    },
    trackRecord: {
      fy26Projected: "~40% FY26 revenue growth",
      fy26Delivered: "₹1,603 Cr (+46.0% YoY)",
      fy26Verdict: "Beat",
      fy26Note: "Exceeded FY26 top-line guidance by 6%.",
      fy27TargetMidCr: 2084,
      fy27TargetLabel: "~₹2,084 Cr (+30%)",
      h1ActualCr: 1009,
      h1Note: "48.4% delivered in H1; ₹2,367 Cr order book."
    },
    annualSalesHistory: [
      { fy: "FY21", sales: 690 },
      { fy: "FY22", sales: 841 },
      { fy: "FY23", sales: 945 },
      { fy: "FY24", sales: 867 },
      { fy: "FY25", sales: 1098 },
      { fy: "FY26", sales: 1603 }
    ],
    pl: {
      note: "Consolidated · ₹ crore unless stated",
      fy26:  { revenue: 1603, opCosts: 1430, ebitda: 173, da: 34, ebit: 139, finance: 15, otherIncome: 30, oneOffs: 0, pbt: 154, tax: 41, netProfit: 113, eps: 16.92 },
      h1fy26:{ revenue: 705,  opCosts: 637,  ebitda: 69,  da: 17, ebit: 52,  finance: 8,  otherIncome: 10, oneOffs: 0, pbt: 53,  tax: 14, netProfit: 39,  eps: 5.88 },
      h1fy27:{ revenue: 1009, opCosts: 885,  ebitda: 124, da: 19, ebit: 105, finance: 7,  otherIncome: 6,  oneOffs: 0, pbt: 104, tax: 29, netProfit: 75,  eps: 11.18 }
    },
    sources: {
      transcriptLabel: "Q2 FY27 transcript (IR)",
      transcriptUrl: "https://www.avalontec.com/investor/weblink/Avalon-Technologies-Earning-call-Transcript-Q2-FY27.pdf",
      pptLabel: "Q2 FY27 presentation",
      pptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=6fc5ecd3-bb73-462c-b61f-808012a4ba29.pdf",
      resultsLabel: "Q2 FY27 results",
      resultsUrl: "https://www.screener.in/company/source/quarter/1284340/9/2026/",
      annualReportUrl: "https://www.bseindia.com/xml-data/corpfiling/AttachHis/5160b48d-ad13-43a7-b16c-25336cb4d23c.pdf",
      irUrl: "https://www.avalontec.com/",
      screenerUrl: "https://www.screener.in/company/AVALON/consolidated/"
    },
    concallIndex: {
      congrats: 4,
      count: 17,
      tone: "Optimistic",
      takeaways: {
        positive: [
          "Delivered 9th straight sequential revenue rise (+37.4% YoY) with Q2 EBITDA jumping +71% YoY to 12.6% margin.",
          "Moved FY27 revenue guidance to the top end (~30%) as semiconductor-equipment revenue went live.",
          "Signed a 51:49 JV with Germany's Zollner Elektronik to expand high-complexity global box-build."
        ],
        negative: [
          "₹425 Cr preferential warrant issue will dilute existing equity share count.",
          "Promoter shareholding stepped down 4.1% YoY (from 44.5% to 40.4%).",
          "Management does not issue formal EBITDA margin guidance, limiting near-term margin visibility."
        ],
        neutral: [
          "Maintained 33–35% gross margin band (Q2 came in at 34.1%).",
          "₹2,367 Cr order book provides ~14 months of execution visibility across clean energy, rail & semi.",
          "Reiterated goal of doubling FY26 revenue by FY29 (~26% implied 3-year CAGR)."
        ]
      }
    },
    compareWith: ["syrma-sgs", "mtar-technologies"]
  },
  {
    slug: "kaynes-technology",
    name: "Kaynes Technology",
    ticker: "KAYNES",
    bseCode: "543664",
    sector: "EMS, OSAT & Advanced PCB",
    oneLiner: "Integrated electronics manufacturer scaling industrial/auto EMS alongside OSAT & PCB facilities.",
    themes: ["order-giants", "below-median"],
    featured: false,
    price: 2730.50,
    priceDate: SNAPSHOT_DATE,
    marketCapCr: 18373,
    sharesCr: 6.73,
    ownerShareRatio: 1.0,
    fundamentals: {
      rocePct: 12.7,
      roePct: 9.1,
      debtToEquity: 0.40,
      high52W: 4539,
      low52W: 2672,
      promoterPct: 53.31,
      promoter1YChange: -0.15,
      pledgePct: 0.0,
      fiiPct: 6.08,
      diiPct: 12.47,
      creditRating: "CRISIL A / Stable"
    },
    industryBenchmark: {
      name: "Indian EMS & OSAT",
      industryPe: 71.4,
      industryGrowthCagr: "28–32%",
      industryGrowthMid: 30,
      note: "Domestic electronics, OSAT & HDI PCB capex cycle"
    },
    orderBook: {
      hasOrderBook: true,
      amountCr: 10625,
      asOf: "Sep 2026",
      inflowNote: "+31% YoY backlog"
    },
    priceHistory1Y: {
      roc12mPct: -35.99,
      roc6mPct: -11.26,
      points: [
        ["2025-12-08", 4265.5], ["2025-12-22", 4060.5], ["2026-01-05", 3659.5], ["2026-01-19", 3379.2],
        ["2026-02-09", 3942.5], ["2026-02-23", 3856.5], ["2026-03-09", 3475.6], ["2026-03-23", 3612.6],
        ["2026-04-06", 3896.3], ["2026-04-27", 4044.4], ["2026-05-11", 3271.9], ["2026-05-25", 3133.6],
        ["2026-06-08", 3076.9], ["2026-06-22", 3264.7], ["2026-07-06", 3336.1], ["2026-07-20", 3176.2],
        ["2026-08-10", 3660.2], ["2026-08-24", 3943.1], ["2026-09-07", 3505.0], ["2026-09-21", 3650.0],
        ["2026-10-05", 3264.0], ["2026-10-26", 3131.0], ["2026-11-09", 3430.0], ["2026-11-23", 2725.0],
        ["2026-12-07", 2730.5]
      ]
    },
    flags: {
      green: [
        { tag: "₹10,625 Cr order book", detail: "2.7× TTM sales (+31% YoY)" },
        { tag: "0% pledge", detail: "53.3% promoter stake stable (-0.15 pp YoY)" },
        { tag: "Deep valuation reset", detail: "68.5× P/E vs 117.5× median (-42%)" },
        { tag: "WC cleanup move", detail: "Moderated smart meters to protect cash" }
      ],
      red: [
        { tag: "Past guidance miss", detail: "FY26 sales ₹3,626 Cr trailed initial ~₹4,500 Cr hopes" },
        { tag: "Q2 margin & PAT dip", detail: "EBITDA margin eased to 13.2% · PAT -66% YoY" },
        { tag: "Higher debt load", detail: "Borrowings rose to ₹1,986 Cr for OSAT/PCB capex" },
        { tag: "12M lag (-36%)", detail: "Re-rating pressure while capex depreciates" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 68,
      reliabilityLabel: "Moderate",
      periods: [
        { period: "FY24", guided: "+50–55%", actual: "+60.3%", delta: "Beat +7.8%", status: "beat" },
        { period: "FY25", guided: "+60%", actual: "+50.8%", delta: "Missed -9.2%", status: "miss" },
        { period: "FY26", guided: "₹4,500 Cr", actual: "₹3,626 Cr (+33%)", delta: "Missed -19.4%", status: "miss" },
        { period: "Q1 FY27", guided: "No guide", actual: "₹946 Cr (+40%)", delta: "—", status: "none" },
        { period: "Q2 FY27", guided: "No guide", actual: "₹953 Cr (+4%)", delta: "—", status: "none" },
        { period: "FY27E", guided: "30%+ (₹4,714 Cr)", actual: "₹1,899 Cr H1", delta: "40.3% done", status: "progress", progressPct: 40.3 }
      ]
    },
    peHistory: {
      spanLabel: "Since Nov 2022 listing (4.0 years)",
      isFullFiveYear: false,
      median: 117.5,
      low: 50.6,
      lowDate: "Jun 2026",
      high: 203.4,
      highDate: "Jan 2025",
      sourceUrl: "https://www.screener.in/company/KAYNES/consolidated/#chart"
    },
    guidance: {
      status: "maintained",
      statusLabel: "Guidance maintained",
      revenueDisplay: "30%+",
      revenueNote: "Core EMS 30%+ · Smart meters moderated",
      shortDetail: "Core EMS 30%+ · Meters paused",
      lines: [
        { label: "FY27 Guide", value: "30%+ core EMS" },
        { label: "Est. Sales", value: "₹4,714 Cr" }
      ],
      sortGrowthPct: 30.0,
      callLabel: "Q2 FY27 call · Nov 2026",
      callUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4ae9981d-2a6b-4fe2-a66c-a098af4d27e4.pdf",
      forecastRevenueRates: [
        { year: "FY27E", rate: 30.0, basis: "guided", note: "Reiterated 30%+ core EMS FY27 revenue growth guidance" },
        { year: "FY28E", rate: 30.0, basis: "guided", note: "2× industry EMS compounding + OSAT/PCB scale-up" },
        { year: "FY29E", rate: 30.0, basis: "carried", note: "Carries forward 30% medium-term growth pace" }
      ],
      defaultMarginMode: "ebitda",
      guidedEbitdaMargin: 15.5,
      guidedEbitdaYears: ["FY27E"],
      guidedMarginNote: "H2 margin recovery expected after Q2's 13.2% trough (FY26 was 15.9%)",
      targets: [
        { label: "Core EMS FY27", value: "30%+", detail: "Reiterated while pruning slow smart-meter billing" },
        { label: "Order book", value: "₹10,625 Cr", detail: "+31% YoY across auto, aero & industrial" },
        { label: "H1 EBITDA margin", value: "14.1%", detail: "Mix improvement guided in H2 FY27" }
      ]
    },
    whatChanged: {
      headline: "Kept 30%+ core EMS growth target on ₹10,625 Cr backlog, while deliberate smart-meter pause slowed Q2.",
      summary: "Q2 sales grew just 4.4% YoY (13.2% EBITDA) as management curbed smart meters to lower receivables; borrowings rose for OSAT/PCB.",
      catalysts: [
        "Order book expanded +31% YoY to ₹10,625 Cr (2.7× TTM sales).",
        "Trades ~42% below post-IPO median P/E (68.5× vs 117.5×).",
        "H2 margin uplift guided as high-mix industrial/aero ramps."
      ],
      watchouts: [
        "Past FY25/FY26 top-line misses make H2 execution critical.",
        "Higher D&A and finance costs pressured Q2 PAT (-66% YoY).",
        "Heavy capex pushed Sep 2026 borrowings to ₹1,986 Cr."
      ]
    },
    trackRecord: {
      fy26Projected: "~₹4,500 Cr initial street/call outlook",
      fy26Delivered: "₹3,626 Cr (+33.2% YoY)",
      fy26Verdict: "Missed",
      fy26Note: "Execution & smart-meter recalibration trimmed FY26 delivery.",
      fy27TargetMidCr: 4714,
      fy27TargetLabel: "~₹4,714 Cr (+30%)",
      h1ActualCr: 1899,
      h1Note: "40.3% delivered in H1; heavier H2 dispatch schedule."
    },
    annualSalesHistory: [
      { fy: "FY21", sales: 420 },
      { fy: "FY22", sales: 706 },
      { fy: "FY23", sales: 1126 },
      { fy: "FY24", sales: 1805 },
      { fy: "FY25", sales: 2722 },
      { fy: "FY26", sales: 3626 }
    ],
    pl: {
      note: "Consolidated · ₹ crore unless stated",
      fy26:  { revenue: 3626, opCosts: 3048, ebitda: 578, da: 107, ebit: 471, finance: 121, otherIncome: 154, oneOffs: 0, pbt: 504, tax: 140, netProfit: 364, eps: 54.28 },
      h1fy26:{ revenue: 1585, opCosts: 1325, ebitda: 260, da: 36,  ebit: 224, finance: 41,  otherIncome: 61,  oneOffs: 0, pbt: 244, tax: 53,  netProfit: 191, eps: 28.78 },
      h1fy27:{ revenue: 1899, opCosts: 1641, ebitda: 258, da: 75,  ebit: 183, finance: 76,  otherIncome: 36,  oneOffs: 0, pbt: 142, tax: 57,  netProfit: 85,  eps: 14.38 }
    },
    sources: {
      transcriptLabel: "Q2 FY27 transcript (BSE)",
      transcriptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4ae9981d-2a6b-4fe2-a66c-a098af4d27e4.pdf",
      pptLabel: "Q2 FY27 presentation",
      pptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=32e938f1-a9e8-4747-b689-93dbd2177efb.pdf",
      resultsLabel: "Q2 FY27 results",
      resultsUrl: "https://www.screener.in/company/source/quarter/1275358/9/2026/",
      annualReportUrl: "https://www.bseindia.com/xml-data/corpfiling/AttachHis/7b3ec474-8dc9-46bc-bf3b-64d55d3b6c30.pdf",
      irUrl: "https://www.kaynestechnology.co.in/",
      screenerUrl: "https://www.screener.in/company/KAYNES/consolidated/"
    },
    concallIndex: {
      congrats: 0,
      count: 22,
      tone: "Cautious",
      takeaways: {
        positive: [
          "Order book expanded +31% YoY to ₹10,625 Cr (2.7× TTM sales) across industrial, automotive & aerospace.",
          "Reiterated 30%+ core EMS growth target for FY27 despite short-term Q2 slowdown.",
          "Deliberately moderated slow-paying smart-meter dispatches to protect working capital and cash flow."
        ],
        negative: [
          "Q2 revenue slowed sharply to +4.4% YoY while PAT dropped 66% YoY on higher depreciation and interest.",
          "Q2 EBITDA margin compressed to 13.2% (vs 15.9% in FY26) during the mix transition.",
          "Heavy OSAT and PCB capex pushed total borrowings up to ₹1,986 Cr as of Sep 2026."
        ],
        neutral: [
          "Management guided for H2 margin recovery as high-mix industrial and aerospace shipments ramp.",
          "OSAT and multi-layer HDI PCB facilities remain in ramp-up phase toward medium-term scale.",
          "H1 FY27 delivered 40.3% of the ₹4,714 Cr implied FY27 core target, making H2 execution key."
        ]
      }
    },
    compareWith: ["syrma-sgs", "avalon-technologies"]
  },
  {
    slug: "zen-technologies",
    name: "Zen Technologies",
    ticker: "ZENTEC",
    bseCode: "533339",
    sector: "Defence Simulators & Anti-Drone",
    oneLiner: "Combat training simulators and counter-drone systems for Indian & export armed forces.",
    themes: ["order-giants", "ai-power"],
    featured: false,
    price: 1928.90,
    priceDate: SNAPSHOT_DATE,
    marketCapCr: 17444,
    sharesCr: 9.04,
    ownerShareRatio: 0.90,
    fundamentals: {
      rocePct: 16.2,
      roePct: 10.7,
      debtToEquity: 0.01,
      high52W: 2044,
      low52W: 1223,
      promoterPct: 48.51,
      promoter1YChange: 0.0,
      pledgePct: 0.0,
      fiiPct: 6.60,
      diiPct: 10.76,
      creditRating: "CRISIL A / Positive"
    },
    industryBenchmark: {
      name: "Aerospace & Defence Tech",
      industryPe: 64.2,
      industryGrowthCagr: "22–26%",
      industryGrowthMid: 24,
      note: "Indigenous defence capex, simulators & counter-UAS"
    },
    orderBook: {
      hasOrderBook: true,
      amountCr: 1376,
      asOf: "Sep 2026",
      inflowNote: "+₹482 Cr Q2 wins"
    },
    priceHistory1Y: {
      roc12mPct: 38.86,
      roc6mPct: 7.53,
      points: [
        ["2025-12-08", 1389.1], ["2025-12-22", 1374.8], ["2026-01-05", 1293.0], ["2026-01-19", 1287.6],
        ["2026-02-09", 1314.3], ["2026-02-23", 1359.9], ["2026-03-09", 1364.7], ["2026-03-23", 1356.2],
        ["2026-04-06", 1541.4], ["2026-04-27", 1671.1], ["2026-05-11", 1554.9], ["2026-05-25", 1664.7],
        ["2026-06-08", 1793.8], ["2026-06-22", 1771.2], ["2026-07-06", 1880.4], ["2026-07-20", 1768.7],
        ["2026-08-10", 1857.2], ["2026-08-24", 1820.1], ["2026-09-07", 1722.6], ["2026-09-21", 1682.4],
        ["2026-10-05", 1528.8], ["2026-10-26", 1588.4], ["2026-11-09", 1743.7], ["2026-11-23", 1793.2],
        ["2026-12-07", 1928.9]
      ]
    },
    flags: {
      green: [
        { tag: "Zero debt · Net cash", detail: "D/E 0.01 · CRISIL A / Positive rating" },
        { tag: "0% pledge · Steady 48.5%", detail: "Zero promoter selling (flat YoY) · DII +2.8 pp" },
        { tag: "38.2% Q2 EBITDA", detail: "Operational margin surged +10.9 pp QoQ" },
        { tag: "+₹482 Cr Q2 orders", detail: "₹1,376 Cr backlog (incl. ₹381 Cr sticky AMC)" }
      ],
      red: [
        { tag: "FY26 revenue drop", detail: "FY26 sales fell -29% YoY on tender delays" },
        { tag: "H2-heavy target", detail: "Needs ₹763 Cr in H2 (~61% of ₹1,250 Cr goal)" },
        { tag: "Rich P/E multiple", detail: "82.8× P/E vs 74.1× median & 64.2× defence" },
        { tag: "Domestic tender skew", detail: "93% of Sep '26 order book is domestic" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 66,
      reliabilityLabel: "Moderate",
      periods: [
        { period: "FY24", guided: "₹400 Cr", actual: "₹440 Cr (+101%)", delta: "Beat +10.0%", status: "beat" },
        { period: "FY25", guided: "₹900 Cr", actual: "₹974 Cr (+121%)", delta: "Beat +8.2%", status: "beat" },
        { period: "FY26", guided: "No guide", actual: "₹688 Cr (-29%)", delta: "—", status: "none" },
        { period: "Q1 FY27", guided: "No guide", actual: "₹142 Cr (-10%)", delta: "—", status: "none" },
        { period: "Q2 FY27", guided: "No guide", actual: "₹345 Cr (+99%)", delta: "—", status: "none" },
        { period: "FY27E", guided: "₹1,200–1,300 Cr", actual: "₹487 Cr H1", delta: "39.0% done", status: "progress", progressPct: 39.0 }
      ]
    },
    peHistory: {
      spanLabel: "Since Aug 2022 listing (4.3 years)",
      isFullFiveYear: false,
      median: 74.1,
      low: 41.5,
      lowDate: "Jan 2026",
      high: 159.6,
      highDate: "Sep 2022",
      sourceUrl: "https://www.screener.in/company/ZENTEC/consolidated/#chart"
    },
    guidance: {
      status: "maintained",
      statusLabel: "Guidance maintained",
      revenueDisplay: "74–89%",
      revenueNote: "₹1,200–1,300 Cr FY27 · ~35% EBITDA",
      shortDetail: "74–89% · ₹1.2–1.3k Cr FY27",
      lines: [
        { label: "Range", value: "74–89%" },
        { label: "FY27 Guide", value: "₹1,200–1,300 Cr" },
        { label: "EBITDA Guide", value: "Mid-30s%" }
      ],
      sortGrowthPct: 81.7,
      callLabel: "Q2 FY27 call · Nov 2026",
      callUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=50a5ff5f-7ac9-48a2-9089-50264dd507a7.pdf",
      forecastRevenueRates: [
        { year: "FY27E", rate: 81.7, basis: "guided", note: "Midpoint of ₹1,200–1,300 Cr FY27 revenue guidance" },
        { year: "FY28E", rate: 35.0, basis: "guided", note: "Multi-year defence & counter-drone ramp toward FY28/29 scale" },
        { year: "FY29E", rate: 35.0, basis: "carried", note: "Carries forward FY28E compounding pace" }
      ],
      defaultMarginMode: "ebitda",
      guidedEbitdaMargin: 35.0,
      guidedEbitdaYears: ["FY27E", "FY28E"],
      guidedMarginNote: "Mid-30s% operational EBITDA margin reaffirmed on Q2 FY27 call",
      targets: [
        { label: "FY27 revenue", value: "₹1,200–1,300 Cr", detail: "Reaffirmed after +99% YoY Q2 jump" },
        { label: "Operational EBITDA", value: "~35%", detail: "H1 already 35.1% (Q2 hit 38.2%)" },
        { label: "AMC recurring pool", value: "₹381 Cr", detail: "28% of ₹1,376 Cr order book" }
      ]
    },
    whatChanged: {
      headline: "Rebounded +99% YoY to record ₹345 Cr quarter and reaffirmed ₹1,200–1,300 Cr FY27 target.",
      summary: "Q2 operational EBITDA margin jumped to 38.2% alongside ₹482 Cr fresh wins; 61% of full-year sales target sits in H2.",
      catalysts: [
        "Record ₹345 Cr Q2 revenue (+99% YoY, +144% QoQ) at 38.2% EBITDA margin.",
        "Near-debt-free (D/E 0.01) with ₹1,376 Cr order book.",
        "DIIs raised stake +2.8 pp YoY to 10.8%."
      ],
      watchouts: [
        "Requires ₹763 Cr in H2 FY27 (vs ₹487 Cr in H1) to hit midpoint.",
        "FY26 tender delays showed defence revenue lumpiness.",
        "Minority interest claims ~10% of consolidated PAT."
      ]
    },
    trackRecord: {
      fy26Projected: "Lumpy defence pipeline after ₹974 Cr FY25",
      fy26Delivered: "₹688 Cr (-29.4% YoY)",
      fy26Verdict: "Missed",
      fy26Note: "Delayed MOD/export tender conversions pushed deliveries into FY27.",
      fy27TargetMidCr: 1250,
      fy27TargetLabel: "₹1,200–1,300 Cr",
      h1ActualCr: 487,
      h1Note: "39.0% delivered in H1 after sharp Q2 ramp (₹345 Cr)."
    },
    annualSalesHistory: [
      { fy: "FY21", sales: 55 },
      { fy: "FY22", sales: 70 },
      { fy: "FY23", sales: 219 },
      { fy: "FY24", sales: 440 },
      { fy: "FY25", sales: 974 },
      { fy: "FY26", sales: 688 }
    ],
    pl: {
      note: "Consolidated · ₹ crore unless stated (EPS reflects ~90% owner share)",
      fy26:  { revenue: 688, opCosts: 443, ebitda: 245, da: 24, ebit: 221, finance: 10, otherIncome: 86, oneOffs: 0, pbt: 297, tax: 79, netProfit: 218, eps: 21.43 },
      h1fy26:{ revenue: 332, opCosts: 203, ebitda: 129, da: 12, ebit: 117, finance: 5,  otherIncome: 48, oneOffs: 0, pbt: 159, tax: 44, netProfit: 115, eps: 11.87 },
      h1fy27:{ revenue: 487, opCosts: 318, ebitda: 169, da: 17, ebit: 152, finance: 2,  otherIncome: 33, oneOffs: 0, pbt: 183, tax: 49, netProfit: 134, eps: 13.74 }
    },
    sources: {
      transcriptLabel: "Q2 FY27 transcript (BSE)",
      transcriptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=50a5ff5f-7ac9-48a2-9089-50264dd507a7.pdf",
      pptLabel: "Q2 FY27 presentation",
      pptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=489491dd-3b6c-4400-b809-56d8f9b846e8.pdf",
      resultsLabel: "Q2 FY27 results",
      resultsUrl: "https://www.screener.in/company/source/quarter/3791/9/2026/",
      annualReportUrl: "https://www.bseindia.com/xml-data/corpfiling/AttachHis/75a5280b-90c2-479f-aa9d-890f52712cf9.pdf",
      irUrl: "https://www.zentechnologies.com/",
      screenerUrl: "https://www.screener.in/company/ZENTEC/consolidated/"
    },
    concallIndex: {
      congrats: 7,
      count: 32,
      tone: "Optimistic",
      takeaways: {
        positive: [
          "Posted record Q2 revenue of ₹345 Cr (+99% YoY, +144% QoQ) as defence deliveries accelerated.",
          "Operational EBITDA margin surged to 38.2% in Q2 (35.1% for H1 FY27).",
          "Won ₹482 Cr in fresh Q2 orders, lifting total order book to ₹1,376 Cr."
        ],
        negative: [
          "FY26 revenue fell 29% YoY on delayed defence tenders, highlighting order-conversion lumpiness.",
          "Must execute ₹763 Cr in H2 FY27 (~61% of full-year midpoint) to achieve ₹1,250 Cr guidance.",
          "93% of the current order book is concentrated in domestic defence tenders."
        ],
        neutral: [
          "Reaffirmed FY27 revenue guidance of ₹1,200–1,300 Cr and mid-30s% operational EBITDA margin.",
          "Order book includes ₹381 Cr (28%) in high-margin recurring Annual Maintenance Contracts (AMC).",
          "Balance sheet remains near-debt-free (Debt/Eq 0.01) with steady 48.5% unpledged promoter holding."
        ]
      }
    },
    compareWith: ["mtar-technologies", "transformers-and-rectifiers"]
  },
  {
    slug: "transformers-and-rectifiers",
    name: "Transformers & Rectifiers",
    ticker: "TARIL",
    bseCode: "532928",
    sector: "Power T&D & HV Transformers",
    oneLiner: "Extra-high-voltage power, furnace & rectifier transformers supplying utilities and nuclear grids.",
    themes: ["order-giants", "ai-power", "below-median"],
    featured: false,
    price: 295.35,
    priceDate: SNAPSHOT_DATE,
    marketCapCr: 8874,
    sharesCr: 30.05,
    ownerShareRatio: 0.973,
    fundamentals: {
      rocePct: 23.3,
      roePct: 19.1,
      debtToEquity: 0.35,
      high52W: 372,
      low52W: 224,
      promoterPct: 64.36,
      promoter1YChange: 0.0,
      pledgePct: 0.0,
      fiiPct: 6.98,
      diiPct: 1.19,
      creditRating: "IND A+ / Stable"
    },
    industryBenchmark: {
      name: "Power Transformers & T&D",
      industryPe: 56.5,
      industryGrowthCagr: "18–22%",
      industryGrowthMid: 20,
      note: "Grid upgradation, HVDC corridors & industrial capex"
    },
    orderBook: {
      hasOrderBook: true,
      amountCr: 7237,
      asOf: "Sep 2026",
      inflowNote: "H1 inflows ₹3,283 Cr (+161%)"
    },
    priceHistory1Y: {
      roc12mPct: 5.41,
      roc6mPct: -6.27,
      points: [
        ["2025-12-08", 280.2], ["2025-12-22", 288.6], ["2026-01-05", 274.3], ["2026-01-19", 232.5],
        ["2026-02-09", 271.11], ["2026-02-23", 310.14], ["2026-03-09", 276.85], ["2026-03-23", 272.15],
        ["2026-04-06", 281.45], ["2026-04-27", 334.2], ["2026-05-11", 300.8], ["2026-05-25", 320.55],
        ["2026-06-08", 315.1], ["2026-06-22", 334.45], ["2026-07-06", 344.75], ["2026-07-20", 295.0],
        ["2026-08-10", 298.05], ["2026-08-24", 303.45], ["2026-09-07", 288.5], ["2026-09-21", 277.65],
        ["2026-10-05", 290.65], ["2026-10-26", 298.3], ["2026-11-09", 314.8], ["2026-11-23", 291.5],
        ["2026-12-07", 295.35]
      ]
    },
    flags: {
      green: [
        { tag: "₹7,237 Cr order book", detail: "2.56× TTM sales · +32% YoY backlog" },
        { tag: "23% below 5Y median", detail: "29.1× P/E vs 38.6× 5Y median & 56.5× peers" },
        { tag: "0% pledge · 64.4% own", detail: "Zero promoter dilution YoY · IND A+ / Stable" },
        { tag: "First NPCIL nuclear win", detail: "Q2 inflows +97% YoY (Kaiga Units 5 & 6)" }
      ],
      red: [
        { tag: "FY26 guidance cut", detail: "Delivered ₹2,507 Cr vs ₹3,500 Cr initial target" },
        { tag: "Institutional trim", detail: "FII (-4.2 pp) & DII (-4.8 pp) pared stakes YoY" },
        { tag: "Working-capital capex", detail: "Borrowings rose to ₹581 Cr (D/E 0.35)" },
        { tag: "H2 steep ramp needed", detail: "41% done in H1 vs ₹3,200 Cr full-year goal" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 64,
      reliabilityLabel: "Moderate",
      periods: [
        { period: "FY24", guided: "No guide", actual: "₹1,291 Cr (-7%)", delta: "—", status: "none" },
        { period: "FY25", guided: "₹2,000 Cr", actual: "₹2,017 Cr (+56%)", delta: "Beat +0.9%", status: "beat" },
        { period: "FY26", guided: "₹3,500 Cr", actual: "₹2,507 Cr (+24%)", delta: "Missed -28.4%", status: "miss" },
        { period: "Q1 FY27", guided: "16% EBITDA", actual: "₹572 Cr (16.3%)", delta: "Met +0.3%", status: "met" },
        { period: "Q2 FY27", guided: "No guide", actual: "₹739 Cr (+61%)", delta: "—", status: "none" },
        { period: "FY27E", guided: "₹3,200 Cr (+28%)", actual: "₹1,311 Cr H1", delta: "41.0% done", status: "progress", progressPct: 41.0 }
      ]
    },
    peHistory: {
      spanLabel: "5 years (Dec 2021 – Dec 2026)",
      isFullFiveYear: true,
      median: 38.6,
      low: 20.7,
      lowDate: "May 2023",
      high: 488.6,
      highDate: "Apr 2024",
      sourceUrl: "https://www.screener.in/company/TARIL/consolidated/#chart"
    },
    guidance: {
      status: "maintained",
      statusLabel: "Guidance maintained",
      revenueDisplay: "~25–28%",
      revenueNote: "₹3,200 Cr FY27 · ~16% EBITDA · 9–10% PAT",
      shortDetail: "25–28% · ₹3,200 Cr FY27",
      lines: [
        { label: "FY27 Guide", value: "₹3,200 Cr (+28%)" },
        { label: "EBITDA Guide", value: "16% (9–10% PAT)" }
      ],
      sortGrowthPct: 27.6,
      callLabel: "Q2 FY27 call · Oct 2026",
      callUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c6ea7143-b11b-476d-b641-f95e60046a6c.pdf",
      forecastRevenueRates: [
        { year: "FY27E", rate: 27.6, basis: "guided", note: "Implied growth from FY26 ₹2,507 Cr to ₹3,200 Cr target" },
        { year: "FY28E", rate: 25.0, basis: "carried", note: "Supported by ₹7,237 Cr order book (18–24M visibility)" },
        { year: "FY29E", rate: 25.0, basis: "carried", note: "Carries forward T&D capacity-backed growth pace" }
      ],
      defaultMarginMode: "ebitda",
      guidedEbitdaMargin: 16.0,
      guidedEbitdaYears: ["FY27E"],
      guidedMarginNote: "~16% EBITDA & 9–10% PAT margin framework (H1 FY27 EBITDA 16.9%)",
      targets: [
        { label: "FY27 revenue", value: "₹3,200 Cr", detail: "+28% YoY backed by ₹7,237 Cr backlog" },
        { label: "Margins", value: "~16% EB / 9–10% PAT", detail: "Q2 EBITDA hit 17.5%" },
        { label: "Order inflows (H1)", value: "₹3,283 Cr", detail: "+161% YoY incl. maiden nuclear order" }
      ]
    },
    whatChanged: {
      headline: "Held ₹3,200 Cr FY27 target as Q2 revenue surged +61% YoY and backlog reached ₹7,237 Cr.",
      summary: "Won first NPCIL nuclear transformer order alongside ₹1,169 Cr Q2 inflows; trades at 29.1× P/E (25% below 5Y median) after FY26 cut.",
      catalysts: [
        "₹7,237 Cr unexecuted backlog covers 2.56× trailing 12-month sales.",
        "Trades at 29.1× P/E vs 38.6× 5Y median and 56.5× peers (~1.0× PEG).",
        "H1 EBITDA margin of 16.9% tracks ahead of ~16% full-year framework."
      ],
      watchouts: [
        "Cut FY26 target sharply (₹2,507 Cr actual vs ₹3,500 Cr initial).",
        "Both FII and DII holdings stepped down over the last year.",
        "Requires ₹1,889 Cr H2 revenue (59% of FY27 target)."
      ]
    },
    trackRecord: {
      fy26Projected: "₹3,500 Cr initial target (cut mid-year)",
      fy26Delivered: "₹2,507 Cr (+24.3% YoY)",
      fy26Verdict: "Missed",
      fy26Note: "Delayed backward integration & plant timelines slowed FY26.",
      fy27TargetMidCr: 3200,
      fy27TargetLabel: "₹3,200 Cr (+28%)",
      h1ActualCr: 1311,
      h1Note: "41.0% achieved in H1; Q2 accelerated to ₹739 Cr (+61% YoY)."
    },
    annualSalesHistory: [
      { fy: "FY21", sales: 742 },
      { fy: "FY22", sales: 1158 },
      { fy: "FY23", sales: 1396 },
      { fy: "FY24", sales: 1291 },
      { fy: "FY25", sales: 2017 },
      { fy: "FY26", sales: 2507 }
    ],
    pl: {
      note: "Consolidated · ₹ crore unless stated",
      fy26:  { revenue: 2507, opCosts: 2124, ebitda: 383, da: 30, ebit: 353, finance: 51, otherIncome: 61, oneOffs: 0, pbt: 363, tax: 91, netProfit: 272, eps: 8.81 },
      h1fy26:{ revenue: 989,  opCosts: 849,  ebitda: 140, da: 15, ebit: 125, finance: 23, otherIncome: 34, oneOffs: 0, pbt: 135, tax: 31, netProfit: 104, eps: 3.37 },
      h1fy27:{ revenue: 1311, opCosts: 1089, ebitda: 222, da: 14, ebit: 208, finance: 29, otherIncome: 19, oneOffs: 0, pbt: 198, tax: 53, netProfit: 145, eps: 4.71 }
    },
    sources: {
      transcriptLabel: "Q2 FY27 transcript (BSE)",
      transcriptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c6ea7143-b11b-476d-b641-f95e60046a6c.pdf",
      pptLabel: "Q2 FY27 presentation",
      pptUrl: "https://nsearchives.nseindia.com/corporate/TRIL_13102026154828_InvestorPresentationQ2202627.pdf",
      resultsLabel: "Q2 FY27 results",
      resultsUrl: "https://www.screener.in/company/source/quarter/3458/9/2026/",
      annualReportUrl: "https://www.bseindia.com/xml-data/corpfiling/AttachHis/a2c9ff7a-43ae-4cb0-a4c7-4acf5cd1b7e1.pdf",
      irUrl: "https://www.transformerindia.com/",
      screenerUrl: "https://www.screener.in/company/TARIL/consolidated/"
    },
    concallIndex: {
      congrats: 6,
      count: 43,
      tone: "Optimistic",
      takeaways: {
        positive: [
          "Q2 consolidated revenue jumped +61% YoY to ₹739 Cr with EBITDA margin expanding to 17.5%.",
          "Order book grew +32% YoY to ₹7,237 Cr (2.56× TTM sales) as H1 inflows surged +161% YoY to ₹3,283 Cr.",
          "Secured maiden NPCIL nuclear transformer order for Kaiga Units 5 & 6, opening a high-barrier segment."
        ],
        negative: [
          "Previously cut FY26 revenue target sharply from ₹3,500 Cr to ₹2,507 Cr actual due to plant delays.",
          "Both FII and DII shareholdings stepped down over the past year.",
          "H2 FY27 requires ₹1,889 Cr in billing (~59% of full-year target) to meet ₹3,200 Cr guidance."
        ],
        neutral: [
          "Maintained FY27 revenue target of ₹3,200 Cr (+28% YoY) with ~16% EBITDA and 9–10% PAT framework.",
          "Borrowings stand at ₹581 Cr (Debt/Eq 0.35) to fund capacity and backward-integration capex.",
          "Current backlog provides 18–24 months of execution visibility across extra-high-voltage utilities."
        ]
      }
    },
    compareWith: ["td-power-systems", "zen-technologies"]
  },
  {
    slug: "polycab-india",
    name: "Polycab India",
    ticker: "POLYCAB",
    bseCode: "542652",
    sector: "Wires, Cables & Electricals",
    oneLiner: "India's #1 wires & cables manufacturer with a profitable consumer electricals (FMEG) arm.",
    themes: ["below-median", "unguided"],
    featured: false,
    price: 7349.00,
    priceDate: SNAPSHOT_DATE,
    marketCapCr: 110757,
    sharesCr: 15.07,
    ownerShareRatio: 0.988,
    fundamentals: {
      rocePct: 33.2,
      roePct: 23.6,
      debtToEquity: 0.02,
      high52W: 10129,
      low52W: 6660,
      promoterPct: 61.44,
      promoter1YChange: -0.09,
      pledgePct: 0.0,
      fiiPct: 18.06,
      diiPct: 7.91,
      creditRating: "CRISIL AAA / IND AAA"
    },
    industryBenchmark: {
      name: "Cables & Electricals",
      industryPe: 27.8,
      industryGrowthCagr: "13–15%",
      industryGrowthMid: 14,
      note: "Domestic power T&D, real estate & electrification"
    },
    orderBook: {
      hasOrderBook: false,
      amountCr: null,
      modelLabel: "Dealer / B2B",
      inflowNote: "Fast-turn W&C + FMEG"
    },
    priceHistory1Y: {
      roc12mPct: 0.01,
      roc6mPct: -24.37,
      points: [
        ["2025-12-04", 7348.5], ["2025-12-19", 7439.0], ["2026-01-05", 7762.0], ["2026-01-19", 7418.0],
        ["2026-02-04", 7630.0], ["2026-02-19", 7778.0], ["2026-03-04", 8284.0], ["2026-03-19", 7180.0],
        ["2026-04-06", 7047.0], ["2026-04-20", 8198.5], ["2026-05-04", 8344.5], ["2026-05-19", 9162.5],
        ["2026-06-04", 9717.5], ["2026-06-19", 10083.0], ["2026-07-06", 9584.0], ["2026-07-20", 8885.0],
        ["2026-08-04", 9176.0], ["2026-08-19", 9140.0], ["2026-09-04", 8300.0], ["2026-09-18", 8400.0],
        ["2026-10-05", 8080.0], ["2026-10-19", 8025.0], ["2026-11-04", 7930.0], ["2026-11-19", 7550.0],
        ["2026-12-04", 7349.0]
      ]
    },
    flags: {
      green: [
        { tag: "AAA credit rating", detail: "CRISIL AAA & IND AAA / Stable (upgraded)" },
        { tag: "0% pledge · Steady 61.4%", detail: "Promoter holding stable (-0.09 pp YoY)" },
        { tag: "₹4,520 Cr net cash", detail: "D/E 0.02 · ROCE 33.2% · ROE 23.6%" },
        { tag: "Near 5Y low P/E", detail: "35.1× vs 45.7× 5Y median (-23% discount)" }
      ],
      red: [
        { tag: "IT search / tax demand", detail: "Contested ₹327.5 Cr AY24-25 tax order (Mar '26)" },
        { tag: "6M drawdown (-24%)", detail: "Weak recent price momentum despite +53% Q2 sales" },
        { tag: "Copper inflation", detail: "Metal swings move reported revenue & LC days" },
        { tag: "No annual sales guide", detail: "Only gives 11–13% W&C EBITDA margin guardrail" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 88,
      reliabilityLabel: "High",
      periods: [
        { period: "FY24", guided: "11–13% W&C EB", actual: "13.8% · +28% rev", delta: "Beat +0.8%", status: "beat" },
        { period: "FY25", guided: "11–13% W&C EB", actual: "13.2% · +24% rev", delta: "Beat +0.2%", status: "beat" },
        { period: "FY26", guided: "11–13% W&C EB", actual: "13.9% · +29% rev", delta: "Beat +0.9%", status: "beat" },
        { period: "Q1 FY27", guided: "No guide", actual: "₹8,210 Cr (+39%)", delta: "—", status: "none" },
        { period: "Q2 FY27", guided: "11–13% W&C EB", actual: "₹9,899 Cr (14.4%)", delta: "Beat +1.4%", status: "beat" },
        { period: "FY27E", guided: "No rev guide", actual: "₹18,109 Cr H1", delta: "+46.2% YoY", status: "progress", progressPct: 62.7 }
      ]
    },
    peHistory: {
      spanLabel: "5 years (Dec 2021 – Dec 2026)",
      isFullFiveYear: true,
      median: 45.7,
      low: 33.6,
      lowDate: "Jul 2022",
      high: 63.0,
      highDate: "Dec 2024",
      sourceUrl: "https://www.screener.in/company/POLYCAB/consolidated/#chart"
    },
    guidance: {
      status: "none",
      statusLabel: "No guidance",
      revenueDisplay: "No guide",
      revenueNote: "5Y audited CAGR: 26.9%",
      shortDetail: "5Y sales CAGR 26.9%",
      lines: [
        { label: "Baseline", value: "26.9% (5Y CAGR)" },
        { label: "W&C Margin", value: "11–13% guardrail" }
      ],
      sortGrowthPct: null,
      callLabel: "Q2 FY27 call · 15 Oct 2026",
      callUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=77b6d277-0ffc-440d-ba8a-2bd9bc3dc43e.pdf",
      forecastRevenueRates: null,
      defaultMarginMode: "ebitda",
      guidedEbitdaMargin: null,
      guidedEbitdaYears: [],
      guidedMarginNote: "No consolidated revenue target; W&C guardrail 11–13% (starts at FY26 13.90%)",
      targets: [
        { label: "W&C EBITDA guardrail", value: "11–13%", detail: "Project Spring medium-term band" },
        { label: "FMEG pace", value: "1.5–2× industry", detail: "Q2 EBIT hit 10.1% (7th profitable qtr)" },
        { label: "Net cash", value: "₹4,520 Cr", detail: "Up from ₹2,940 Cr YoY" }
      ]
    },
    whatChanged: {
      headline: "Delivered highest-ever quarter at ₹9,899 Cr (+53% YoY) while trading near 5-year low P/E.",
      summary: "Wires & cables surged +47% YoY and FMEG hit 10.1% EBIT margin; no annual sales guide so forecast starts at 26.9% 5Y CAGR.",
      catalysts: [
        "35.1× trailing P/E sits near 5Y low (33.6×) vs 45.7× median.",
        "FMEG turnaround hit 10.1% EBIT margin.",
        "AAA balance sheet with ₹4,520 Cr net cash."
      ],
      watchouts: [
        "Contested ₹327.5 Cr AY24-25 income tax demand.",
        "Working capital (11d) expected to normalize to 45–50d.",
        "Copper price swings impact headline revenue growth."
      ]
    },
    trackRecord: {
      fy26Projected: "No formal sales guide (11–13% W&C EB)",
      fy26Delivered: "₹28,884 Cr (+28.9%), 13.9% EB",
      fy26Verdict: "No guide",
      fy26Note: "Beat W&C margin guardrail while compounding 5Y sales at 26.9%.",
      fy27TargetMidCr: null,
      fy27TargetLabel: "No formal FY27 target",
      h1ActualCr: 18109,
      h1Note: "H1 FY27 sales +46.2% YoY to ₹18,109 Cr."
    },
    annualSalesHistory: [
      { fy: "FY21", sales: 8792 },
      { fy: "FY22", sales: 12204 },
      { fy: "FY23", sales: 14108 },
      { fy: "FY24", sales: 18039 },
      { fy: "FY25", sales: 22408 },
      { fy: "FY26", sales: 28884 }
    ],
    pl: {
      note: "Consolidated · ₹ crore unless stated",
      fy26:  { revenue: 28884, opCosts: 24870, ebitda: 4014, da: 386, ebit: 3628, finance: 243, otherIncome: 228, oneOffs: 0, pbt: 3613, tax: 905, netProfit: 2708, eps: 177.48 },
      h1fy26:{ revenue: 12383, opCosts: 10504, ebitda: 1879, da: 183, ebit: 1696, finance: 99,  otherIncome: 125, oneOffs: 0, pbt: 1722, tax: 429, netProfit: 1293, eps: 84.88 },
      h1fy27:{ revenue: 18109, opCosts: 15550, ebitda: 2558, da: 214, ebit: 2344, finance: 174, otherIncome: 194, oneOffs: 0, pbt: 2364, tax: 577, netProfit: 1787, eps: 116.93 }
    },
    sources: {
      transcriptLabel: "Q2 FY27 transcript (BSE)",
      transcriptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=77b6d277-0ffc-440d-ba8a-2bd9bc3dc43e.pdf",
      pptLabel: "Q2 FY27 presentation",
      pptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a940f987-41db-4848-8f35-4b6c8a8f5b47.pdf",
      resultsLabel: "Q2 FY27 results",
      resultsUrl: "https://www.screener.in/company/source/quarter/1274653/9/2026/",
      annualReportUrl: "https://www.bseindia.com/xml-data/corpfiling/AttachHis/ff6bcced-1327-449f-8a82-6fd651a0124f.pdf",
      irUrl: "https://www.polycab.com/",
      screenerUrl: "https://www.screener.in/company/POLYCAB/consolidated/"
    },
    concallIndex: {
      congrats: 6,
      count: 46,
      tone: "Optimistic",
      takeaways: {
        positive: [
          "Delivered highest-ever quarterly revenue of ₹9,899 Cr (+53% YoY) with Wires & Cables surging +47% YoY.",
          "FMEG arm achieved 10.1% EBIT margin, marking its 7th consecutive profitable quarter.",
          "Maintained AAA credit rating with net cash rising to ₹4,520 Cr (up from ₹2,940 Cr YoY)."
        ],
        negative: [
          "Contested ₹327.5 Cr AY24-25 income-tax demand order remains a legal overhang.",
          "Ultra-low 11-day working capital is temporary and expected to normalize toward 45–50 days.",
          "Copper price volatility continues to swing reported top-line growth and dealer stocking."
        ],
        neutral: [
          "Does not issue formal annual revenue guidance; reiterated 11–13% W&C EBITDA margin guardrail.",
          "FMEG segment targets 1.5–2× industry growth pace under Project Spring.",
          "H1 FY27 consolidated revenue rose +46.2% YoY to ₹18,109 Cr."
        ]
      }
    },
    compareWith: ["tcs", "td-power-systems"]
  },
  {
    slug: "tcs",
    name: "Tata Consultancy Services",
    ticker: "TCS",
    bseCode: "532540",
    sector: "IT Services & Consulting",
    oneLiner: "India's largest IT exporter powering enterprise cloud, banking, and AI platforms.",
    themes: ["below-median", "unguided"],
    featured: false,
    price: 2546.00,
    priceDate: SNAPSHOT_DATE,
    marketCapCr: 921165,
    sharesCr: 361.81,
    ownerShareRatio: 0.995,
    fundamentals: {
      rocePct: 63.0,
      roePct: 51.8,
      debtToEquity: 0.10,
      high52W: 3350,
      low52W: 1976,
      promoterPct: 71.77,
      promoter1YChange: 0.0,
      pledgePct: 0.0,
      fiiPct: 9.01,
      diiPct: 13.57,
      creditRating: "CRISIL AAA / Stable"
    },
    industryBenchmark: {
      name: "Indian IT Services",
      industryPe: 22.1,
      industryGrowthCagr: "6–8%",
      industryGrowthMid: 7,
      note: "Global enterprise IT & AI modernization spend"
    },
    orderBook: {
      hasOrderBook: false,
      amountCr: null,
      modelLabel: "$9.6B Q2 TCV",
      inflowNote: "Quarterly deal TCV"
    },
    priceHistory1Y: {
      roc12mPct: -21.16,
      roc6mPct: 13.61,
      points: [
        ["2025-12-04", 3229.2], ["2025-12-19", 3282.0], ["2026-01-05", 3216.1], ["2026-01-19", 3163.6],
        ["2026-02-04", 2999.1], ["2026-02-19", 2677.9], ["2026-03-04", 2587.8], ["2026-03-19", 2356.0],
        ["2026-04-06", 2473.9], ["2026-04-20", 2579.6], ["2026-05-04", 2431.3], ["2026-05-19", 2327.1],
        ["2026-06-04", 2241.0], ["2026-06-19", 2125.0], ["2026-07-06", 2057.6], ["2026-07-20", 2251.1],
        ["2026-08-04", 2460.0], ["2026-08-19", 2289.0], ["2026-09-04", 2304.0], ["2026-09-18", 2105.0],
        ["2026-10-05", 2114.4], ["2026-10-19", 2460.9], ["2026-11-04", 2436.0], ["2026-11-19", 2342.7],
        ["2026-12-04", 2546.0]
      ]
    },
    flags: {
      green: [
        { tag: "Rock-solid 71.8% Tata", detail: "Zero change YoY · 0% pledge · AAA rated" },
        { tag: "Elite 63% ROCE", detail: "51.8% ROE · ₹12/sh Q2 interim dividend" },
        { tag: "Deep P/E discount", detail: "17.9× vs 22.1× IT sector & 28.9× 5Y median" },
        { tag: "$3.1B+ AI revenue", detail: ">10% of sales · $9.6B Q2 deal TCV" }
      ],
      red: [
        { tag: "Slow CC growth", detail: "Only +2.8% YoY constant currency (+0.5% QoQ)" },
        { tag: "12M price lag (-21%)", detail: "Underperformed broader Indian equities YoY" },
        { tag: "AI pricing shift", detail: "GenAI efficiency pressures legacy headcount billing" },
        { tag: "FY26 one-off charge", detail: "Non-operating restructuring/settlement hit FY26" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 84,
      reliabilityLabel: "Steady",
      periods: [
        { period: "FY24", guided: "26% EBIT", actual: "+6.8% · 24.6% EB", delta: "Missed -1.4%", status: "mixed" },
        { period: "FY25", guided: "26% EBIT", actual: "+6.0% · 24.3% EB", delta: "Missed -1.7%", status: "mixed" },
        { period: "FY26", guided: "24–26% EBIT", actual: "+4.6% · 25.0% EB", delta: "Met", status: "met" },
        { period: "Q1 FY27", guided: "24%+ EBIT", actual: "₹72,275 Cr (24.0%)", delta: "Met", status: "met" },
        { period: "Q2 FY27", guided: "24%+ EBIT", actual: "₹73,188 Cr (24.0%)", delta: "Met", status: "met" },
        { period: "FY27E", guided: "No rev guide", actual: "₹1,45,463 Cr H1", delta: "+12.6% YoY", status: "progress", progressPct: 54.5 }
      ]
    },
    peHistory: {
      spanLabel: "5 years (Dec 2021 – Dec 2026)",
      isFullFiveYear: true,
      median: 28.9,
      low: 13.9,
      lowDate: "Jul 2026",
      high: 39.0,
      highDate: "Jan 2022",
      sourceUrl: "https://www.screener.in/company/TCS/consolidated/#chart"
    },
    guidance: {
      status: "none",
      statusLabel: "No guidance",
      revenueDisplay: "No guide",
      revenueNote: "5Y audited CAGR: 10.2%",
      shortDetail: "5Y sales CAGR 10.2%",
      lines: [
        { label: "Baseline", value: "10.2% (5Y CAGR)" },
        { label: "EBIT Band", value: "24%+ operating" }
      ],
      sortGrowthPct: null,
      callLabel: "Q2 FY27 call · 8 Oct 2026",
      callUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7dc14216-f892-46f1-bf82-5c7b387a83b9.pdf",
      forecastRevenueRates: null,
      defaultMarginMode: "net",
      guidedEbitdaMargin: null,
      guidedEbitdaYears: [],
      guidedMarginNote: "No formal revenue guidance; starts at 5Y CAGR (10.22%) & FY26 net margin (18.52%)",
      targets: [
        { label: "AI revenue run-rate", value: "$3.1B+", detail: "Crossed 10% of total sales" },
        { label: "Q2 deal TCV", value: "$9.6B", detail: "Porsche AG / MHP & Best Buy AICC" },
        { label: "Operating margin", value: "24.0%", detail: "Attrition eased to 13.3%" }
      ]
    },
    whatChanged: {
      headline: "Annualized AI revenue crossed $3.1B as constant-currency growth stayed modest at 2.8% YoY.",
      summary: "Q2 INR revenue rose 11.2% YoY (+2.8% CC) at 24.0% EBIT margin; trades 38% below 5Y median P/E.",
      catalysts: [
        "17.85× trailing P/E vs 28.9× 5Y median & 22.1× IT sector.",
        "$3.1B+ annualized AI services & $9.6B Q2 deal wins.",
        "63% ROCE & ₹12/share interim dividend."
      ],
      watchouts: [
        "Constant-currency growth sluggish at +2.8% YoY.",
        "AI productivity may compress legacy seat-based billing.",
        "Test 5–7% growth in forecast to stress-test downside."
      ]
    },
    trackRecord: {
      fy26Projected: "No formal annual revenue guidance",
      fy26Delivered: "₹2,67,021 Cr (+4.6% YoY)",
      fy26Verdict: "No guide",
      fy26Note: "FY26 INR revenue slowed to 4.6% vs 10.2% 5Y CAGR.",
      fy27TargetMidCr: null,
      fy27TargetLabel: "No formal FY27 target",
      h1ActualCr: 145463,
      h1Note: "H1 FY27 INR revenue +12.6% YoY to ₹1,45,463 Cr."
    },
    annualSalesHistory: [
      { fy: "FY21", sales: 164177 },
      { fy: "FY22", sales: 191754 },
      { fy: "FY23", sales: 225458 },
      { fy: "FY24", sales: 240893 },
      { fy: "FY25", sales: 255324 },
      { fy: "FY26", sales: 267021 }
    ],
    pl: {
      note: "Consolidated · ₹ crore unless stated (FY26 one-offs reflect restructuring/settlement)",
      fy26:  { revenue: 267021, opCosts: 194623, ebitda: 72398, da: 5560, ebit: 66838, finance: 1227, otherIncome: 3670, oneOffs: -3794, pbt: 65487, tax: 16033, netProfit: 49454, eps: 136.01 },
      h1fy26:{ revenue: 129236, opCosts: 94383,  ebitda: 34853, da: 2774, ebit: 32079, finance: 424,  otherIncome: 1392, oneOffs: 0,     pbt: 33047, tax: 8097,  netProfit: 24950, eps: 68.64 },
      h1fy27:{ revenue: 145463, opCosts: 108092, ebitda: 37371, da: 2501, ebit: 34870, finance: 525,  otherIncome: 2237, oneOffs: 0,     pbt: 36582, tax: 9228,  netProfit: 27354, eps: 75.27 }
    },
    sources: {
      transcriptLabel: "Q2 FY27 transcript (BSE)",
      transcriptUrl: "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7dc14216-f892-46f1-bf82-5c7b387a83b9.pdf",
      pptLabel: "Q2 FY27 fact sheet",
      pptUrl: "https://www.tcs.com/content/dam/tcs/investor-relations/financial-statements/2026-27/q2/Presentations/Q2%202026-27%20Fact%20Sheet.pdf",
      resultsLabel: "Q2 FY27 results",
      resultsUrl: "https://www.screener.in/company/source/quarter/3365/9/2026/",
      annualReportUrl: "https://www.bseindia.com/xml-data/corpfiling/AttachHis/ad42e748-d73c-4c79-8c52-bcf1b1399bc1.pdf",
      irUrl: "https://www.tcs.com/investor-relations/financial-statements",
      screenerUrl: "https://www.screener.in/company/TCS/consolidated/"
    },
    concallIndex: {
      congrats: 1,
      count: 44,
      tone: "Neutral",
      takeaways: {
        positive: [
          "Annualized AI services revenue crossed $3.1B, now exceeding 10% of total sales.",
          "Booked $9.6B in Q2 total contract value (TCV), led by Porsche AG / MHP and Best Buy wins.",
          "Delivered industry-leading 63% ROCE and declared a ₹12/share Q2 interim dividend."
        ],
        negative: [
          "Constant-currency revenue growth stayed sluggish at +2.8% YoY (+0.5% QoQ).",
          "GenAI productivity gains continue to pressure legacy headcount-based renewal pricing.",
          "Discretionary enterprise tech spending in US and European markets remains cautious."
        ],
        neutral: [
          "Held operating (EBIT) margin steady at 24.0%, at the bottom of the 24–26% aspirational band.",
          "LTM IT services attrition eased further to 13.3%.",
          "Consistent with company policy, management does not provide formal annual revenue guidance."
        ]
      }
    },
    compareWith: ["polycab-india", "td-power-systems"]
  }
];
