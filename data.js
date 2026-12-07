// QuarterNote — Verified Q2 FY27 Indian Stock Dataset
// All financial figures in ₹ crore unless stated; prices and EPS in ₹.
// Closing prices, 1Y price history, ROCE/ROE/D/E, shareholding & P/E history dated 4 Dec 2026 from Screener.in.
// Earnings-call guidance, past guidance vs actuals, and credit/governance flags sourced from BSE/NSE filings & rating agencies.

const SNAPSHOT_DATE = "2026-12-04";
const SNAPSHOT_DATE_LABEL = "4 Dec 2026 close";

const DISCOVERY_THEMES = [
  {
    id: "all",
    label: "All 8 companies",
    description: "Every company in this pilot, from raised-guidance compounders to unguided blue chips."
  },
  {
    id: "raised",
    label: "Raised guidance",
    description: "Management lifted FY27 revenue targets (or moved to the top end) after strong H1 execution."
  },
  {
    id: "ai-power",
    label: "AI & Data-Center Infra",
    description: "Precision engineering, liquid cooling, and generators benefiting from global power and AI data-center buildouts."
  },
  {
    id: "below-median",
    label: "Below 5Y median P/E",
    description: "Companies trading below their historical median P/E multiple as of 4 Dec 2026."
  },
  {
    id: "unguided",
    label: "Unguided (5Y CAGR)",
    description: "No formal annual revenue guidance — forecasts start from audited 5-year historical revenue CAGR."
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
        { period: "FY24", guided: "+12–15%", actual: "+14.8%", delta: "+1.3 pp", status: "beat" },
        { period: "FY25", guided: "+20–25%", actual: "+27.8%", delta: "+5.3 pp", status: "beat" },
        { period: "FY26", guided: "+20–25% init.", actual: "+45.2%", delta: "+22.7 pp", status: "beat" },
        { period: "Q1 FY27", guided: "~₹600+ Cr", actual: "₹640 Cr", delta: "+6.7%", status: "beat" },
        { period: "Q2 FY27", guided: "~₹725+ Cr", actual: "₹841 Cr", delta: "+16.0%", status: "beat" },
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
      statusLabel: "Raised",
      revenueDisplay: "56–62%",
      revenueNote: "₹2,900–3,000 Cr FY27 · ₹3,400–3,500 Cr FY28",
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
    compareWith: ["mtar-technologies", "aeroflex-industries"]
  },
  {
    slug: "mtar-technologies",
    name: "MTAR Technologies",
    ticker: "MTARTECH",
    bseCode: "543270",
    sector: "Clean Energy & Defence",
    oneLiner: "Precision components for solid-oxide fuel cells, civil nuclear, aerospace, and defence.",
    themes: ["ai-power"],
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
        { period: "FY24", guided: "+45–50% init.", actual: "+1.2%", delta: "-46.3 pp", status: "miss" },
        { period: "FY25", guided: "+30–35% init.", actual: "+16.4%", delta: "-16.1 pp", status: "miss" },
        { period: "FY26", guided: "+25–30%", actual: "+29.6%", delta: "+2.1 pp", status: "beat" },
        { period: "Q1 FY27", guided: "Strong ramp", actual: "₹361 Cr (+130%)", delta: "Beat", status: "beat" },
        { period: "Q2 FY27", guided: "24% EBITDA", actual: "₹407 Cr (24.4%)", delta: "+0.4 pp", status: "beat" },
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
      statusLabel: "Maintained",
      revenueDisplay: "80%",
      revenueNote: "Management expects to exceed",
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
      fy26Note: "Hit revenue target; EBITDA finished ~50 bps shy.",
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
        { period: "FY25", guided: "+15–20%", actual: "+18.2%", delta: "+0.7 pp", status: "beat" },
        { period: "FY26", guided: "Mid-teens+", actual: "+17.5%", delta: "Met", status: "met" },
        { period: "Q1 FY27", guided: "Scaling skids", actual: "₹145 Cr (+73%)", delta: "Beat", status: "beat" },
        { period: "Q2 FY27", guided: "First ₹200 Cr qtr", actual: "₹207 Cr (+87%)", delta: "+3.5%", status: "beat" },
        { period: "FY27E", guided: "₹715–725 Cr (~63%)", actual: "₹352 Cr H1", delta: "48.9% done", status: "progress", progressPct: 48.9 }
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
      statusLabel: "Raised",
      revenueDisplay: "~60–63%",
      revenueNote: "₹715–725 Cr FY27 · ₹1,500 Cr FY30 goal",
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
        { period: "FY26", guided: "₹3,900–4,100 Cr", actual: "₹4,221 Cr (+36%)", delta: "+5.5%", status: "beat" },
        { period: "Q1 FY27", guided: "STQC ramp", actual: "₹1,402 Cr (+89%)", delta: "Beat", status: "beat" },
        { period: "Q2 FY27", guided: "14–15% EBITDA", actual: "₹1,746 Cr (17.4%)", delta: "+2.9 pp", status: "beat" },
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
      statusLabel: "Raised",
      revenueDisplay: "54–61%",
      revenueNote: "₹6,500–6,800 Cr FY27 · 9–10% PAT margin",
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
        { tag: "Margin slip", detail: "Q2 EBITDA margin -34 bps YoY to 9.7% (chip pass-through)" },
        { tag: "ESOP / stake drift", detail: "Promoter % eased -1.26 pp YoY via ESOPs/trust" },
        { tag: "Heavy PCB capex", detail: "Multi-layer PCB backward integration execution risk" }
      ]
    },
    guidanceHistory: {
      reliabilityScore: 76,
      reliabilityLabel: "Good",
      periods: [
        { period: "FY24", guided: "+40–45%", actual: "+54.0%", delta: "+11.5 pp", status: "beat" },
        { period: "FY25", guided: "+35–40% init.", actual: "+20.1%", delta: "-17.4 pp", status: "miss" },
        { period: "FY26", guided: "~30% · ₹400 Cr EB", actual: "+27.2% · ₹546 Cr EB", delta: "-2.8 pp rev", status: "mixed" },
        { period: "Q1 FY27", guided: "+35%+ pace", actual: "₹1,589 Cr (+68%)", delta: "Beat", status: "beat" },
        { period: "Q2 FY27", guided: "10% EBITDA", actual: "₹1,990 Cr (9.7%)", delta: "-0.3 pp", status: "met" },
        { period: "FY27E", guided: "+40–45% (~₹6,867 Cr)", actual: "₹3,579 Cr H1", delta: "52.1% done", status: "progress", progressPct: 52.1 }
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
      statusLabel: "Raised",
      revenueDisplay: "40–45%",
      revenueNote: "Up from 35%+ · 30–35% 3–5Y CAGR",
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
        "Q2 EBITDA margin dipped 34 bps to 9.7%.",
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
        { tag: "9 straight QoQ rises", detail: "Q2 EBITDA +71% YoY · margin +247 bps" },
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
        { period: "FY24", guided: "+10–15% init.", actual: "-8.3%", delta: "-20.8 pp", status: "miss" },
        { period: "FY25", guided: "+18–22%", actual: "+26.6%", delta: "+6.6 pp", status: "beat" },
        { period: "FY26", guided: "~40%", actual: "+46.0%", delta: "+6.0 pp", status: "beat" },
        { period: "Q1 FY27", guided: "26–30% pace", actual: "₹484 Cr (+50%)", delta: "Beat", status: "beat" },
        { period: "Q2 FY27", guided: "33–35% GM", actual: "₹525 Cr (34.1% GM)", delta: "Met", status: "met" },
        { period: "FY27E", guided: "~30% (~₹2,084 Cr)", actual: "₹1,009 Cr H1", delta: "48.4% done", status: "progress", progressPct: 48.4 }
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
      statusLabel: "Upper end",
      revenueDisplay: "~30%",
      revenueNote: "Top of 26–30% · Double FY26–FY29",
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
      fy26Note: "Exceeded FY26 top-line guidance by 600 bps.",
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
    compareWith: ["syrma-sgs", "mtar-technologies"]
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
      reliabilityLabel: "High (guardrails)",
      periods: [
        { period: "FY24", guided: "11–13% W&C EB", actual: "13.8% · +28% rev", delta: "+0.8 pp", status: "beat" },
        { period: "FY25", guided: "11–13% W&C EB", actual: "13.2% · +24% rev", delta: "+0.2 pp", status: "beat" },
        { period: "FY26", guided: "11–13% W&C EB", actual: "13.9% · +29% rev", delta: "+0.9 pp", status: "beat" },
        { period: "Q1 FY27", guided: "1.5–2× ind. FMEG", actual: "₹8,210 Cr (+39%)", delta: "Beat", status: "beat" },
        { period: "Q2 FY27", guided: "11–13% W&C EB", actual: "₹9,899 Cr (14.4%)", delta: "+1.4 pp", status: "beat" },
        { period: "FY27E", guided: "No rev guide (5Y 26.9%)", actual: "₹18,109 Cr H1", delta: "+46.2% YoY", status: "progress", progressPct: 62.7 }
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
      statusLabel: "No revenue guide",
      revenueDisplay: "No guide",
      revenueNote: "5Y audited CAGR: 26.9%",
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
      reliabilityLabel: "Steady (margins)",
      periods: [
        { period: "FY24", guided: "No rev · 26% EBIT", actual: "+6.8% · 24.6% EBIT", delta: "-1.4 pp EB", status: "mixed" },
        { period: "FY25", guided: "No rev · 26% EBIT", actual: "+6.0% · 24.3% EBIT", delta: "-1.7 pp EB", status: "mixed" },
        { period: "FY26", guided: "No rev · 24–26% EB", actual: "+4.6% · 25.0% EBIT", delta: "Met EBIT", status: "met" },
        { period: "Q1 FY27", guided: "24%+ EBIT band", actual: "₹72,275 Cr (24.0%)", delta: "Met", status: "met" },
        { period: "Q2 FY27", guided: "24%+ EBIT band", actual: "₹73,188 Cr (24.0%)", delta: "Met", status: "met" },
        { period: "FY27E", guided: "No rev guide (5Y 10.2%)", actual: "₹1,45,463 Cr H1", delta: "+12.6% YoY", status: "progress", progressPct: 54.5 }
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
      statusLabel: "No revenue guide",
      revenueDisplay: "No guide",
      revenueNote: "5Y audited CAGR: 10.2%",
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
    compareWith: ["polycab-india", "td-power-systems"]
  }
];
