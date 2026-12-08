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
    id: "large-cap",
    label: "Large caps",
    description: "Nifty 50 & Nifty Next 50 household leaders (₹50,000 Cr+ market cap) with explicit guidance or backlogs."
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
    "slug": "td-power-systems",
    "name": "TD Power Systems",
    "ticker": "TDPOWERSYS",
    "bseCode": "533553",
    "sector": "Power & Data-Center Infra",
    "oneLiner": "AC generators & electric motors for gas turbines, AI data centers, and renewable plants.",
    "themes": [
      "raised",
      "ai-power"
    ],
    "featured": true,
    "price": 684.2,
    "priceDate": "2026-12-07",
    "marketCapCr": 21994,
    "sharesCr": 31.28,
    "ownerShareRatio": 1,
    "fundamentals": {
      "rocePct": 34,
      "roePct": 24.7,
      "debtToEquity": 0,
      "high52W": 856,
      "low52W": 301,
      "promoterPct": 26.51,
      "promoter1YChange": -0.36,
      "pledgePct": 0,
      "fiiPct": 22.66,
      "diiPct": 29.21,
      "creditRating": "CRISIL AA- / Stable"
    },
    "industryBenchmark": {
      "name": "Heavy Electrical Equipment",
      "industryPe": 56.5,
      "industryGrowthCagr": "16–18%",
      "industryGrowthMid": 17,
      "note": "Global gas-turbine & data-center power equipment cycle"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 2319,
      "asOf": "Sep 2026",
      "inflowNote": "Q2 inflows +70% YoY"
    },
    "priceHistory1Y": {
      "roc12mPct": 102.21,
      "roc6mPct": 11.32,
      "dma50": 699.27,
      "dma200": 610.18,
      "points": [
        [
          "2025-12-08",
          337.4
        ],
        [
          "2025-12-22",
          371.5
        ],
        [
          "2026-01-06",
          344.23
        ],
        [
          "2026-01-21",
          317.55
        ],
        [
          "2026-02-05",
          404.8
        ],
        [
          "2026-02-19",
          442.05
        ],
        [
          "2026-03-06",
          439.38
        ],
        [
          "2026-03-20",
          431.62
        ],
        [
          "2026-04-09",
          438.75
        ],
        [
          "2026-04-24",
          556.42
        ],
        [
          "2026-05-11",
          589.35
        ],
        [
          "2026-05-25",
          650.9
        ],
        [
          "2026-06-09",
          615.5
        ],
        [
          "2026-06-24",
          631.45
        ],
        [
          "2026-07-09",
          545
        ],
        [
          "2026-07-23",
          569.7
        ],
        [
          "2026-08-06",
          613.85
        ],
        [
          "2026-08-21",
          767.4
        ],
        [
          "2026-09-04",
          740.1
        ],
        [
          "2026-09-21",
          747.3
        ],
        [
          "2026-10-06",
          816
        ],
        [
          "2026-10-21",
          689.35
        ],
        [
          "2026-11-05",
          669.2
        ],
        [
          "2026-11-20",
          619
        ],
        [
          "2026-12-07",
          682.25
        ]
      ],
      "dma50Series": [
        350.86,
        360.29,
        367.21,
        358.84,
        353.23,
        362.83,
        381.13,
        393.43,
        415.62,
        443.13,
        474.27,
        511.49,
        558.38,
        597.72,
        612.3,
        608.98,
        594.09,
        615.75,
        639.72,
        673.7,
        714.24,
        754.36,
        745.29,
        720.28,
        699.27
      ],
      "dma200Series": [
        260.69,
        270.05,
        279.21,
        286.76,
        294.42,
        305.04,
        315.88,
        324.03,
        333.85,
        346.16,
        363.05,
        382.21,
        401.81,
        421.64,
        437.12,
        451.78,
        464.62,
        486.57,
        504.05,
        522.23,
        542.87,
        563.64,
        583.1,
        597.69,
        610.18
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "Debt-free (₹0 Cr)",
          "detail": "Cleared borrowings (₹18 Cr → ₹0 Cr · D/E 0.00)"
        },
        {
          "tag": "Credit upgrade + CFO",
          "detail": "CRISIL AA- / Stable · FY26 CFO tripled to ₹129 Cr"
        },
        {
          "tag": "Siemens JV & +70% inflows",
          "detail": "Two-pole generator JV live · 35.1% ROCE"
        }
      ],
      "red": [
        {
          "tag": "Low promoter stake",
          "detail": "26.5% promoter holding after past declassifications"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 92,
      "reliabilityLabel": "High",
      "periods": [
        {
          "period": "FY24",
          "guided": "+12–15%",
          "actual": "+14.8%",
          "delta": "Beat +1.3%",
          "status": "beat"
        },
        {
          "period": "FY25",
          "guided": "+20–25%",
          "actual": "+27.8%",
          "delta": "Beat +5.3%",
          "status": "beat"
        },
        {
          "period": "FY26",
          "guided": "+20–25%",
          "actual": "+45.2%",
          "delta": "Beat +22.7%",
          "status": "beat"
        },
        {
          "period": "FY27E",
          "guided": "₹2,900–3,000 Cr",
          "actual": "₹1,481 Cr H1",
          "delta": "50.2% done",
          "status": "progress",
          "progressPct": 50.2
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 41.2,
      "low": 19.2,
      "lowDate": "Nov 2022",
      "high": 91.5,
      "highDate": "Sep 2026",
      "sourceUrl": "https://www.screener.in/company/TDPOWERSYS/consolidated/#chart"
    },
    "guidance": {
      "status": "raised",
      "statusLabel": "Guidance raised",
      "revenueDisplay": "56–62%",
      "revenueNote": "₹2,900–3,000 Cr FY27 · ₹3,400–3,500 Cr FY28",
      "shortDetail": "56–62% · ₹2.9–3k Cr FY27",
      "detailLines": [
        "FY27: ₹2.9–3k Cr",
        "(56–62%) · FY28 ₹3.4–3.5k"
      ],
      "lines": [
        {
          "label": "Range",
          "value": "56–62%"
        },
        {
          "label": "FY27 Guide",
          "value": "₹2,900–3,000 Cr"
        },
        {
          "label": "FY28 Guide",
          "value": "₹3,400–3,500 Cr"
        }
      ],
      "sortGrowthPct": 58.9,
      "callLabel": "Q2 FY27 call · 13 Nov 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=dab07915-b382-4b02-bbe8-f8b5724cb3c4.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 58.9,
          "basis": "guided",
          "note": "Midpoint of ₹2,900–3,000 Cr FY27 revenue guidance"
        },
        {
          "year": "FY28E",
          "rate": 16.9,
          "basis": "guided",
          "note": "Midpoint of initial ₹3,400–3,500 Cr FY28 guidance"
        },
        {
          "year": "FY29E",
          "rate": 16.9,
          "basis": "carried",
          "note": "Carries forward FY28E guided growth rate"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 19.5,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "19–20% EBITDA margin guidance from Q2 FY27 call",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": "₹2,900–3,000 Cr",
          "detail": "Raised from >₹2,400 Cr (+56–62% YoY)"
        },
        {
          "label": "FY28 revenue",
          "value": "₹3,400–3,500 Cr",
          "detail": "Initial floor; upside likely"
        },
        {
          "label": "EBITDA margin",
          "value": "19–20%",
          "detail": ">20% once Siemens plant scales"
        }
      ]
    },
    "whatChanged": {
      "headline": "Raised FY27 revenue target to ₹2,900–3,000 Cr and put FY28 on the board.",
      "summary": "Exports drove 92% of H1 inflows across AI data-center power and gas turbines (+70% YoY Q2 bookings), prompting a ₹500+ Cr FY27 upgrade.",
      "catalysts": [
        "Q2 order inflows +70% YoY; visibility stretches to 2030.",
        "Siemens Energy two-pole generator JV live with bookings underway.",
        "H1 revenue ₹1,481 Cr = 50.2% of raised FY27 midpoint."
      ],
      "watchouts": [
        "Siemens plant setup costs may trim near-term margins.",
        "63.3× P/E vs 41.2× 5Y median leaves less cushion.",
        "92% export inflow skew adds FX & global capex sensitivity."
      ]
    },
    "trackRecord": {
      "fy26Projected": "~₹1,500–1,600 Cr (+20–25% init.)",
      "fy26Delivered": "₹1,856 Cr (+45.2% YoY)",
      "fy26Verdict": "Beat",
      "fy26Note": "Closed FY26 well ahead of early-year projections.",
      "fy27TargetMidCr": 2950,
      "fy27TargetLabel": "₹2,900–3,000 Cr",
      "h1ActualCr": 1481,
      "h1Note": "50.2% reached in H1; H2 guided at ₹725–750 Cr/qtr."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 594
      },
      {
        "fy": "FY22",
        "sales": 797
      },
      {
        "fy": "FY23",
        "sales": 872
      },
      {
        "fy": "FY24",
        "sales": 1001
      },
      {
        "fy": "FY25",
        "sales": 1279
      },
      {
        "fy": "FY26",
        "sales": 1856
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 1856,
        "opCosts": 1521,
        "ebitda": 335,
        "da": 23,
        "ebit": 312,
        "finance": 8,
        "otherIncome": 22,
        "oneOffs": 0,
        "pbt": 326,
        "tax": 87,
        "netProfit": 239,
        "eps": 7.64
      },
      "h1fy26": {
        "revenue": 824,
        "opCosts": 672,
        "ebitda": 152,
        "da": 10,
        "ebit": 142,
        "finance": 1,
        "otherIncome": 8,
        "oneOffs": 0,
        "pbt": 149,
        "tax": 39,
        "netProfit": 110,
        "eps": 3.53
      },
      "h1fy27": {
        "revenue": 1481,
        "opCosts": 1186,
        "ebitda": 295,
        "da": 15,
        "ebit": 280,
        "finance": 0,
        "otherIncome": 5,
        "oneOffs": 0,
        "pbt": 285,
        "tax": 75,
        "netProfit": 210,
        "eps": 6.7
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=dab07915-b382-4b02-bbe8-f8b5724cb3c4.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5a12caf6-cf27-425c-8a63-9300311df871.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/3385/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/424c4c46-8b6d-4689-8ab9-68f43e6bdeaf.pdf",
      "irUrl": "https://www.tdps.co.in/",
      "screenerUrl": "https://www.screener.in/company/TDPOWERSYS/consolidated/"
    },
    "concallIndex": {
      "congrats": 10,
      "count": 45,
      "tone": "Bullish",
      "takeaways": {
        "positive": [
          "Raised FY27 revenue guidance by ₹500+ Cr to ₹2,900–3,000 Cr.",
          "Q2 inflows surged +70% YoY on AI data-center & gas-turbine demand; Siemens JV now booking orders."
        ],
        "negative": [
          "Pre-operating costs for the new Siemens facility may trim near-term margins."
        ],
        "neutral": [
          "Put initial FY28 revenue floor on the board at ₹3,400–3,500 Cr."
        ]
      },
      "skepticism": {
        "score": 2,
        "level": "Low",
        "items": [
          {
            "topic": "Margins",
            "pushback": "Will Siemens plant setup costs drag H2 EBITDA?",
            "defence": "Guided 19–20% near term, >20% post ramp.",
            "verdict": "Convincing",
            "status": "ok"
          }
        ]
      }
    },
    "compareWith": [
      "mtar-technologies",
      "aeroflex-industries"
    ]
  },
  {
    "slug": "mtar-technologies",
    "name": "MTAR Technologies",
    "ticker": "MTARTECH",
    "bseCode": "543270",
    "sector": "Clean Energy & Defence",
    "oneLiner": "Precision components for solid-oxide fuel cells, civil nuclear, aerospace, and defence.",
    "themes": [
      "order-giants",
      "ai-power"
    ],
    "featured": false,
    "price": 7019,
    "priceDate": "2026-12-07",
    "marketCapCr": 21590,
    "sharesCr": 3.076,
    "ownerShareRatio": 1,
    "fundamentals": {
      "rocePct": 15.1,
      "roePct": 12.4,
      "debtToEquity": 0.46,
      "high52W": 8715,
      "low52W": 2238,
      "promoterPct": 29.23,
      "promoter1YChange": -2.18,
      "pledgePct": 0.52,
      "fiiPct": 20.87,
      "diiPct": 27.09,
      "creditRating": "ICRA A+ / Stable"
    },
    "industryBenchmark": {
      "name": "Precision Engg & Clean Energy",
      "industryPe": 109.5,
      "industryGrowthCagr": "20–25%",
      "industryGrowthMid": 22.5,
      "note": "Defence, nuclear & global fuel-cell supply chain"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 5977,
      "asOf": "Sep 2026",
      "inflowNote": "2× since Mar '26"
    },
    "priceHistory1Y": {
      "roc12mPct": 201.16,
      "roc6mPct": -0.57,
      "dma50": 6710.51,
      "dma200": 6177.87,
      "points": [
        [
          "2025-12-08",
          2328.3
        ],
        [
          "2025-12-22",
          2459.2
        ],
        [
          "2026-01-06",
          2535.8
        ],
        [
          "2026-01-21",
          2437.3
        ],
        [
          "2026-02-05",
          3283.5
        ],
        [
          "2026-02-19",
          3647.9
        ],
        [
          "2026-03-06",
          3782.2
        ],
        [
          "2026-03-20",
          3525.3
        ],
        [
          "2026-04-09",
          4158.5
        ],
        [
          "2026-04-24",
          5139.2
        ],
        [
          "2026-05-11",
          6520
        ],
        [
          "2026-05-25",
          7951
        ],
        [
          "2026-06-09",
          7458
        ],
        [
          "2026-06-24",
          7777
        ],
        [
          "2026-07-09",
          6938.5
        ],
        [
          "2026-07-23",
          5875
        ],
        [
          "2026-08-06",
          6959
        ],
        [
          "2026-08-21",
          7029.5
        ],
        [
          "2026-09-04",
          7161
        ],
        [
          "2026-09-21",
          7015.5
        ],
        [
          "2026-10-06",
          7718.5
        ],
        [
          "2026-10-21",
          6932
        ],
        [
          "2026-11-05",
          5735
        ],
        [
          "2026-11-20",
          5614.5
        ],
        [
          "2026-12-07",
          7012
        ]
      ],
      "dma50Series": [
        2314.29,
        2399.44,
        2454.22,
        2492.66,
        2546.51,
        2770.83,
        3038.13,
        3260.4,
        3501.17,
        3890.19,
        4386.09,
        5112.22,
        5911.86,
        6780.99,
        7243.28,
        7251.44,
        6941.37,
        6878.06,
        6685.52,
        6687.75,
        6943.04,
        7231.91,
        7128.97,
        6877.23,
        6710.51
      ],
      "dma200Series": [
        1703.12,
        1753.15,
        1809.6,
        1879.76,
        1956.54,
        2064.63,
        2173.6,
        2268.6,
        2376.8,
        2540.03,
        2767.43,
        3057.64,
        3359.24,
        3701.65,
        3993.25,
        4213.43,
        4412.93,
        4676.15,
        4899.05,
        5132.87,
        5381.7,
        5637.63,
        5860.26,
        6021.42,
        6177.87
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "Working capital fix",
          "detail": "Dropped sharply from 172 days → 50 days in Q2"
        },
        {
          "tag": "Massive backlog",
          "detail": "₹5,977 Cr order book (6.8× FY26 sales)"
        },
        {
          "tag": "Credit upgrade",
          "detail": "ICRA A+ / Stable · FY26 CFO doubled to ₹197 Cr"
        }
      ],
      "red": [
        {
          "tag": "Promoter selling",
          "detail": "Promoter stake trimmed -2.2% YoY (to 29.2%)"
        },
        {
          "tag": "Promoter pledge",
          "detail": "0.52% of promoter equity remains pledged"
        },
        {
          "tag": "Past guidance cuts",
          "detail": "Missed & cut FY24–FY25 revenue targets"
        },
        {
          "tag": "Rising debt + concentration",
          "detail": "Borrowings rose ₹177→₹377 Cr · Heavy Bloom Energy share"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 54,
      "reliabilityLabel": "Mixed",
      "periods": [
        {
          "period": "FY24",
          "guided": "+45–50%",
          "actual": "+1.2%",
          "delta": "Missed -46.3%",
          "status": "miss"
        },
        {
          "period": "FY25",
          "guided": "+30–35%",
          "actual": "+16.4%",
          "delta": "Missed -16.1%",
          "status": "miss"
        },
        {
          "period": "FY26",
          "guided": "+25–30%",
          "actual": "+29.6%",
          "delta": "Beat +2.1%",
          "status": "beat"
        },
        {
          "period": "FY27E",
          "guided": "+80% (₹1,577 Cr)",
          "actual": "₹768 Cr H1",
          "delta": "48.7% done",
          "status": "progress",
          "progressPct": 48.7
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 93.5,
      "low": 52.8,
      "lowDate": "Mar 2023",
      "high": 496.2,
      "highDate": "Jun 2026",
      "sourceUrl": "https://www.screener.in/company/MTARTECH/consolidated/#chart"
    },
    "guidance": {
      "status": "maintained",
      "statusLabel": "Guidance maintained",
      "revenueDisplay": "80%",
      "revenueNote": "Management expects to exceed",
      "shortDetail": "Expects to beat · ₹1,577 Cr",
      "detailLines": [
        "FY27: ₹1,577 Cr (80%+)",
        "EBITDA: 24% (may beat)"
      ],
      "lines": [
        {
          "label": "FY27 Guide",
          "value": "₹1,577 Cr (+80%)"
        },
        {
          "label": "EBITDA Guide",
          "value": "24% (may beat)"
        }
      ],
      "sortGrowthPct": 80,
      "callLabel": "Q2 FY27 call · 30 Oct 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=315a79b0-dc7d-4251-a6c8-3bb01c937c99.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 80,
          "basis": "guided",
          "note": "80% FY27 revenue growth guidance reaffirmed on Q2 FY27 call"
        },
        {
          "year": "FY28E",
          "rate": 80,
          "basis": "carried",
          "note": "Carries forward FY27E guided growth rate"
        },
        {
          "year": "FY29E",
          "rate": 80,
          "basis": "carried",
          "note": "Carries forward FY28E growth rate"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 24,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "24% FY27 EBITDA margin guidance from Q2 FY27 call",
      "targets": [
        {
          "label": "FY27 revenue growth",
          "value": "80%",
          "detail": "Reaffirmed; management expects to beat"
        },
        {
          "label": "FY27 EBITDA margin",
          "value": "24%",
          "detail": "H1 already hit 24.0%"
        },
        {
          "label": "FY27 ROCE target",
          "value": "~23%",
          "detail": "WC days cut 172 → 50"
        }
      ]
    },
    "whatChanged": {
      "headline": "Reaffirmed 80% FY27 growth target as order book swelled to ₹5,977 Cr.",
      "summary": "Q2 revenue tripled YoY to ₹406.8 Cr at 24.4% EBITDA margin; management expects to exceed both 80% growth and 24% margin.",
      "catalysts": [
        "Order book more than doubled since March to ₹5,976.5 Cr.",
        "Working capital days compressed from 172 to 50.",
        "H1 revenue ₹768 Cr (+163% YoY) = 48.7% of FY27 goal."
      ],
      "watchouts": [
        "Past FY24–FY25 guidance cuts urge caution beyond FY27.",
        "Promoters trimmed stake by 2.18 pp YoY.",
        "114.2× trailing P/E prices in flawless multi-year execution."
      ]
    },
    "trackRecord": {
      "fy26Projected": "+25–30% revenue & 20–21% EBITDA",
      "fy26Delivered": "₹876 Cr (+29.6%), 19.5% EBITDA",
      "fy26Verdict": "Met",
      "fy26Note": "Hit revenue target; EBITDA finished ~0.5% shy.",
      "fy27TargetMidCr": 1577,
      "fy27TargetLabel": "₹1,577 Cr (+80%)",
      "h1ActualCr": 768,
      "h1Note": "48.7% achieved in H1; H2 carries heavier dispatches."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 246
      },
      {
        "fy": "FY22",
        "sales": 322
      },
      {
        "fy": "FY23",
        "sales": 574
      },
      {
        "fy": "FY24",
        "sales": 581
      },
      {
        "fy": "FY25",
        "sales": 676
      },
      {
        "fy": "FY26",
        "sales": 876
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated (trailing P/E reflects filed H1 FY27)",
      "fy26": {
        "revenue": 876,
        "opCosts": 705,
        "ebitda": 171,
        "da": 35,
        "ebit": 136,
        "finance": 29,
        "otherIncome": 23,
        "oneOffs": -4,
        "pbt": 126,
        "tax": 32,
        "netProfit": 94,
        "eps": 30.57
      },
      "h1fy26": {
        "revenue": 292,
        "opCosts": 247,
        "ebitda": 45,
        "da": 17,
        "ebit": 28,
        "finance": 12,
        "otherIncome": 4,
        "oneOffs": 0,
        "pbt": 20,
        "tax": 5,
        "netProfit": 15,
        "eps": 4.89
      },
      "h1fy27": {
        "revenue": 768,
        "opCosts": 583,
        "ebitda": 184,
        "da": 21,
        "ebit": 163,
        "finance": 32,
        "otherIncome": 16,
        "oneOffs": 0,
        "pbt": 148,
        "tax": 38,
        "netProfit": 110,
        "eps": 35.78
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=315a79b0-dc7d-4251-a6c8-3bb01c937c99.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8bb8233b-c500-40b9-b1f4-46c4b4923074.pdf",
      "resultsLabel": "MTAR IR filings",
      "resultsUrl": "https://www.mtar.in/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/99b4f1ca-070a-4ee0-b54e-37e99d14d78b.pdf",
      "irUrl": "https://www.mtar.in/",
      "screenerUrl": "https://www.screener.in/company/MTARTECH/consolidated/"
    },
    "concallIndex": {
      "congrats": 5,
      "count": 28,
      "tone": "Bullish",
      "takeaways": {
        "positive": [
          "Order book doubled since March to ₹5,977 Cr; Q2 sales tripled YoY to ₹407 Cr at 24.4% EBITDA margin.",
          "Working capital cycle compressed sharply from 172 days down to 50 days."
        ],
        "negative": [
          "Heavy revenue concentration around Bloom Energy fuel-cell dispatches.",
          "Past FY24–FY25 guidance cuts still weigh on multi-year forecasting credibility."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 6,
        "level": "Moderate",
        "items": [
          {
            "topic": "Concentration",
            "pushback": "How exposed is growth if Bloom Energy slows orders?",
            "defence": "Nuclear & aerospace scaling alongside fuel cells.",
            "verdict": "Unresolved",
            "status": "risk"
          },
          {
            "topic": "Track record",
            "pushback": "After FY24–25 cuts, is 80% FY27 growth truly safe?",
            "defence": "49% already billed in H1 on ₹5,977 Cr backlog.",
            "verdict": "Prove in H2",
            "status": "watch"
          }
        ]
      }
    },
    "compareWith": [
      "td-power-systems",
      "syrma-sgs"
    ]
  },
  {
    "slug": "aeroflex-industries",
    "name": "Aeroflex Industries",
    "ticker": "AEROFLEX",
    "bseCode": "543972",
    "sector": "Industrial Flow & Liquid Cooling",
    "oneLiner": "Stainless-steel flexible hoses and AI data-center liquid-cooling skids.",
    "themes": [
      "raised",
      "ai-power"
    ],
    "featured": false,
    "price": 505.5,
    "priceDate": "2026-12-07",
    "marketCapCr": 6689,
    "sharesCr": 13.23,
    "ownerShareRatio": 1,
    "fundamentals": {
      "rocePct": 18.9,
      "roePct": 14.1,
      "debtToEquity": 0.05,
      "high52W": 614,
      "low52W": 158,
      "promoterPct": 65.47,
      "promoter1YChange": -1.52,
      "pledgePct": 0,
      "fiiPct": 3.93,
      "diiPct": 1.42,
      "creditRating": "Investment Grade · Low Debt"
    },
    "industryBenchmark": {
      "name": "Industrial Flow & Cooling",
      "industryPe": 39.1,
      "industryGrowthCagr": "14–16%",
      "industryGrowthMid": 15,
      "note": "Industrial steel products (liquid cooling growing faster)"
    },
    "orderBook": {
      "hasOrderBook": false,
      "amountCr": null,
      "modelLabel": "3M rolling",
      "inflowNote": "Short-cycle skids & hoses"
    },
    "priceHistory1Y": {
      "roc12mPct": 189.54,
      "roc6mPct": 22.46,
      "dma50": 509.69,
      "dma200": 413.89,
      "points": [
        [
          "2025-12-08",
          168.75
        ],
        [
          "2025-12-22",
          197.28
        ],
        [
          "2026-01-06",
          196.11
        ],
        [
          "2026-01-21",
          161.81
        ],
        [
          "2026-02-05",
          187.98
        ],
        [
          "2026-02-19",
          228.36
        ],
        [
          "2026-03-06",
          220.24
        ],
        [
          "2026-03-20",
          233.75
        ],
        [
          "2026-04-09",
          274.46
        ],
        [
          "2026-04-24",
          277.87
        ],
        [
          "2026-05-11",
          398.6
        ],
        [
          "2026-05-25",
          414.35
        ],
        [
          "2026-06-09",
          425.7
        ],
        [
          "2026-06-24",
          479.65
        ],
        [
          "2026-07-09",
          405.25
        ],
        [
          "2026-07-23",
          420.1
        ],
        [
          "2026-08-06",
          438.5
        ],
        [
          "2026-08-21",
          503
        ],
        [
          "2026-09-04",
          537.45
        ],
        [
          "2026-09-21",
          515.5
        ],
        [
          "2026-10-06",
          560.75
        ],
        [
          "2026-10-21",
          488.95
        ],
        [
          "2026-11-05",
          540.3
        ],
        [
          "2026-11-20",
          473.05
        ],
        [
          "2026-12-07",
          488.6
        ]
      ],
      "dma50Series": [
        178.75,
        179.61,
        185.19,
        184.15,
        182.56,
        186.79,
        194.78,
        202.25,
        218.51,
        242.1,
        269.58,
        300.92,
        336.48,
        384.63,
        415.75,
        428.76,
        439.73,
        448.95,
        457.64,
        475.2,
        498.47,
        517.38,
        526.63,
        517.9,
        509.69
      ],
      "dma200Series": [
        180.5,
        180.01,
        181.6,
        181.86,
        181.96,
        183.28,
        186.28,
        189.74,
        194.21,
        198.74,
        205.65,
        214.34,
        225.83,
        242.04,
        255.72,
        267.07,
        280.31,
        295.83,
        313.06,
        330.61,
        348.32,
        365.4,
        382.65,
        398.8,
        413.89
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "Near debt-free + CFO",
          "detail": "D/E 0.05 · FY26 CFO jumped 2.4× to ₹66 Cr"
        },
        {
          "tag": "AI cooling ramp",
          "detail": "24% of H1 sales · ₹202 Cr capex adds ₹500+ Cr potential"
        }
      ],
      "red": [
        {
          "tag": "Accounting shift",
          "detail": "WDV → SLM depreciation change lifted Q2 PAT"
        },
        {
          "tag": "Promoter selling",
          "detail": "Promoter stake trimmed -1.5% YoY (67.0% → 65.5%)"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 80,
      "reliabilityLabel": "Good",
      "periods": [
        {
          "period": "FY24",
          "guided": "+18–20%",
          "actual": "+18.2%",
          "delta": "Met",
          "status": "met"
        },
        {
          "period": "FY25",
          "guided": "+15–20%",
          "actual": "+18.2%",
          "delta": "Beat +0.7%",
          "status": "beat"
        },
        {
          "period": "FY26",
          "guided": "+15–18%",
          "actual": "+17.5%",
          "delta": "Met",
          "status": "met"
        },
        {
          "period": "FY27E",
          "guided": "₹715–725 Cr",
          "actual": "₹352 Cr H1",
          "delta": "48.9% done",
          "status": "progress",
          "progressPct": 48.9
        }
      ]
    },
    "peHistory": {
      "spanLabel": "Since Sep 2023 listing (3.3 years)",
      "isFullFiveYear": false,
      "median": 52.8,
      "low": 35.5,
      "lowDate": "Mar 2024",
      "high": 120.9,
      "highDate": "Jun 2026",
      "sourceUrl": "https://www.screener.in/company/AEROFLEX/consolidated/#chart"
    },
    "guidance": {
      "status": "raised",
      "statusLabel": "Guidance raised",
      "revenueDisplay": "~60–63%",
      "revenueNote": "₹715–725 Cr FY27 · ₹1,500 Cr FY30 goal",
      "shortDetail": "60–63% · ₹715–725 Cr FY27",
      "detailLines": [
        "FY27: ₹715–725 Cr",
        "(60–63%) · FY30 ₹1.5k Cr"
      ],
      "lines": [
        {
          "label": "Range",
          "value": "60–63%"
        },
        {
          "label": "FY27 Guide",
          "value": "₹715–725 Cr"
        },
        {
          "label": "FY30 Goal",
          "value": "₹1,500 Cr"
        }
      ],
      "sortGrowthPct": 62.9,
      "callLabel": "Q2 FY27 call · 29 Oct 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c26bfa06-ac5f-4156-9e28-7c1839fbbf9f.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 62.9,
          "basis": "guided",
          "note": "Midpoint of raised ₹715–725 Cr FY27 revenue outlook"
        },
        {
          "year": "FY28E",
          "rate": 62.9,
          "basis": "carried",
          "note": "Carries forward FY27E guided growth rate"
        },
        {
          "year": "FY29E",
          "rate": 62.9,
          "basis": "carried",
          "note": "Carries forward FY28E growth rate"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 23.5,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "~23–24% EBITDA margin supported by liquid-cooling mix",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": "₹715–725 Cr",
          "detail": "Raised to ~63% YoY after first ₹200 Cr qtr"
        },
        {
          "label": "FY30 goal",
          "value": "₹1,500 Cr",
          "detail": "Backed by ₹202 Cr capex through Mar 2028"
        },
        {
          "label": "Liquid cooling",
          "value": "24% of H1",
          "detail": "12k skids active; scaling to 30k"
        }
      ]
    },
    "whatChanged": {
      "headline": "Crossed ₹200 Cr in a quarter for the first time and raised FY27 guidance to ₹715–725 Cr.",
      "summary": "AI liquid-cooling skids hit 24% of H1 revenue, driving +87% YoY Q2 sales and a ₹202 Cr expansion roadmap.",
      "catalysts": [
        "12,000 liquid-cooling skids achieved ahead of plan.",
        "₹202 Cr capex adds ₹500–550 Cr peak revenue capacity.",
        "H1 revenue ₹352 Cr (+81% YoY) tracks on schedule."
      ],
      "watchouts": [
        "WDV → SLM depreciation change flattered Q2 PAT.",
        "75.1× P/E vs 39.1× industry P/E.",
        "Promoter stake trimmed 1.52 pp YoY."
      ]
    },
    "trackRecord": {
      "fy26Projected": "Steady double-digit compounding",
      "fy26Delivered": "₹442 Cr (+17.5% YoY)",
      "fy26Verdict": "Met",
      "fy26Note": "Steady FY26 before liquid-cooling orders inflected in H1 FY27.",
      "fy27TargetMidCr": 720,
      "fy27TargetLabel": "₹715–725 Cr",
      "h1ActualCr": 352,
      "h1Note": "48.9% reached in H1; Q2 run-rate crossed ₹207 Cr/qtr."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 144
      },
      {
        "fy": "FY22",
        "sales": 241
      },
      {
        "fy": "FY23",
        "sales": 269
      },
      {
        "fy": "FY24",
        "sales": 318
      },
      {
        "fy": "FY25",
        "sales": 376
      },
      {
        "fy": "FY26",
        "sales": 442
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated (H1 FY27 D&A reflects WDV → SLM shift)",
      "fy26": {
        "revenue": 442,
        "opCosts": 342,
        "ebitda": 100,
        "da": 26,
        "ebit": 74,
        "finance": 2,
        "otherIncome": 2,
        "oneOffs": 0,
        "pbt": 74,
        "tax": 18,
        "netProfit": 56,
        "eps": 4.2
      },
      "h1fy26": {
        "revenue": 195,
        "opCosts": 154,
        "ebitda": 41,
        "da": 12,
        "ebit": 29,
        "finance": 0,
        "otherIncome": 1,
        "oneOffs": 0,
        "pbt": 30,
        "tax": 9,
        "netProfit": 21,
        "eps": 1.65
      },
      "h1fy27": {
        "revenue": 352,
        "opCosts": 269,
        "ebitda": 83,
        "da": 8,
        "ebit": 75,
        "finance": 1,
        "otherIncome": 2,
        "oneOffs": 0,
        "pbt": 76,
        "tax": 20,
        "netProfit": 56,
        "eps": 4.18
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c26bfa06-ac5f-4156-9e28-7c1839fbbf9f.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e1a520e0-0759-4e33-9459-54e5f41143d2.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/1284464/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/495241e9-b8bc-421c-a545-e105b1907145.pdf",
      "irUrl": "https://www.aeroflexindia.com/",
      "screenerUrl": "https://www.screener.in/company/AEROFLEX/consolidated/"
    },
    "concallIndex": {
      "congrats": 8,
      "count": 16,
      "tone": "Bullish",
      "takeaways": {
        "positive": [
          "Raised FY27 revenue guidance to ₹715–725 Cr (+60–63% YoY) as Q2 crossed ₹207 Cr (+87% YoY).",
          "AI data-center liquid-cooling skids reached 24% of H1 sales ahead of schedule."
        ],
        "negative": [
          "Depreciation method switch (WDV to SLM) flattered reported Q2 net profit."
        ],
        "neutral": [
          "Approved ₹202 Cr capex to scale cooling skids from 12,000 to 30,000 units."
        ]
      },
      "skepticism": {
        "score": 4,
        "level": "Low",
        "items": [
          {
            "topic": "Accounting",
            "pushback": "Did the WDV → SLM depreciation switch flatter Q2 PAT?",
            "defence": "Aligned depreciation policy to global asset lives.",
            "verdict": "Watch",
            "status": "watch"
          },
          {
            "topic": "Visibility",
            "pushback": "With only 3-month rolling orders, how durable is AI cooling?",
            "defence": "Scaling skids 12k → 30k on repeat hyperscaler demand.",
            "verdict": "Prove in H2",
            "status": "watch"
          }
        ]
      }
    },
    "compareWith": [
      "td-power-systems",
      "aditya-infotech"
    ]
  },
  {
    "slug": "aditya-infotech",
    "name": "Aditya Infotech (CP PLUS)",
    "ticker": "CPPLUS",
    "bseCode": "544466",
    "sector": "Video Security & Surveillance",
    "oneLiner": "Maker of CP PLUS, India's #1 CCTV & video surveillance brand (~42% share).",
    "themes": [
      "raised",
      "below-median"
    ],
    "featured": false,
    "price": 4194,
    "priceDate": "2026-12-07",
    "marketCapCr": 51450,
    "sharesCr": 12.27,
    "ownerShareRatio": 1,
    "fundamentals": {
      "rocePct": 28.6,
      "roePct": 25.4,
      "debtToEquity": 0.11,
      "high52W": 4620,
      "low52W": 1348,
      "promoterPct": 71.8,
      "promoter1YChange": -5.32,
      "pledgePct": 0,
      "fiiPct": 6.78,
      "diiPct": 16.12,
      "creditRating": "CRISIL A / CARE A"
    },
    "industryBenchmark": {
      "name": "Electronic Security & Surveillance",
      "industryPe": 70.3,
      "industryGrowthCagr": "22–26%",
      "industryGrowthMid": 24,
      "note": "STQC localization & Indian CCTV consolidation wave"
    },
    "orderBook": {
      "hasOrderBook": false,
      "amountCr": null,
      "modelLabel": "Channel / B2C",
      "inflowNote": "42% CCTV market share"
    },
    "priceHistory1Y": {
      "roc12mPct": 181.89,
      "roc6mPct": 23.43,
      "dma50": 4044.26,
      "dma200": 3132.58,
      "points": [
        [
          "2025-12-08",
          1499
        ],
        [
          "2025-12-22",
          1598.7
        ],
        [
          "2026-01-06",
          1418.5
        ],
        [
          "2026-01-21",
          1376.4
        ],
        [
          "2026-02-05",
          1476.3
        ],
        [
          "2026-02-19",
          1553.9
        ],
        [
          "2026-03-06",
          1670.4
        ],
        [
          "2026-03-20",
          1719.3
        ],
        [
          "2026-04-09",
          1903.8
        ],
        [
          "2026-04-24",
          2273.2
        ],
        [
          "2026-05-11",
          2517.7
        ],
        [
          "2026-05-25",
          2556.1
        ],
        [
          "2026-06-09",
          3482.2
        ],
        [
          "2026-06-24",
          3617.6
        ],
        [
          "2026-07-09",
          3644.2
        ],
        [
          "2026-07-23",
          3612.6
        ],
        [
          "2026-08-06",
          3656.2
        ],
        [
          "2026-08-21",
          3475.5
        ],
        [
          "2026-09-04",
          3704.6
        ],
        [
          "2026-09-21",
          3482.3
        ],
        [
          "2026-10-06",
          3976
        ],
        [
          "2026-10-21",
          3904.3
        ],
        [
          "2026-11-05",
          4170.5
        ],
        [
          "2026-11-20",
          4026.2
        ],
        [
          "2026-12-07",
          4225.6
        ]
      ],
      "dma50Series": [
        1460.38,
        1499.01,
        1518.95,
        1518.49,
        1477.6,
        1483.38,
        1498.1,
        1529.33,
        1617.15,
        1759.18,
        1929.62,
        2095.68,
        2405.11,
        2768.45,
        3047.2,
        3284.95,
        3485.03,
        3552.16,
        3572.8,
        3580.44,
        3621.77,
        3748.72,
        3831.45,
        3921.79,
        4044.26
      ],
      "dma200Series": [
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        null,
        1701.42,
        1824.98,
        1935.83,
        2047.79,
        2153.12,
        2273.02,
        2379.83,
        2480.13,
        2594.87,
        2724.25,
        2860.63,
        2995.15,
        3132.58
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "Debt cleared Oct '26",
          "detail": "₹1,500 Cr QIP cleared debt → >₹1,000 Cr net cash"
        },
        {
          "tag": "High ROCE & ROE",
          "detail": "28.6% ROCE & 25.4% ROE · 42% CCTV market share"
        }
      ],
      "red": [
        {
          "tag": "Weak FY26 cash flow",
          "detail": "CFO only ₹13 Cr vs ₹368 Cr PAT (working capital drain)"
        },
        {
          "tag": "Repeated fire losses",
          "detail": "₹34.4 Cr Q2 Kadapa fire charge (+ FY25 warehouse fire)"
        },
        {
          "tag": "QIP equity dilution",
          "detail": "Promoter stake diluted -5.3% YoY via ₹1,500 Cr QIP"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 86,
      "reliabilityLabel": "High",
      "periods": [
        {
          "period": "FY24",
          "guided": "Pre-IPO",
          "actual": "₹2,782 Cr (+22%)",
          "delta": "—",
          "status": "none"
        },
        {
          "period": "FY25",
          "guided": "Pre-IPO",
          "actual": "₹3,112 Cr (+12%)",
          "delta": "—",
          "status": "none"
        },
        {
          "period": "FY26",
          "guided": "₹3,900–4,100 Cr",
          "actual": "₹4,221 Cr (+36%)",
          "delta": "Beat +5.5%",
          "status": "beat"
        },
        {
          "period": "FY27E",
          "guided": "₹6,500–6,800 Cr",
          "actual": "₹3,148 Cr H1",
          "delta": "47.3% done",
          "status": "progress",
          "progressPct": 47.3
        }
      ]
    },
    "peHistory": {
      "spanLabel": "Since Aug 2025 IPO (1.3 years)",
      "isFullFiveYear": false,
      "median": 95.4,
      "low": 69.6,
      "lowDate": "Feb 2026",
      "high": 119.3,
      "highDate": "Aug 2026",
      "sourceUrl": "https://www.screener.in/company/CPPLUS/consolidated/#chart"
    },
    "guidance": {
      "status": "raised",
      "statusLabel": "Guidance raised",
      "revenueDisplay": "54–61%",
      "revenueNote": "₹6,500–6,800 Cr FY27 · 9–10% PAT margin",
      "shortDetail": "54–61% · ₹6.5–6.8k Cr FY27",
      "detailLines": [
        "FY27: ₹6.5–6.8k Cr",
        "(54–61%) · 9–10% PAT"
      ],
      "lines": [
        {
          "label": "Range",
          "value": "54–61%"
        },
        {
          "label": "FY27 Guide",
          "value": "₹6,500–6,800 Cr"
        },
        {
          "label": "PAT Margin",
          "value": "9–10%"
        }
      ],
      "sortGrowthPct": 57.5,
      "callLabel": "Q2 FY27 call · 6 Nov 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c1903e99-00a8-4d4d-8707-e38e4a52474a.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 57.5,
          "basis": "guided",
          "note": "Midpoint of raised ₹6,500–6,800 Cr FY27 guidance"
        },
        {
          "year": "FY28E",
          "rate": 57.5,
          "basis": "carried",
          "note": "Carries forward FY27E guided growth rate"
        },
        {
          "year": "FY29E",
          "rate": 57.5,
          "basis": "carried",
          "note": "Carries forward FY28E growth rate"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 14.5,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "14–15% FY27 EBITDA margin guidance (PAT margin 9–10%)",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": "₹6,500–6,800 Cr",
          "detail": "Raised to 54–61% YoY on STQC shift"
        },
        {
          "label": "FY27 EBITDA margin",
          "value": "14–15%",
          "detail": "Normalizing in H2 from Q2's 17.4%"
        },
        {
          "label": "FY27 PAT margin",
          "value": "9–10%",
          "detail": "Lifted after debt elimination"
        }
      ]
    },
    "whatChanged": {
      "headline": "Lifted FY27 revenue target to ₹6,500–6,800 Cr and turned net-cash after ₹1,500 Cr QIP.",
      "summary": "Q2 sales jumped 90% YoY to ₹1,746 Cr as STQC compliance boosted CP PLUS to ~42% share; QIP cleared all debt.",
      "catalysts": [
        "Debt fully repaid by Oct 2026 (>₹1,000 Cr net cash).",
        "₹650 Cr capex scaling Kadapa & Greater Noida plants.",
        "Adjusted Q2 PAT (ex-fire) surged 214% YoY to ₹220 Cr."
      ],
      "watchouts": [
        "₹34.4 Cr exceptional charge from Kadapa plant fire.",
        "H2 EBITDA margins guided down from Q2's 17.4%.",
        "Post-IPO P/E history only covers 1.3 years."
      ]
    },
    "trackRecord": {
      "fy26Projected": "~₹3,900–4,100 Cr post-IPO scale",
      "fy26Delivered": "₹4,221 Cr (+35.6% YoY)",
      "fy26Verdict": "Beat",
      "fy26Note": "Closed FY26 above ₹4,200 Cr with Q4 up 45.5% YoY.",
      "fy27TargetMidCr": 6650,
      "fy27TargetLabel": "₹6,500–6,800 Cr",
      "h1ActualCr": 3148,
      "h1Note": "47.3% reached in H1; Q2 alone hit ₹1,746 Cr."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 1149
      },
      {
        "fy": "FY22",
        "sales": 1646
      },
      {
        "fy": "FY23",
        "sales": 2285
      },
      {
        "fy": "FY24",
        "sales": 2782
      },
      {
        "fy": "FY25",
        "sales": 3112
      },
      {
        "fy": "FY26",
        "sales": 4221
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated (forecast EPS uses post-QIP 12.27 Cr shares)",
      "fy26": {
        "revenue": 4221,
        "opCosts": 3655,
        "ebitda": 566,
        "da": 56,
        "ebit": 510,
        "finance": 30,
        "otherIncome": 13,
        "oneOffs": 0,
        "pbt": 493,
        "tax": 125,
        "netProfit": 368,
        "eps": 31.24
      },
      "h1fy26": {
        "revenue": 1660,
        "opCosts": 1490,
        "ebitda": 170,
        "da": 21,
        "ebit": 149,
        "finance": 18,
        "otherIncome": 7,
        "oneOffs": 0,
        "pbt": 138,
        "tax": 35,
        "netProfit": 103,
        "eps": 8.96
      },
      "h1fy27": {
        "revenue": 3148,
        "opCosts": 2642,
        "ebitda": 507,
        "da": 28,
        "ebit": 479,
        "finance": 10,
        "otherIncome": 8,
        "oneOffs": -34,
        "pbt": 443,
        "tax": 115,
        "netProfit": 328,
        "eps": 27.2
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c1903e99-00a8-4d4d-8707-e38e4a52474a.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=46823a7d-6dc1-415f-8023-72ef1c3bf70b.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/1285570/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/145d752e-658e-4c6f-b8e5-b03fc587004a.pdf",
      "irUrl": "https://www.adityagroup.com/",
      "screenerUrl": "https://www.screener.in/company/CPPLUS/consolidated/"
    },
    "concallIndex": {
      "congrats": 4,
      "count": 6,
      "tone": "Bullish",
      "takeaways": {
        "positive": [
          "Lifted FY27 revenue guidance to ₹6,500–6,800 Cr (+54–61% YoY) with Q2 sales +90% YoY.",
          "Turned debt-free with >₹1,000 Cr net cash after ₹1,500 Cr QIP."
        ],
        "negative": [
          "Booked ₹34.4 Cr exceptional charge from Kadapa plant fire (second fire in 2 years).",
          "Guided H2 EBITDA margin to cool to 14–15% vs Q2's peak 17.4%."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 5,
        "level": "Moderate",
        "items": [
          {
            "topic": "Cash flow",
            "pushback": "FY26 CFO was only ₹13 Cr — when does cash conversion normalize?",
            "defence": "QIP cleared debt; working capital tightening now.",
            "verdict": "Prove in H2",
            "status": "watch"
          },
          {
            "topic": "Fire controls",
            "pushback": "Two fires in 2 years — are plant safety risks fixed?",
            "defence": "Insurance claim filed; upgraded Kadapa safety norms.",
            "verdict": "Unresolved",
            "status": "risk"
          }
        ]
      }
    },
    "compareWith": [
      "syrma-sgs",
      "polycab-india"
    ]
  },
  {
    "slug": "syrma-sgs",
    "name": "Syrma SGS Technology",
    "ticker": "SYRMA",
    "bseCode": "543573",
    "sector": "Electronics Manufacturing (EMS)",
    "oneLiner": "Contract-manufactures electronics & ODM assemblies across auto, industrial, and healthcare.",
    "themes": [
      "raised"
    ],
    "featured": false,
    "price": 1608.3,
    "priceDate": "2026-12-07",
    "marketCapCr": 31013,
    "sharesCr": 19.28,
    "ownerShareRatio": 0.935,
    "fundamentals": {
      "rocePct": 16.8,
      "roePct": 14,
      "debtToEquity": 0.27,
      "high52W": 1823,
      "low52W": 634,
      "promoterPct": 41.72,
      "promoter1YChange": -1.26,
      "pledgePct": 0,
      "fiiPct": 9.52,
      "diiPct": 14.47,
      "creditRating": "IND AA / Stable"
    },
    "industryBenchmark": {
      "name": "Indian EMS & Electronics",
      "industryPe": 71.4,
      "industryGrowthCagr": "28–32%",
      "industryGrowthMid": 30,
      "note": "PLI-backed domestic electronics manufacturing boom"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 7420,
      "asOf": "Sep 2026",
      "inflowNote": "Exports >₹1,700 Cr FY27"
    },
    "priceHistory1Y": {
      "roc12mPct": 127.74,
      "roc6mPct": 38.2,
      "dma50": 1586.6,
      "dma200": 1276.08,
      "points": [
        [
          "2025-12-08",
          728.9
        ],
        [
          "2025-12-22",
          725.8
        ],
        [
          "2026-01-06",
          750.6
        ],
        [
          "2026-01-21",
          640.15
        ],
        [
          "2026-02-05",
          860.6
        ],
        [
          "2026-02-19",
          841.15
        ],
        [
          "2026-03-06",
          761.55
        ],
        [
          "2026-03-20",
          783.9
        ],
        [
          "2026-04-09",
          847.4
        ],
        [
          "2026-04-24",
          969.6
        ],
        [
          "2026-05-11",
          1112.6
        ],
        [
          "2026-05-25",
          1057.25
        ],
        [
          "2026-06-09",
          1256.8
        ],
        [
          "2026-06-24",
          1424.7
        ],
        [
          "2026-07-09",
          1441
        ],
        [
          "2026-07-23",
          1380
        ],
        [
          "2026-08-06",
          1418
        ],
        [
          "2026-08-21",
          1439.3
        ],
        [
          "2026-09-04",
          1457.3
        ],
        [
          "2026-09-21",
          1713.3
        ],
        [
          "2026-10-06",
          1685.1
        ],
        [
          "2026-10-21",
          1473.1
        ],
        [
          "2026-11-05",
          1515
        ],
        [
          "2026-11-20",
          1515.6
        ],
        [
          "2026-12-07",
          1660
        ]
      ],
      "dma50Series": [
        816.61,
        799.15,
        786.55,
        764.29,
        740.46,
        755.33,
        770.62,
        774.42,
        799.03,
        834.49,
        867.97,
        913.88,
        994.21,
        1103.61,
        1191.06,
        1261.61,
        1329.99,
        1394.16,
        1417.52,
        1461.45,
        1530.05,
        1586.33,
        1598.5,
        1600.09,
        1586.6
      ],
      "dma200Series": [
        644.6,
        659.56,
        674.94,
        687.8,
        702,
        721.1,
        735.41,
        746.12,
        761.04,
        781.19,
        800.25,
        815.27,
        837.29,
        869.15,
        897.68,
        926.54,
        953.63,
        991.13,
        1022.63,
        1060.73,
        1108.69,
        1155.34,
        1199.37,
        1239.55,
        1276.08
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "IND AA / Net cash",
          "detail": "₹258 Cr net cash · Working capital cut to 63 days"
        },
        {
          "tag": "Strong cash flow",
          "detail": "FY26 CFO rose to ₹290 Cr (+65% YoY)"
        },
        {
          "tag": "₹7,420 Cr order book",
          "detail": "Exports outlook raised >₹1,700 Cr for FY27"
        }
      ],
      "red": [
        {
          "tag": "Borrowings doubled",
          "detail": "Gross debt rose ₹400→₹807 Cr for PCB expansion"
        },
        {
          "tag": "Past sales misses",
          "detail": "Missed FY25 (20% vs 35–40%) & FY26 (27% vs 30%) guides"
        },
        {
          "tag": "Promoter stake drift",
          "detail": "Promoter holding eased -1.3% YoY via ESOPs/trust"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 76,
      "reliabilityLabel": "Good",
      "periods": [
        {
          "period": "FY24",
          "guided": "+40–45%",
          "actual": "+54.0%",
          "delta": "Beat +11.5%",
          "status": "beat"
        },
        {
          "period": "FY25",
          "guided": "+35–40%",
          "actual": "+20.1%",
          "delta": "Missed -17.4%",
          "status": "miss"
        },
        {
          "period": "FY26",
          "guided": "+30%",
          "actual": "+27.2%",
          "delta": "Missed -2.8%",
          "status": "miss"
        },
        {
          "period": "FY27E",
          "guided": "+40–45% (₹6,867 Cr)",
          "actual": "₹3,579 Cr H1",
          "delta": "52.1% done",
          "status": "progress",
          "progressPct": 52.1
        }
      ]
    },
    "peHistory": {
      "spanLabel": "Since Aug 2022 listing (4.3 years)",
      "isFullFiveYear": false,
      "median": 71.2,
      "low": 48.7,
      "lowDate": "May 2023",
      "high": 105.5,
      "highDate": "Jan 2025",
      "sourceUrl": "https://www.screener.in/company/SYRMA/consolidated/#chart"
    },
    "guidance": {
      "status": "raised",
      "statusLabel": "Guidance raised",
      "revenueDisplay": "40–45%",
      "revenueNote": "Up from 35%+ · 30–35% 3–5Y CAGR",
      "shortDetail": "40–45% · 30–35% 3–5Y",
      "detailLines": [
        "FY27: ~₹6.9k Cr",
        "(40–45%) · 3–5Y 30–35%"
      ],
      "lines": [
        {
          "label": "FY27 Guide",
          "value": "40–45% (₹6,867 Cr)"
        },
        {
          "label": "3–5Y CAGR",
          "value": "30–35% ($1B FY28)"
        }
      ],
      "sortGrowthPct": 42.5,
      "callLabel": "Q2 FY27 call · Nov 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=57d2288c-61ce-4573-b2ea-d6140b9b2eac.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 42.5,
          "basis": "guided",
          "note": "Midpoint of raised 40–45% FY27 growth guidance"
        },
        {
          "year": "FY28E",
          "rate": 32.5,
          "basis": "guided",
          "note": "Midpoint of 30–35% 3–5Y CAGR & $1B FY28 goal"
        },
        {
          "year": "FY29E",
          "rate": 32.5,
          "basis": "guided",
          "note": "Within reiterated 30–35% 3–5Y CAGR guidance"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 10.25,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "10–10.5% FY27 operating EBITDA margin guidance",
      "targets": [
        {
          "label": "FY27 revenue growth",
          "value": "40–45%",
          "detail": "Upgraded from 35%+ after 71% H1 jump"
        },
        {
          "label": "3–5 year CAGR",
          "value": "30–35%",
          "detail": "Targeting US$1B by FY28"
        },
        {
          "label": "FY27 EBITDA margin",
          "value": "10–10.5%",
          "detail": "Exports raised >₹1,700 Cr"
        }
      ]
    },
    "whatChanged": {
      "headline": "Upgraded FY27 revenue growth to 40–45% as open order book hit ₹7,420 Cr.",
      "summary": "H1 sales jumped 71% YoY to ₹3,579 Cr with 63-day working capital; management raised FY27 guidance and kept 30–35% 3–5Y CAGR.",
      "catalysts": [
        "₹7,420 Cr diversified order book across Auto, Industrial & MedTech.",
        "Exports raised >₹1,700 Cr FY27; ODM >₹1,000 Cr.",
        "Net cash ₹258 Cr & IND AA credit profile."
      ],
      "watchouts": [
        "Q2 EBITDA margin dipped 0.3% to 9.7%.",
        "Missed exact 30% FY26 sales guide (27.2%) while beating EBITDA.",
        "Minority interest takes ~6.5% of consolidated PAT."
      ]
    },
    "trackRecord": {
      "fy26Projected": "~30% revenue & ~₹400 Cr EBITDA",
      "fy26Delivered": "₹4,819 Cr (+27.2%) & ₹546 Cr EBITDA",
      "fy26Verdict": "Mixed / Beat profit",
      "fy26Note": "Sales slightly shy due to pruning low-margin consumer; EBITDA beat by 36%.",
      "fy27TargetMidCr": 6867,
      "fy27TargetLabel": "40–45% (~₹6,867 Cr)",
      "h1ActualCr": 3579,
      "h1Note": "52.1% already delivered in H1 FY27."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 886
      },
      {
        "fy": "FY22",
        "sales": 1267
      },
      {
        "fy": "FY23",
        "sales": 2048
      },
      {
        "fy": "FY24",
        "sales": 3154
      },
      {
        "fy": "FY25",
        "sales": 3787
      },
      {
        "fy": "FY26",
        "sales": 4819
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated (EPS reflects ~93.5% owner share of PAT)",
      "fy26": {
        "revenue": 4819,
        "opCosts": 4273,
        "ebitda": 546,
        "da": 84,
        "ebit": 462,
        "finance": 48,
        "otherIncome": 31,
        "oneOffs": 0,
        "pbt": 445,
        "tax": 99,
        "netProfit": 346,
        "eps": 16.48
      },
      "h1fy26": {
        "revenue": 2090,
        "opCosts": 1888,
        "ebitda": 202,
        "da": 43,
        "ebit": 159,
        "finance": 28,
        "otherIncome": 25,
        "oneOffs": 0,
        "pbt": 157,
        "tax": 41,
        "netProfit": 116,
        "eps": 6.12
      },
      "h1fy27": {
        "revenue": 3579,
        "opCosts": 3224,
        "ebitda": 355,
        "da": 45,
        "ebit": 310,
        "finance": 28,
        "otherIncome": 25,
        "oneOffs": 0,
        "pbt": 306,
        "tax": 76,
        "netProfit": 230,
        "eps": 11.27
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=57d2288c-61ce-4573-b2ea-d6140b9b2eac.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c2f0bfeb-6675-4440-881b-4da2bc4d4f3c.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/1275268/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/6a57268a-76e7-4813-bfc8-86a0e2d02428.pdf",
      "irUrl": "https://www.syrmasgs.com/investor-relations",
      "screenerUrl": "https://www.screener.in/company/SYRMA/consolidated/"
    },
    "concallIndex": {
      "congrats": 5,
      "count": 20,
      "tone": "Optimistic",
      "takeaways": {
        "positive": [
          "Upgraded FY27 revenue growth guidance to 40–45% (from 35%+).",
          "Order book hit ₹7,420 Cr and FY27 export outlook raised above ₹1,700 Cr."
        ],
        "negative": [
          "Q2 EBITDA margin slipped to 9.7% on pass-through chip mix."
        ],
        "neutral": [
          "Maintained US$1B FY28 revenue target and 10–10.5% FY27 EBITDA margin."
        ]
      },
      "skepticism": {
        "score": 4,
        "level": "Low",
        "items": [
          {
            "topic": "Margins",
            "pushback": "Q2 EBITDA dipped to 9.7% — can you hold 10–10.5%?",
            "defence": "Chip pass-through hit Q2; ODM & exports lift H2 mix.",
            "verdict": "Prove in H2",
            "status": "watch"
          }
        ]
      }
    },
    "compareWith": [
      "avalon-technologies",
      "aditya-infotech"
    ]
  },
  {
    "slug": "avalon-technologies",
    "name": "Avalon Technologies",
    "ticker": "AVALON",
    "bseCode": "543896",
    "sector": "High-Mix EMS & Semi Equipment",
    "oneLiner": "Box-build electronics for clean energy, industrial automation, rail, aerospace & semi-equip.",
    "themes": [
      "raised"
    ],
    "featured": false,
    "price": 1974.8,
    "priceDate": "2026-12-07",
    "marketCapCr": 13211,
    "sharesCr": 6.69,
    "ownerShareRatio": 1,
    "fundamentals": {
      "rocePct": 19.3,
      "roePct": 16.7,
      "debtToEquity": 0.43,
      "high52W": 2620,
      "low52W": 777,
      "promoterPct": 40.35,
      "promoter1YChange": -4.11,
      "pledgePct": 0,
      "fiiPct": 11.13,
      "diiPct": 21.82,
      "creditRating": "CRISIL A / ICRA A-"
    },
    "industryBenchmark": {
      "name": "High-Mix EMS & Electricals",
      "industryPe": 71.4,
      "industryGrowthCagr": "25–30%",
      "industryGrowthMid": 27.5,
      "note": "High-complexity industrial & semiconductor EMS"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 2367,
      "asOf": "Sep 2026",
      "inflowNote": "~14M visibility + Semi"
    },
    "priceHistory1Y": {
      "roc12mPct": 137.11,
      "roc6mPct": 27.47,
      "dma50": 2064,
      "dma200": 1661.13,
      "points": [
        [
          "2025-12-08",
          862.95
        ],
        [
          "2025-12-22",
          889.5
        ],
        [
          "2026-01-06",
          924.6
        ],
        [
          "2026-01-21",
          846.4
        ],
        [
          "2026-02-05",
          1020.5
        ],
        [
          "2026-02-19",
          1027.3
        ],
        [
          "2026-03-06",
          930.3
        ],
        [
          "2026-03-20",
          951.9
        ],
        [
          "2026-04-09",
          1046.55
        ],
        [
          "2026-04-24",
          1040.65
        ],
        [
          "2026-05-11",
          1340
        ],
        [
          "2026-05-25",
          1511.2
        ],
        [
          "2026-06-09",
          1639.5
        ],
        [
          "2026-06-24",
          1748.3
        ],
        [
          "2026-07-09",
          1728.6
        ],
        [
          "2026-07-23",
          1740.8
        ],
        [
          "2026-08-06",
          1774.5
        ],
        [
          "2026-08-21",
          2183.8
        ],
        [
          "2026-09-04",
          2196.6
        ],
        [
          "2026-09-21",
          2485.9
        ],
        [
          "2026-10-06",
          2400.4
        ],
        [
          "2026-10-21",
          1997
        ],
        [
          "2026-11-05",
          2100
        ],
        [
          "2026-11-20",
          1728.3
        ],
        [
          "2026-12-07",
          2046.1
        ]
      ],
      "dma50Series": [
        1070.88,
        1026.35,
        968.21,
        917.79,
        892.96,
        917.37,
        940.64,
        946.85,
        961.6,
        996.63,
        1019.74,
        1100.76,
        1226.12,
        1386.85,
        1520.27,
        1629.59,
        1701.17,
        1811.29,
        1908.69,
        2020.37,
        2141.94,
        2227.78,
        2219.93,
        2148.6,
        2064
      ],
      "dma200Series": [
        890.55,
        900.9,
        910.59,
        918.27,
        922.4,
        931.65,
        938.06,
        941.03,
        947.26,
        959.58,
        975.09,
        1001.64,
        1034.82,
        1081.84,
        1123.12,
        1160.49,
        1190.43,
        1239.13,
        1296.31,
        1362.21,
        1434.43,
        1501.12,
        1563.33,
        1615.28,
        1661.13
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "9 straight QoQ rises",
          "detail": "Q2 EBITDA +71% YoY · FY26 CFO doubled to ₹57 Cr"
        },
        {
          "tag": "Zollner JV + Semi",
          "detail": "51:49 German JV & semi-equip revenue live"
        }
      ],
      "red": [
        {
          "tag": "Promoter selling",
          "detail": "Promoter stake dropped -4.1% YoY (44.5% → 40.4%)"
        },
        {
          "tag": "₹425 Cr warrants",
          "detail": "Preferential warrant issue brings equity dilution"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 78,
      "reliabilityLabel": "Good",
      "periods": [
        {
          "period": "FY24",
          "guided": "+10–15%",
          "actual": "-8.3%",
          "delta": "Missed -20.8%",
          "status": "miss"
        },
        {
          "period": "FY25",
          "guided": "+18–22%",
          "actual": "+26.6%",
          "delta": "Beat +6.6%",
          "status": "beat"
        },
        {
          "period": "FY26",
          "guided": "+40%",
          "actual": "+46.0%",
          "delta": "Beat +6.0%",
          "status": "beat"
        },
        {
          "period": "FY27E",
          "guided": "₹2,084 Cr (+30%)",
          "actual": "₹1,009 Cr H1",
          "delta": "48.4% done",
          "status": "progress",
          "progressPct": 48.4
        }
      ]
    },
    "peHistory": {
      "spanLabel": "Since Apr 2023 listing (3.6 years)",
      "isFullFiveYear": false,
      "median": 86.4,
      "low": 47.8,
      "lowDate": "May 2023",
      "high": 232.5,
      "highDate": "Dec 2024",
      "sourceUrl": "https://www.screener.in/company/AVALON/consolidated/#chart"
    },
    "guidance": {
      "status": "raised",
      "statusLabel": "Guidance: upper end",
      "revenueDisplay": "~30%",
      "revenueNote": "Top of 26–30% · Double FY26–FY29",
      "shortDetail": "Top of 26–30% · 2× by FY29",
      "detailLines": [
        "FY27: ~₹2.1k Cr",
        "(26–30%) · 2× by FY29"
      ],
      "lines": [
        {
          "label": "FY27 Guide",
          "value": "26–30% (₹2,084 Cr)"
        },
        {
          "label": "FY29 Goal",
          "value": "2× FY26 revenue"
        }
      ],
      "sortGrowthPct": 30,
      "callLabel": "Q2 FY27 call · 13 Nov 2026",
      "callUrl": "https://www.avalontec.com/investor/weblink/Avalon-Technologies-Earning-call-Transcript-Q2-FY27.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 30,
          "basis": "guided",
          "note": "Tightened to top end (~30%) of FY27 band"
        },
        {
          "year": "FY28E",
          "rate": 24,
          "basis": "guided",
          "note": "Path toward doubling FY26 revenue by FY29"
        },
        {
          "year": "FY29E",
          "rate": 24,
          "basis": "carried",
          "note": "Reaches ~2.0× FY26 revenue by FY29"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": null,
      "guidedEbitdaYears": [],
      "guidedMarginNote": "No formal EBITDA margin target (gross margin 33–35%); starts at FY26 10.79%",
      "targets": [
        {
          "label": "FY27 revenue growth",
          "value": "~30%",
          "detail": "Moved to top end of 26–30%"
        },
        {
          "label": "FY26–FY29 target",
          "value": "2× revenue",
          "detail": "~26% implied 3Y CAGR"
        },
        {
          "label": "Gross margin",
          "value": "33–35%",
          "detail": "Q2 at 34.1% gross · 12.6% EBITDA"
        }
      ]
    },
    "whatChanged": {
      "headline": "Posted 9th straight sequential revenue rise, moved to top of FY27 range, and signed Zollner JV.",
      "summary": "Q2 revenue +37.4% YoY and EBITDA +71% YoY (12.6% margin) as semiconductor-equipment revenue went live.",
      "catalysts": [
        "Beat FY26 guidance (+46% vs 40%) and +43% YoY in H1 FY27.",
        "Semiconductor equipment scaling toward ~10% of sales.",
        "51:49 JV with Germany's Zollner Elektronik."
      ],
      "watchouts": [
        "₹425 Cr warrants will dilute share count.",
        "88.9× P/E (~3.4× PEG) leaves little valuation margin.",
        "Promoter stake down 4.11 pp YoY."
      ]
    },
    "trackRecord": {
      "fy26Projected": "~40% FY26 revenue growth",
      "fy26Delivered": "₹1,603 Cr (+46.0% YoY)",
      "fy26Verdict": "Beat",
      "fy26Note": "Exceeded FY26 top-line guidance by 6%.",
      "fy27TargetMidCr": 2084,
      "fy27TargetLabel": "~₹2,084 Cr (+30%)",
      "h1ActualCr": 1009,
      "h1Note": "48.4% delivered in H1; ₹2,367 Cr order book."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 690
      },
      {
        "fy": "FY22",
        "sales": 841
      },
      {
        "fy": "FY23",
        "sales": 945
      },
      {
        "fy": "FY24",
        "sales": 867
      },
      {
        "fy": "FY25",
        "sales": 1098
      },
      {
        "fy": "FY26",
        "sales": 1603
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 1603,
        "opCosts": 1430,
        "ebitda": 173,
        "da": 34,
        "ebit": 139,
        "finance": 15,
        "otherIncome": 30,
        "oneOffs": 0,
        "pbt": 154,
        "tax": 41,
        "netProfit": 113,
        "eps": 16.92
      },
      "h1fy26": {
        "revenue": 705,
        "opCosts": 637,
        "ebitda": 69,
        "da": 17,
        "ebit": 52,
        "finance": 8,
        "otherIncome": 10,
        "oneOffs": 0,
        "pbt": 53,
        "tax": 14,
        "netProfit": 39,
        "eps": 5.88
      },
      "h1fy27": {
        "revenue": 1009,
        "opCosts": 885,
        "ebitda": 124,
        "da": 19,
        "ebit": 105,
        "finance": 7,
        "otherIncome": 6,
        "oneOffs": 0,
        "pbt": 104,
        "tax": 29,
        "netProfit": 75,
        "eps": 11.18
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (IR)",
      "transcriptUrl": "https://www.avalontec.com/investor/weblink/Avalon-Technologies-Earning-call-Transcript-Q2-FY27.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=6fc5ecd3-bb73-462c-b61f-808012a4ba29.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/1284340/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/5160b48d-ad13-43a7-b16c-25336cb4d23c.pdf",
      "irUrl": "https://www.avalontec.com/",
      "screenerUrl": "https://www.screener.in/company/AVALON/consolidated/"
    },
    "concallIndex": {
      "congrats": 4,
      "count": 17,
      "tone": "Optimistic",
      "takeaways": {
        "positive": [
          "Moved FY27 revenue guidance to top end (~30%) with Q2 EBITDA jumping +71% YoY to 12.6% margin.",
          "Semiconductor-equipment revenue went live; signed 51:49 JV with Germany's Zollner Elektronik."
        ],
        "negative": [
          "₹425 Cr preferential warrant issue will dilute equity after promoter stake fell 4.1% YoY."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 5,
        "level": "Moderate",
        "items": [
          {
            "topic": "Dilution",
            "pushback": "Why issue ₹425 Cr warrants after promoter stake fell 4.1%?",
            "defence": "Growth capital for Zollner JV & semi-equip expansion.",
            "verdict": "Watch",
            "status": "watch"
          }
        ]
      }
    },
    "compareWith": [
      "syrma-sgs",
      "mtar-technologies"
    ]
  },
  {
    "slug": "kaynes-technology",
    "name": "Kaynes Technology",
    "ticker": "KAYNES",
    "bseCode": "543664",
    "sector": "EMS, OSAT & Advanced PCB",
    "oneLiner": "Integrated electronics manufacturer scaling industrial/auto EMS alongside OSAT & PCB facilities.",
    "themes": [
      "order-giants",
      "below-median"
    ],
    "featured": false,
    "price": 2730.5,
    "priceDate": "2026-12-07",
    "marketCapCr": 18373,
    "sharesCr": 6.73,
    "ownerShareRatio": 1,
    "fundamentals": {
      "rocePct": 12.7,
      "roePct": 9.1,
      "debtToEquity": 0.4,
      "high52W": 4539,
      "low52W": 2672,
      "promoterPct": 53.31,
      "promoter1YChange": -0.15,
      "pledgePct": 0,
      "fiiPct": 6.08,
      "diiPct": 12.47,
      "creditRating": "CRISIL A / Stable"
    },
    "industryBenchmark": {
      "name": "Indian EMS & OSAT",
      "industryPe": 71.4,
      "industryGrowthCagr": "28–32%",
      "industryGrowthMid": 30,
      "note": "Domestic electronics, OSAT & HDI PCB capex cycle"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 10625,
      "asOf": "Sep 2026",
      "inflowNote": "+31% YoY backlog"
    },
    "priceHistory1Y": {
      "roc12mPct": -28.47,
      "roc6mPct": -10.06,
      "dma50": 3172.38,
      "dma200": 3507.05,
      "points": [
        [
          "2025-12-08",
          3807
        ],
        [
          "2025-12-22",
          4194
        ],
        [
          "2026-01-06",
          3791.4
        ],
        [
          "2026-01-21",
          3490.8
        ],
        [
          "2026-02-05",
          3616.1
        ],
        [
          "2026-02-19",
          3878.4
        ],
        [
          "2026-03-06",
          3746.8
        ],
        [
          "2026-03-20",
          3620.6
        ],
        [
          "2026-04-09",
          3851.5
        ],
        [
          "2026-04-24",
          4266.8
        ],
        [
          "2026-05-11",
          4364.3
        ],
        [
          "2026-05-25",
          3400.4
        ],
        [
          "2026-06-09",
          3072.8
        ],
        [
          "2026-06-24",
          3203.1
        ],
        [
          "2026-07-09",
          3429.1
        ],
        [
          "2026-07-23",
          3240.3
        ],
        [
          "2026-08-06",
          3830
        ],
        [
          "2026-08-21",
          3890
        ],
        [
          "2026-09-04",
          3598
        ],
        [
          "2026-09-21",
          3650
        ],
        [
          "2026-10-06",
          3405
        ],
        [
          "2026-10-21",
          3165.1
        ],
        [
          "2026-11-05",
          3292.5
        ],
        [
          "2026-11-20",
          2910
        ],
        [
          "2026-12-07",
          2723
        ]
      ],
      "dma50Series": [
        6425.48,
        5799.56,
        5219.96,
        4566.25,
        4052.81,
        3837.51,
        3776.46,
        3714.16,
        3716.91,
        3848.79,
        3898.1,
        3816.58,
        3722.82,
        3613.97,
        3422.05,
        3243.45,
        3300.74,
        3441.17,
        3551.77,
        3606.38,
        3644.43,
        3561.77,
        3447.85,
        3325.12,
        3172.38
      ],
      "dma200Series": [
        5880.18,
        5879.33,
        5866.32,
        5804.11,
        5721.63,
        5629.67,
        5518.48,
        5403.83,
        5294.47,
        5208.1,
        5115.6,
        4998.89,
        4852.58,
        4684.86,
        4499.39,
        4302.92,
        4124.78,
        3954.74,
        3819.96,
        3704.36,
        3650.37,
        3607.34,
        3574.4,
        3554.76,
        3507.05
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "₹10,625 Cr order book",
          "detail": "2.7× TTM sales (+31% YoY)"
        }
      ],
      "red": [
        {
          "tag": "Negative CFO (2 yrs)",
          "detail": "Operating cash flow -₹82 Cr (FY25) & -₹600 Cr (FY26)"
        },
        {
          "tag": "Borrowings doubled",
          "detail": "Debt surged ₹913→₹1,986 Cr for OSAT/PCB capex"
        },
        {
          "tag": "Past guidance misses",
          "detail": "Missed FY25 (51% vs 60%) & FY26 (₹3.6k vs ₹4.5k Cr)"
        },
        {
          "tag": "Q2 PAT fell -66%",
          "detail": "EBITDA margin compressed to 13.2% vs 15.9% FY26"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 68,
      "reliabilityLabel": "Moderate",
      "periods": [
        {
          "period": "FY24",
          "guided": "+50–55%",
          "actual": "+60.3%",
          "delta": "Beat +7.8%",
          "status": "beat"
        },
        {
          "period": "FY25",
          "guided": "+60%",
          "actual": "+50.8%",
          "delta": "Missed -9.2%",
          "status": "miss"
        },
        {
          "period": "FY26",
          "guided": "₹4,500 Cr",
          "actual": "₹3,626 Cr (+33%)",
          "delta": "Missed -19.4%",
          "status": "miss"
        },
        {
          "period": "FY27E",
          "guided": "30%+ (₹4,714 Cr)",
          "actual": "₹1,899 Cr H1",
          "delta": "40.3% done",
          "status": "progress",
          "progressPct": 40.3
        }
      ]
    },
    "peHistory": {
      "spanLabel": "Since Nov 2022 listing (4.0 years)",
      "isFullFiveYear": false,
      "median": 117.5,
      "low": 50.6,
      "lowDate": "Jun 2026",
      "high": 203.4,
      "highDate": "Jan 2025",
      "sourceUrl": "https://www.screener.in/company/KAYNES/consolidated/#chart"
    },
    "guidance": {
      "status": "maintained",
      "statusLabel": "Guidance maintained",
      "revenueDisplay": "30%+",
      "revenueNote": "Core EMS 30%+ · Smart meters moderated",
      "shortDetail": "Core EMS 30%+ · Meters paused",
      "detailLines": [
        "FY27: ~₹4.7k Cr (30%+)",
        "Smart meters paused"
      ],
      "lines": [
        {
          "label": "FY27 Guide",
          "value": "30%+ core EMS"
        },
        {
          "label": "Est. Sales",
          "value": "₹4,714 Cr"
        }
      ],
      "sortGrowthPct": 30,
      "callLabel": "Q2 FY27 call · Nov 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4ae9981d-2a6b-4fe2-a66c-a098af4d27e4.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 30,
          "basis": "guided",
          "note": "Reiterated 30%+ core EMS FY27 revenue growth guidance"
        },
        {
          "year": "FY28E",
          "rate": 30,
          "basis": "guided",
          "note": "2× industry EMS compounding + OSAT/PCB scale-up"
        },
        {
          "year": "FY29E",
          "rate": 30,
          "basis": "carried",
          "note": "Carries forward 30% medium-term growth pace"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 15.5,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "H2 margin recovery expected after Q2's 13.2% trough (FY26 was 15.9%)",
      "targets": [
        {
          "label": "Core EMS FY27",
          "value": "30%+",
          "detail": "Reiterated while pruning slow smart-meter billing"
        },
        {
          "label": "Order book",
          "value": "₹10,625 Cr",
          "detail": "+31% YoY across auto, aero & industrial"
        },
        {
          "label": "H1 EBITDA margin",
          "value": "14.1%",
          "detail": "Mix improvement guided in H2 FY27"
        }
      ]
    },
    "whatChanged": {
      "headline": "Kept 30%+ core EMS growth target on ₹10,625 Cr backlog, while deliberate smart-meter pause slowed Q2.",
      "summary": "Q2 sales grew just 4.4% YoY (13.2% EBITDA) as management curbed smart meters to lower receivables; borrowings rose for OSAT/PCB.",
      "catalysts": [
        "Order book expanded +31% YoY to ₹10,625 Cr (2.7× TTM sales).",
        "Trades ~42% below post-IPO median P/E (68.5× vs 117.5×).",
        "H2 margin uplift guided as high-mix industrial/aero ramps."
      ],
      "watchouts": [
        "Past FY25/FY26 top-line misses make H2 execution critical.",
        "Higher D&A and finance costs pressured Q2 PAT (-66% YoY).",
        "Heavy capex pushed Sep 2026 borrowings to ₹1,986 Cr."
      ]
    },
    "trackRecord": {
      "fy26Projected": "~₹4,500 Cr initial street/call outlook",
      "fy26Delivered": "₹3,626 Cr (+33.2% YoY)",
      "fy26Verdict": "Missed",
      "fy26Note": "Execution & smart-meter recalibration trimmed FY26 delivery.",
      "fy27TargetMidCr": 4714,
      "fy27TargetLabel": "~₹4,714 Cr (+30%)",
      "h1ActualCr": 1899,
      "h1Note": "40.3% delivered in H1; heavier H2 dispatch schedule."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 420
      },
      {
        "fy": "FY22",
        "sales": 706
      },
      {
        "fy": "FY23",
        "sales": 1126
      },
      {
        "fy": "FY24",
        "sales": 1805
      },
      {
        "fy": "FY25",
        "sales": 2722
      },
      {
        "fy": "FY26",
        "sales": 3626
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 3626,
        "opCosts": 3048,
        "ebitda": 578,
        "da": 107,
        "ebit": 471,
        "finance": 121,
        "otherIncome": 154,
        "oneOffs": 0,
        "pbt": 504,
        "tax": 140,
        "netProfit": 364,
        "eps": 54.28
      },
      "h1fy26": {
        "revenue": 1585,
        "opCosts": 1325,
        "ebitda": 260,
        "da": 36,
        "ebit": 224,
        "finance": 41,
        "otherIncome": 61,
        "oneOffs": 0,
        "pbt": 244,
        "tax": 53,
        "netProfit": 191,
        "eps": 28.78
      },
      "h1fy27": {
        "revenue": 1899,
        "opCosts": 1641,
        "ebitda": 258,
        "da": 75,
        "ebit": 183,
        "finance": 76,
        "otherIncome": 36,
        "oneOffs": 0,
        "pbt": 142,
        "tax": 57,
        "netProfit": 85,
        "eps": 14.38
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4ae9981d-2a6b-4fe2-a66c-a098af4d27e4.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=32e938f1-a9e8-4747-b689-93dbd2177efb.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/1275358/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/7b3ec474-8dc9-46bc-bf3b-64d55d3b6c30.pdf",
      "irUrl": "https://www.kaynestechnology.co.in/",
      "screenerUrl": "https://www.screener.in/company/KAYNES/consolidated/"
    },
    "concallIndex": {
      "congrats": 0,
      "count": 22,
      "tone": "Cautious",
      "takeaways": {
        "positive": [
          "Order book expanded +31% YoY to ₹10,625 Cr (2.7× TTM sales); slowed low-cash smart-meter dispatches."
        ],
        "negative": [
          "Q2 revenue slowed to +4.4% YoY while PAT crashed -66% YoY on higher depreciation & interest.",
          "Q2 EBITDA margin compressed to 13.2% (vs 15.9% FY26).",
          "Heavy OSAT/PCB capex doubled borrowings to ₹1,986 Cr alongside negative FY26 CFO (-₹600 Cr)."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 9,
        "level": "High",
        "items": [
          {
            "topic": "Cash flow",
            "pushback": "Two years of negative CFO (-₹600 Cr FY26) — where is cash?",
            "defence": "Paused slow smart-meter billing to clean up receivables.",
            "verdict": "Unresolved",
            "status": "risk"
          },
          {
            "topic": "Debt & PAT",
            "pushback": "Q2 PAT crashed -66% while debt doubled to ₹1,986 Cr.",
            "defence": "OSAT/PCB depreciation & finance costs peak ahead of ramp.",
            "verdict": "Prove in H2",
            "status": "risk"
          }
        ]
      }
    },
    "compareWith": [
      "syrma-sgs",
      "avalon-technologies"
    ]
  },
  {
    "slug": "zen-technologies",
    "name": "Zen Technologies",
    "ticker": "ZENTEC",
    "bseCode": "533339",
    "sector": "Defence Simulators & Anti-Drone",
    "oneLiner": "Combat training simulators and counter-drone systems for Indian & export armed forces.",
    "themes": [
      "order-giants",
      "ai-power"
    ],
    "featured": false,
    "price": 1928.9,
    "priceDate": "2026-12-07",
    "marketCapCr": 17444,
    "sharesCr": 9.04,
    "ownerShareRatio": 0.9,
    "fundamentals": {
      "rocePct": 16.2,
      "roePct": 10.7,
      "debtToEquity": 0.01,
      "high52W": 2044,
      "low52W": 1223,
      "promoterPct": 48.51,
      "promoter1YChange": 0,
      "pledgePct": 0,
      "fiiPct": 6.6,
      "diiPct": 10.76,
      "creditRating": "CRISIL A / Positive"
    },
    "industryBenchmark": {
      "name": "Aerospace & Defence Tech",
      "industryPe": 64.2,
      "industryGrowthCagr": "22–26%",
      "industryGrowthMid": 24,
      "note": "Indigenous defence capex, simulators & counter-UAS"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 1376,
      "asOf": "Sep 2026",
      "inflowNote": "+₹482 Cr Q2 wins"
    },
    "priceHistory1Y": {
      "roc12mPct": 41.62,
      "roc6mPct": 10.04,
      "dma50": 1686.61,
      "dma200": 1658.04,
      "points": [
        [
          "2025-12-08",
          1362.2
        ],
        [
          "2025-12-22",
          1394.6
        ],
        [
          "2026-01-06",
          1350.2
        ],
        [
          "2026-01-21",
          1311
        ],
        [
          "2026-02-05",
          1332.2
        ],
        [
          "2026-02-19",
          1327.1
        ],
        [
          "2026-03-06",
          1426.8
        ],
        [
          "2026-03-20",
          1413.9
        ],
        [
          "2026-04-09",
          1533.2
        ],
        [
          "2026-04-24",
          1674.4
        ],
        [
          "2026-05-11",
          1636.8
        ],
        [
          "2026-05-25",
          1608
        ],
        [
          "2026-06-09",
          1782.5
        ],
        [
          "2026-06-24",
          1842.8
        ],
        [
          "2026-07-09",
          1813
        ],
        [
          "2026-07-23",
          1800.7
        ],
        [
          "2026-08-06",
          1734.6
        ],
        [
          "2026-08-21",
          1926.3
        ],
        [
          "2026-09-04",
          1801.4
        ],
        [
          "2026-09-21",
          1687.2
        ],
        [
          "2026-10-06",
          1614.3
        ],
        [
          "2026-10-21",
          1613.5
        ],
        [
          "2026-11-05",
          1724.5
        ],
        [
          "2026-11-20",
          1680.9
        ],
        [
          "2026-12-07",
          1929.1
        ]
      ],
      "dma50Series": [
        1401.3,
        1383.55,
        1381.26,
        1363.22,
        1349.66,
        1339.02,
        1336.73,
        1347.79,
        1369.66,
        1426.48,
        1485.33,
        1527.02,
        1586.96,
        1687.37,
        1716.78,
        1756.12,
        1774.14,
        1802.38,
        1793.39,
        1777.09,
        1743.95,
        1732.79,
        1677.9,
        1659.18,
        1686.61
      ],
      "dma200Series": [
        1539.61,
        1552.89,
        1562.8,
        1556.36,
        1550.36,
        1546.02,
        1533.7,
        1504.69,
        1469.73,
        1454.31,
        1440.87,
        1430.38,
        1443.44,
        1465.42,
        1481.12,
        1494.48,
        1506.67,
        1533.27,
        1555.52,
        1571.03,
        1583.84,
        1595.71,
        1611.82,
        1633.28,
        1658.04
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "Near debt-free",
          "detail": "D/E 0.01 · CRISIL A / Positive credit rating"
        },
        {
          "tag": "Strong cash flow",
          "detail": "FY26 CFO ₹245 Cr (>100% of net profit)"
        },
        {
          "tag": "38.2% Q2 EBITDA",
          "detail": "Record ₹345 Cr Q2 + ₹482 Cr fresh order wins"
        }
      ],
      "red": [
        {
          "tag": "FY26 revenue drop",
          "detail": "FY26 sales fell -29% YoY on defence tender delays"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 66,
      "reliabilityLabel": "Moderate",
      "periods": [
        {
          "period": "FY24",
          "guided": "₹400 Cr",
          "actual": "₹440 Cr (+101%)",
          "delta": "Beat +10.0%",
          "status": "beat"
        },
        {
          "period": "FY25",
          "guided": "₹900 Cr",
          "actual": "₹974 Cr (+121%)",
          "delta": "Beat +8.2%",
          "status": "beat"
        },
        {
          "period": "FY26",
          "guided": "No guide",
          "actual": "₹688 Cr (-29%)",
          "delta": "—",
          "status": "none"
        },
        {
          "period": "FY27E",
          "guided": "₹1,200–1,300 Cr",
          "actual": "₹487 Cr H1",
          "delta": "39.0% done",
          "status": "progress",
          "progressPct": 39
        }
      ]
    },
    "peHistory": {
      "spanLabel": "Since Aug 2022 listing (4.3 years)",
      "isFullFiveYear": false,
      "median": 74.1,
      "low": 41.5,
      "lowDate": "Jan 2026",
      "high": 159.6,
      "highDate": "Sep 2022",
      "sourceUrl": "https://www.screener.in/company/ZENTEC/consolidated/#chart"
    },
    "guidance": {
      "status": "maintained",
      "statusLabel": "Guidance maintained",
      "revenueDisplay": "74–89%",
      "revenueNote": "₹1,200–1,300 Cr FY27 · ~35% EBITDA",
      "shortDetail": "74–89% · ₹1.2–1.3k Cr FY27",
      "detailLines": [
        "FY27: ₹1.2–1.3k Cr",
        "(74–89%) · ~35% EB"
      ],
      "lines": [
        {
          "label": "Range",
          "value": "74–89%"
        },
        {
          "label": "FY27 Guide",
          "value": "₹1,200–1,300 Cr"
        },
        {
          "label": "EBITDA Guide",
          "value": "Mid-30s%"
        }
      ],
      "sortGrowthPct": 81.7,
      "callLabel": "Q2 FY27 call · Nov 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=50a5ff5f-7ac9-48a2-9089-50264dd507a7.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 81.7,
          "basis": "guided",
          "note": "Midpoint of ₹1,200–1,300 Cr FY27 revenue guidance"
        },
        {
          "year": "FY28E",
          "rate": 35,
          "basis": "guided",
          "note": "Multi-year defence & counter-drone ramp toward FY28/29 scale"
        },
        {
          "year": "FY29E",
          "rate": 35,
          "basis": "carried",
          "note": "Carries forward FY28E compounding pace"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 35,
      "guidedEbitdaYears": [
        "FY27E",
        "FY28E"
      ],
      "guidedMarginNote": "Mid-30s% operational EBITDA margin reaffirmed on Q2 FY27 call",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": "₹1,200–1,300 Cr",
          "detail": "Reaffirmed after +99% YoY Q2 jump"
        },
        {
          "label": "Operational EBITDA",
          "value": "~35%",
          "detail": "H1 already 35.1% (Q2 hit 38.2%)"
        },
        {
          "label": "AMC recurring pool",
          "value": "₹381 Cr",
          "detail": "28% of ₹1,376 Cr order book"
        }
      ]
    },
    "whatChanged": {
      "headline": "Rebounded +99% YoY to record ₹345 Cr quarter and reaffirmed ₹1,200–1,300 Cr FY27 target.",
      "summary": "Q2 operational EBITDA margin jumped to 38.2% alongside ₹482 Cr fresh wins; 61% of full-year sales target sits in H2.",
      "catalysts": [
        "Record ₹345 Cr Q2 revenue (+99% YoY, +144% QoQ) at 38.2% EBITDA margin.",
        "Near-debt-free (D/E 0.01) with ₹1,376 Cr order book.",
        "DIIs raised stake +2.8 pp YoY to 10.8%."
      ],
      "watchouts": [
        "Requires ₹763 Cr in H2 FY27 (vs ₹487 Cr in H1) to hit midpoint.",
        "FY26 tender delays showed defence revenue lumpiness.",
        "Minority interest claims ~10% of consolidated PAT."
      ]
    },
    "trackRecord": {
      "fy26Projected": "Lumpy defence pipeline after ₹974 Cr FY25",
      "fy26Delivered": "₹688 Cr (-29.4% YoY)",
      "fy26Verdict": "Missed",
      "fy26Note": "Delayed MOD/export tender conversions pushed deliveries into FY27.",
      "fy27TargetMidCr": 1250,
      "fy27TargetLabel": "₹1,200–1,300 Cr",
      "h1ActualCr": 487,
      "h1Note": "39.0% delivered in H1 after sharp Q2 ramp (₹345 Cr)."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 55
      },
      {
        "fy": "FY22",
        "sales": 70
      },
      {
        "fy": "FY23",
        "sales": 219
      },
      {
        "fy": "FY24",
        "sales": 440
      },
      {
        "fy": "FY25",
        "sales": 974
      },
      {
        "fy": "FY26",
        "sales": 688
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated (EPS reflects ~90% owner share)",
      "fy26": {
        "revenue": 688,
        "opCosts": 443,
        "ebitda": 245,
        "da": 24,
        "ebit": 221,
        "finance": 10,
        "otherIncome": 86,
        "oneOffs": 0,
        "pbt": 297,
        "tax": 79,
        "netProfit": 218,
        "eps": 21.43
      },
      "h1fy26": {
        "revenue": 332,
        "opCosts": 203,
        "ebitda": 129,
        "da": 12,
        "ebit": 117,
        "finance": 5,
        "otherIncome": 48,
        "oneOffs": 0,
        "pbt": 159,
        "tax": 44,
        "netProfit": 115,
        "eps": 11.87
      },
      "h1fy27": {
        "revenue": 487,
        "opCosts": 318,
        "ebitda": 169,
        "da": 17,
        "ebit": 152,
        "finance": 2,
        "otherIncome": 33,
        "oneOffs": 0,
        "pbt": 183,
        "tax": 49,
        "netProfit": 134,
        "eps": 13.74
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=50a5ff5f-7ac9-48a2-9089-50264dd507a7.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=489491dd-3b6c-4400-b809-56d8f9b846e8.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/3791/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/75a5280b-90c2-479f-aa9d-890f52712cf9.pdf",
      "irUrl": "https://www.zentechnologies.com/",
      "screenerUrl": "https://www.screener.in/company/ZENTEC/consolidated/"
    },
    "concallIndex": {
      "congrats": 7,
      "count": 32,
      "tone": "Optimistic",
      "takeaways": {
        "positive": [
          "Record Q2 revenue of ₹345 Cr (+99% YoY) at 38.2% operational EBITDA margin.",
          "Won ₹482 Cr fresh Q2 orders, lifting order book to ₹1,376 Cr."
        ],
        "negative": [
          "Must execute ₹763 Cr in H2 (~61% of full-year midpoint) to hit ₹1,250 Cr guidance.",
          "FY26 revenue fell -29% YoY on delayed defence tenders, underlining lumpiness."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 5,
        "level": "Moderate",
        "items": [
          {
            "topic": "FY27 target",
            "pushback": "61% of ₹1,250 Cr target sits in H2 — any slippage risk?",
            "defence": "Q2 already surged to ₹345 Cr; dispatch pipeline ready.",
            "verdict": "Prove in H2",
            "status": "watch"
          },
          {
            "topic": "Lumpiness",
            "pushback": "FY26 fell -29% on delayed tenders — could delays repeat?",
            "defence": "₹381 Cr sticky AMC pool cushions order timing gaps.",
            "verdict": "Watch",
            "status": "watch"
          }
        ]
      }
    },
    "compareWith": [
      "mtar-technologies",
      "transformers-and-rectifiers"
    ]
  },
  {
    "slug": "transformers-and-rectifiers",
    "name": "Transformers & Rectifiers",
    "ticker": "TARIL",
    "bseCode": "532928",
    "sector": "Power T&D & HV Transformers",
    "oneLiner": "Extra-high-voltage power, furnace & rectifier transformers supplying utilities and nuclear grids.",
    "themes": [
      "order-giants",
      "ai-power",
      "below-median"
    ],
    "featured": false,
    "price": 295.35,
    "priceDate": "2026-12-07",
    "marketCapCr": 8874,
    "sharesCr": 30.05,
    "ownerShareRatio": 0.973,
    "fundamentals": {
      "rocePct": 23.3,
      "roePct": 19.1,
      "debtToEquity": 0.35,
      "high52W": 372,
      "low52W": 224,
      "promoterPct": 64.36,
      "promoter1YChange": 0,
      "pledgePct": 0,
      "fiiPct": 6.98,
      "diiPct": 1.19,
      "creditRating": "IND A+ / Stable"
    },
    "industryBenchmark": {
      "name": "Power Transformers & T&D",
      "industryPe": 56.5,
      "industryGrowthCagr": "18–22%",
      "industryGrowthMid": 20,
      "note": "Grid upgradation, HVDC corridors & industrial capex"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 7237,
      "asOf": "Sep 2026",
      "inflowNote": "H1 inflows ₹3,283 Cr (+161%)"
    },
    "priceHistory1Y": {
      "roc12mPct": 22.87,
      "roc6mPct": -4.65,
      "dma50": 301.51,
      "dma200": 304.67,
      "points": [
        [
          "2025-12-08",
          240.25
        ],
        [
          "2025-12-22",
          298
        ],
        [
          "2026-01-06",
          315.45
        ],
        [
          "2026-01-21",
          243.4
        ],
        [
          "2026-02-05",
          252.3
        ],
        [
          "2026-02-19",
          304.22
        ],
        [
          "2026-03-06",
          293.65
        ],
        [
          "2026-03-20",
          285.15
        ],
        [
          "2026-04-09",
          277.15
        ],
        [
          "2026-04-24",
          323.45
        ],
        [
          "2026-05-11",
          313.75
        ],
        [
          "2026-05-25",
          314
        ],
        [
          "2026-06-09",
          319.5
        ],
        [
          "2026-06-24",
          340.65
        ],
        [
          "2026-07-09",
          334.8
        ],
        [
          "2026-07-23",
          293.7
        ],
        [
          "2026-08-06",
          296.15
        ],
        [
          "2026-08-21",
          298.65
        ],
        [
          "2026-09-04",
          300.95
        ],
        [
          "2026-09-21",
          278.25
        ],
        [
          "2026-10-06",
          283.65
        ],
        [
          "2026-10-21",
          320.35
        ],
        [
          "2026-11-05",
          315.6
        ],
        [
          "2026-11-20",
          297.1
        ],
        [
          "2026-12-07",
          295.2
        ]
      ],
      "dma50Series": [
        394.36,
        350.81,
        314.34,
        282.66,
        269.61,
        273.98,
        278.09,
        273.65,
        276.24,
        290.74,
        298.81,
        299.94,
        306.99,
        318.82,
        323.05,
        324.16,
        322.12,
        317.91,
        312.15,
        301.1,
        292.25,
        295.35,
        298.44,
        299.24,
        301.51
      ],
      "dma200Series": [
        467.42,
        461.03,
        456.58,
        444.64,
        430.49,
        418.66,
        408.66,
        396.92,
        383.94,
        375.38,
        366.82,
        356.82,
        346.75,
        337.33,
        329.21,
        319.64,
        309.91,
        300.03,
        297.24,
        296.57,
        298.04,
        299.01,
        299.63,
        302.66,
        304.67
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "₹7,237 Cr order book",
          "detail": "2.56× TTM sales · H1 inflows +161% YoY"
        },
        {
          "tag": "Maiden nuclear order",
          "detail": "Won first NPCIL order (Kaiga Units 5 & 6)"
        }
      ],
      "red": [
        {
          "tag": "Negative FY26 CFO",
          "detail": "Operating cash flow -₹105 Cr vs ₹272 Cr net profit"
        },
        {
          "tag": "FY26 guidance cut",
          "detail": "Delivered ₹2,507 Cr vs ₹3,500 Cr initial target (-28%)"
        },
        {
          "tag": "Institutional exit",
          "detail": "FII (-4.2%) & DII (-4.8%) cut stakes over past year"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 64,
      "reliabilityLabel": "Moderate",
      "periods": [
        {
          "period": "FY24",
          "guided": "No guide",
          "actual": "₹1,291 Cr (-7%)",
          "delta": "—",
          "status": "none"
        },
        {
          "period": "FY25",
          "guided": "₹2,000 Cr",
          "actual": "₹2,017 Cr (+56%)",
          "delta": "Beat +0.9%",
          "status": "beat"
        },
        {
          "period": "FY26",
          "guided": "₹3,500 Cr",
          "actual": "₹2,507 Cr (+24%)",
          "delta": "Missed -28.4%",
          "status": "miss"
        },
        {
          "period": "FY27E",
          "guided": "₹3,200 Cr (+28%)",
          "actual": "₹1,311 Cr H1",
          "delta": "41.0% done",
          "status": "progress",
          "progressPct": 41
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 38.6,
      "low": 20.7,
      "lowDate": "May 2023",
      "high": 488.6,
      "highDate": "Apr 2024",
      "sourceUrl": "https://www.screener.in/company/TARIL/consolidated/#chart"
    },
    "guidance": {
      "status": "maintained",
      "statusLabel": "Guidance maintained",
      "revenueDisplay": "~25–28%",
      "revenueNote": "₹3,200 Cr FY27 · ~16% EBITDA · 9–10% PAT",
      "shortDetail": "25–28% · ₹3,200 Cr FY27",
      "detailLines": [
        "FY27: ₹3,200 Cr",
        "(25–28%) · ~16% EB"
      ],
      "lines": [
        {
          "label": "FY27 Guide",
          "value": "₹3,200 Cr (+28%)"
        },
        {
          "label": "EBITDA Guide",
          "value": "16% (9–10% PAT)"
        }
      ],
      "sortGrowthPct": 27.6,
      "callLabel": "Q2 FY27 call · Oct 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c6ea7143-b11b-476d-b641-f95e60046a6c.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 27.6,
          "basis": "guided",
          "note": "Implied growth from FY26 ₹2,507 Cr to ₹3,200 Cr target"
        },
        {
          "year": "FY28E",
          "rate": 25,
          "basis": "carried",
          "note": "Supported by ₹7,237 Cr order book (18–24M visibility)"
        },
        {
          "year": "FY29E",
          "rate": 25,
          "basis": "carried",
          "note": "Carries forward T&D capacity-backed growth pace"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 16,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "~16% EBITDA & 9–10% PAT margin framework (H1 FY27 EBITDA 16.9%)",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": "₹3,200 Cr",
          "detail": "+28% YoY backed by ₹7,237 Cr backlog"
        },
        {
          "label": "Margins",
          "value": "~16% EB / 9–10% PAT",
          "detail": "Q2 EBITDA hit 17.5%"
        },
        {
          "label": "Order inflows (H1)",
          "value": "₹3,283 Cr",
          "detail": "+161% YoY incl. maiden nuclear order"
        }
      ]
    },
    "whatChanged": {
      "headline": "Held ₹3,200 Cr FY27 target as Q2 revenue surged +61% YoY and backlog reached ₹7,237 Cr.",
      "summary": "Won first NPCIL nuclear transformer order alongside ₹1,169 Cr Q2 inflows; trades at 29.1× P/E (25% below 5Y median) after FY26 cut.",
      "catalysts": [
        "₹7,237 Cr unexecuted backlog covers 2.56× trailing 12-month sales.",
        "Trades at 29.1× P/E vs 38.6× 5Y median and 56.5× peers (~1.0× PEG).",
        "H1 EBITDA margin of 16.9% tracks ahead of ~16% full-year framework."
      ],
      "watchouts": [
        "Cut FY26 target sharply (₹2,507 Cr actual vs ₹3,500 Cr initial).",
        "Both FII and DII holdings stepped down over the last year.",
        "Requires ₹1,889 Cr H2 revenue (59% of FY27 target)."
      ]
    },
    "trackRecord": {
      "fy26Projected": "₹3,500 Cr initial target (cut mid-year)",
      "fy26Delivered": "₹2,507 Cr (+24.3% YoY)",
      "fy26Verdict": "Missed",
      "fy26Note": "Delayed backward integration & plant timelines slowed FY26.",
      "fy27TargetMidCr": 3200,
      "fy27TargetLabel": "₹3,200 Cr (+28%)",
      "h1ActualCr": 1311,
      "h1Note": "41.0% achieved in H1; Q2 accelerated to ₹739 Cr (+61% YoY)."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 742
      },
      {
        "fy": "FY22",
        "sales": 1158
      },
      {
        "fy": "FY23",
        "sales": 1396
      },
      {
        "fy": "FY24",
        "sales": 1291
      },
      {
        "fy": "FY25",
        "sales": 2017
      },
      {
        "fy": "FY26",
        "sales": 2507
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 2507,
        "opCosts": 2124,
        "ebitda": 383,
        "da": 30,
        "ebit": 353,
        "finance": 51,
        "otherIncome": 61,
        "oneOffs": 0,
        "pbt": 363,
        "tax": 91,
        "netProfit": 272,
        "eps": 8.81
      },
      "h1fy26": {
        "revenue": 989,
        "opCosts": 849,
        "ebitda": 140,
        "da": 15,
        "ebit": 125,
        "finance": 23,
        "otherIncome": 34,
        "oneOffs": 0,
        "pbt": 135,
        "tax": 31,
        "netProfit": 104,
        "eps": 3.37
      },
      "h1fy27": {
        "revenue": 1311,
        "opCosts": 1089,
        "ebitda": 222,
        "da": 14,
        "ebit": 208,
        "finance": 29,
        "otherIncome": 19,
        "oneOffs": 0,
        "pbt": 198,
        "tax": 53,
        "netProfit": 145,
        "eps": 4.71
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c6ea7143-b11b-476d-b641-f95e60046a6c.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://nsearchives.nseindia.com/corporate/TRIL_13102026154828_InvestorPresentationQ2202627.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/3458/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/a2c9ff7a-43ae-4cb0-a4c7-4acf5cd1b7e1.pdf",
      "irUrl": "https://www.transformerindia.com/",
      "screenerUrl": "https://www.screener.in/company/TARIL/consolidated/"
    },
    "concallIndex": {
      "congrats": 6,
      "count": 43,
      "tone": "Optimistic",
      "takeaways": {
        "positive": [
          "H1 order inflows surged +161% YoY to ₹3,283 Cr (₹7,237 Cr OB) and Q2 sales jumped +61% at 17.5% EBITDA.",
          "Won maiden NPCIL nuclear transformer order for Kaiga Units 5 & 6."
        ],
        "negative": [
          "Cut FY26 target sharply from ₹3,500 Cr to ₹2,507 Cr actual; FY26 CFO turned negative (-₹105 Cr).",
          "H2 FY27 still needs ₹1,889 Cr (~59% of full-year target) to hit ₹3,200 Cr guidance."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 7,
        "level": "High",
        "items": [
          {
            "topic": "Guidance cut",
            "pushback": "Cut FY26 from ₹3,500 Cr to ₹2,507 Cr — why trust ₹3,200 Cr?",
            "defence": "Q2 already accelerated +61% to ₹739 Cr on ₹7,237 Cr book.",
            "verdict": "Prove in H2",
            "status": "watch"
          },
          {
            "topic": "Cash flow",
            "pushback": "FY26 CFO turned negative (-₹105 Cr) — working capital strain?",
            "defence": "Inventory built for heavy H2 utility & nuclear deliveries.",
            "verdict": "Unresolved",
            "status": "risk"
          }
        ]
      }
    },
    "compareWith": [
      "td-power-systems",
      "zen-technologies"
    ]
  },
  {
    "slug": "polycab-india",
    "name": "Polycab India",
    "ticker": "POLYCAB",
    "bseCode": "542652",
    "sector": "Wires, Cables & Electricals",
    "oneLiner": "India's #1 wires & cables manufacturer with a profitable consumer electricals (FMEG) arm.",
    "themes": [
      "below-median",
      "unguided"
    ],
    "featured": false,
    "price": 7349,
    "priceDate": "2026-12-07",
    "marketCapCr": 110757,
    "sharesCr": 15.07,
    "ownerShareRatio": 0.988,
    "fundamentals": {
      "rocePct": 33.2,
      "roePct": 23.6,
      "debtToEquity": 0.02,
      "high52W": 10129,
      "low52W": 6660,
      "promoterPct": 61.44,
      "promoter1YChange": -0.09,
      "pledgePct": 0,
      "fiiPct": 18.06,
      "diiPct": 7.91,
      "creditRating": "CRISIL AAA / IND AAA"
    },
    "industryBenchmark": {
      "name": "Cables & Electricals",
      "industryPe": 27.8,
      "industryGrowthCagr": "13–15%",
      "industryGrowthMid": 14,
      "note": "Domestic power T&D, real estate & electrification"
    },
    "orderBook": {
      "hasOrderBook": false,
      "amountCr": null,
      "modelLabel": "Dealer / B2B",
      "inflowNote": "Fast-turn W&C + FMEG"
    },
    "priceHistory1Y": {
      "roc12mPct": 4.04,
      "roc6mPct": -23.02,
      "dma50": 7864.14,
      "dma200": 8467.92,
      "points": [
        [
          "2025-12-08",
          7025
        ],
        [
          "2025-12-22",
          7603
        ],
        [
          "2026-01-06",
          7795.5
        ],
        [
          "2026-01-21",
          6975
        ],
        [
          "2026-02-05",
          7536.5
        ],
        [
          "2026-02-19",
          7778
        ],
        [
          "2026-03-06",
          8552
        ],
        [
          "2026-03-20",
          7171
        ],
        [
          "2026-04-09",
          7607
        ],
        [
          "2026-04-24",
          8033
        ],
        [
          "2026-05-11",
          9065.5
        ],
        [
          "2026-05-25",
          9398.5
        ],
        [
          "2026-06-09",
          9615.5
        ],
        [
          "2026-06-24",
          9692.5
        ],
        [
          "2026-07-09",
          9074
        ],
        [
          "2026-07-23",
          8935
        ],
        [
          "2026-08-06",
          9315
        ],
        [
          "2026-08-21",
          8966
        ],
        [
          "2026-09-04",
          8300
        ],
        [
          "2026-09-21",
          8369.5
        ],
        [
          "2026-10-06",
          8147
        ],
        [
          "2026-10-21",
          7770.5
        ],
        [
          "2026-11-05",
          7849
        ],
        [
          "2026-11-20",
          7570
        ],
        [
          "2026-12-07",
          7309
        ]
      ],
      "dma50Series": [
        7534.4,
        7500.03,
        7509.24,
        7463.32,
        7364.39,
        7444.83,
        7648.36,
        7594.89,
        7541.79,
        7693.05,
        7838.49,
        7996.7,
        8461.71,
        9022.95,
        9338.59,
        9448.23,
        9419.72,
        9340.45,
        9176.47,
        8930.27,
        8752.6,
        8569.47,
        8255.39,
        8033.05,
        7864.14
      ],
      "dma200Series": [
        6515.4,
        6606.83,
        6739.84,
        6865.53,
        6963.71,
        7070.31,
        7188.94,
        7260.94,
        7318.67,
        7396.21,
        7481.02,
        7594.22,
        7731.86,
        7877.86,
        7993.35,
        8076.87,
        8153.52,
        8240.73,
        8307.26,
        8343.63,
        8391.86,
        8430.46,
        8433.74,
        8469.08,
        8467.92
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "AAA credit rating",
          "detail": "CRISIL AAA & IND AAA / Stable"
        },
        {
          "tag": "₹4,520 Cr net cash",
          "detail": "Near debt-free (D/E 0.02) · ROCE 33.2%"
        },
        {
          "tag": "Strong cash flow",
          "detail": "FY26 CFO ₹3,811 Cr (141% of net profit)"
        },
        {
          "tag": "FMEG turnaround",
          "detail": "Hit 10.1% EBIT margin (7th profitable quarter)"
        }
      ],
      "red": [
        {
          "tag": "IT tax demand",
          "detail": "Contested ₹327.5 Cr AY24-25 income-tax order"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 88,
      "reliabilityLabel": "High",
      "periods": [
        {
          "period": "FY24",
          "guided": "11–13% W&C EB",
          "actual": "13.8% · +28% rev",
          "delta": "Beat +0.8%",
          "status": "beat"
        },
        {
          "period": "FY25",
          "guided": "11–13% W&C EB",
          "actual": "13.2% · +24% rev",
          "delta": "Beat +0.2%",
          "status": "beat"
        },
        {
          "period": "FY26",
          "guided": "11–13% W&C EB",
          "actual": "13.9% · +29% rev",
          "delta": "Beat +0.9%",
          "status": "beat"
        },
        {
          "period": "FY27E",
          "guided": "No rev guide",
          "actual": "₹18,109 Cr H1",
          "delta": "+46.2% YoY",
          "status": "progress",
          "progressPct": 62.7
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 45.7,
      "low": 33.6,
      "lowDate": "Jul 2022",
      "high": 63,
      "highDate": "Dec 2024",
      "sourceUrl": "https://www.screener.in/company/POLYCAB/consolidated/#chart"
    },
    "guidance": {
      "status": "none",
      "statusLabel": "No guidance",
      "revenueDisplay": "No guide",
      "revenueNote": "5Y audited CAGR: 26.9%",
      "shortDetail": "5Y sales CAGR 26.9%",
      "detailLines": [
        "No annual guide",
        "5Y CAGR: 26.9%"
      ],
      "lines": [
        {
          "label": "Baseline",
          "value": "26.9% (5Y CAGR)"
        },
        {
          "label": "W&C Margin",
          "value": "11–13% guardrail"
        }
      ],
      "sortGrowthPct": null,
      "callLabel": "Q2 FY27 call · 15 Oct 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=77b6d277-0ffc-440d-ba8a-2bd9bc3dc43e.pdf",
      "forecastRevenueRates": null,
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": null,
      "guidedEbitdaYears": [],
      "guidedMarginNote": "No consolidated revenue target; W&C guardrail 11–13% (starts at FY26 13.90%)",
      "targets": [
        {
          "label": "W&C EBITDA guardrail",
          "value": "11–13%",
          "detail": "Project Spring medium-term band"
        },
        {
          "label": "FMEG pace",
          "value": "1.5–2× industry",
          "detail": "Q2 EBIT hit 10.1% (7th profitable qtr)"
        },
        {
          "label": "Net cash",
          "value": "₹4,520 Cr",
          "detail": "Up from ₹2,940 Cr YoY"
        }
      ]
    },
    "whatChanged": {
      "headline": "Delivered highest-ever quarter at ₹9,899 Cr (+53% YoY) while trading near 5-year low P/E.",
      "summary": "Wires & cables surged +47% YoY and FMEG hit 10.1% EBIT margin; no annual sales guide so forecast starts at 26.9% 5Y CAGR.",
      "catalysts": [
        "35.1× trailing P/E sits near 5Y low (33.6×) vs 45.7× median.",
        "FMEG turnaround hit 10.1% EBIT margin.",
        "AAA balance sheet with ₹4,520 Cr net cash."
      ],
      "watchouts": [
        "Contested ₹327.5 Cr AY24-25 income tax demand.",
        "Working capital (11d) expected to normalize to 45–50d.",
        "Copper price swings impact headline revenue growth."
      ]
    },
    "trackRecord": {
      "fy26Projected": "No formal sales guide (11–13% W&C EB)",
      "fy26Delivered": "₹28,884 Cr (+28.9%), 13.9% EB",
      "fy26Verdict": "No guide",
      "fy26Note": "Beat W&C margin guardrail while compounding 5Y sales at 26.9%.",
      "fy27TargetMidCr": null,
      "fy27TargetLabel": "No formal FY27 target",
      "h1ActualCr": 18109,
      "h1Note": "H1 FY27 sales +46.2% YoY to ₹18,109 Cr."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 8792
      },
      {
        "fy": "FY22",
        "sales": 12204
      },
      {
        "fy": "FY23",
        "sales": 14108
      },
      {
        "fy": "FY24",
        "sales": 18039
      },
      {
        "fy": "FY25",
        "sales": 22408
      },
      {
        "fy": "FY26",
        "sales": 28884
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 28884,
        "opCosts": 24870,
        "ebitda": 4014,
        "da": 386,
        "ebit": 3628,
        "finance": 243,
        "otherIncome": 228,
        "oneOffs": 0,
        "pbt": 3613,
        "tax": 905,
        "netProfit": 2708,
        "eps": 177.48
      },
      "h1fy26": {
        "revenue": 12383,
        "opCosts": 10504,
        "ebitda": 1879,
        "da": 183,
        "ebit": 1696,
        "finance": 99,
        "otherIncome": 125,
        "oneOffs": 0,
        "pbt": 1722,
        "tax": 429,
        "netProfit": 1293,
        "eps": 84.88
      },
      "h1fy27": {
        "revenue": 18109,
        "opCosts": 15550,
        "ebitda": 2558,
        "da": 214,
        "ebit": 2344,
        "finance": 174,
        "otherIncome": 194,
        "oneOffs": 0,
        "pbt": 2364,
        "tax": 577,
        "netProfit": 1787,
        "eps": 116.93
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=77b6d277-0ffc-440d-ba8a-2bd9bc3dc43e.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a940f987-41db-4848-8f35-4b6c8a8f5b47.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/1274653/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/ff6bcced-1327-449f-8a82-6fd651a0124f.pdf",
      "irUrl": "https://www.polycab.com/",
      "screenerUrl": "https://www.screener.in/company/POLYCAB/consolidated/"
    },
    "concallIndex": {
      "congrats": 6,
      "count": 46,
      "tone": "Optimistic",
      "takeaways": {
        "positive": [
          "Record Q2 revenue of ₹9,899 Cr (+53% YoY) with FMEG hitting 10.1% EBIT margin.",
          "Net cash climbed to ₹4,520 Cr (up from ₹2,940 Cr YoY)."
        ],
        "negative": [
          "Contested ₹327.5 Cr AY24-25 income-tax demand order remains a legal overhang."
        ],
        "neutral": [
          "Ultra-low 11-day working capital is temporary and expected to normalize to 45–50 days."
        ]
      },
      "skepticism": {
        "score": 3,
        "level": "Low",
        "items": [
          {
            "topic": "Tax overhang",
            "pushback": "Any cash impact from the ₹327.5 Cr AY24-25 tax order?",
            "defence": "Contested legally; ₹4,520 Cr net cash absorbs worst case.",
            "verdict": "Watch",
            "status": "watch"
          }
        ]
      }
    },
    "compareWith": [
      "tcs",
      "td-power-systems"
    ]
  },
  {
    "slug": "tcs",
    "name": "Tata Consultancy Services",
    "ticker": "TCS",
    "bseCode": "532540",
    "sector": "IT Services & Consulting",
    "oneLiner": "India's largest IT exporter powering enterprise cloud, banking, and AI platforms.",
    "themes": [
      "below-median",
      "unguided"
    ],
    "featured": false,
    "price": 2546,
    "priceDate": "2026-12-07",
    "marketCapCr": 921165,
    "sharesCr": 361.81,
    "ownerShareRatio": 0.995,
    "fundamentals": {
      "rocePct": 63,
      "roePct": 51.8,
      "debtToEquity": 0.1,
      "high52W": 3350,
      "low52W": 1976,
      "promoterPct": 71.77,
      "promoter1YChange": 0,
      "pledgePct": 0,
      "fiiPct": 9.01,
      "diiPct": 13.57,
      "creditRating": "CRISIL AAA / Stable"
    },
    "industryBenchmark": {
      "name": "Indian IT Services",
      "industryPe": 22.1,
      "industryGrowthCagr": "6–8%",
      "industryGrowthMid": 7,
      "note": "Global enterprise IT & AI modernization spend"
    },
    "orderBook": {
      "hasOrderBook": false,
      "amountCr": null,
      "modelLabel": "$9.6B Q2 TCV",
      "inflowNote": "Quarterly deal TCV"
    },
    "priceHistory1Y": {
      "roc12mPct": -17.67,
      "roc6mPct": 23.85,
      "dma50": 2376.28,
      "dma200": 2355.67,
      "points": [
        [
          "2025-12-08",
          3236.5
        ],
        [
          "2025-12-22",
          3324.9
        ],
        [
          "2026-01-06",
          3255.8
        ],
        [
          "2026-01-21",
          3122.6
        ],
        [
          "2026-02-05",
          2991.5
        ],
        [
          "2026-02-19",
          2677.9
        ],
        [
          "2026-03-06",
          2557.6
        ],
        [
          "2026-03-20",
          2390.6
        ],
        [
          "2026-04-09",
          2589
        ],
        [
          "2026-04-24",
          2396.9
        ],
        [
          "2026-05-11",
          2392.9
        ],
        [
          "2026-05-25",
          2308.2
        ],
        [
          "2026-06-09",
          2151
        ],
        [
          "2026-06-24",
          2109
        ],
        [
          "2026-07-09",
          2049.5
        ],
        [
          "2026-07-23",
          2242.9
        ],
        [
          "2026-08-06",
          2373
        ],
        [
          "2026-08-21",
          2302
        ],
        [
          "2026-09-04",
          2304
        ],
        [
          "2026-09-21",
          2128.7
        ],
        [
          "2026-10-06",
          2100
        ],
        [
          "2026-10-21",
          2529
        ],
        [
          "2026-11-05",
          2495.7
        ],
        [
          "2026-11-20",
          2376.2
        ],
        [
          "2026-12-07",
          2664.6
        ]
      ],
      "dma50Series": [
        3055.34,
        3112.19,
        3162.32,
        3198.71,
        3200.48,
        3124.98,
        2999.7,
        2835.65,
        2673.24,
        2558.07,
        2489.19,
        2428.07,
        2394.96,
        2326.75,
        2233.71,
        2190.86,
        2210.11,
        2236.73,
        2271.05,
        2299.03,
        2270.78,
        2244.91,
        2279.28,
        2300.06,
        2376.28
      ],
      "dma200Series": [
        3281.19,
        3255.63,
        3241.12,
        3220.04,
        3212.22,
        3180.87,
        3135.93,
        3083.33,
        3028.79,
        2984.15,
        2938.88,
        2896.9,
        2857.61,
        2806.44,
        2755.08,
        2712.3,
        2683.1,
        2646.08,
        2609.57,
        2562.93,
        2507.15,
        2457.72,
        2416.84,
        2379.62,
        2355.67
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "CRISIL AAA · Low debt",
          "detail": "D/E 0.10 · ₹12/sh Q2 interim dividend"
        },
        {
          "tag": "Elite 63% ROCE",
          "detail": "51.8% ROE · $3.1B+ annualized AI revenue"
        },
        {
          "tag": "Massive cash flow",
          "detail": "FY26 CFO ₹52,094 Cr (105% of net profit)"
        }
      ],
      "red": [
        {
          "tag": "FY26 one-off charge",
          "detail": "₹3,794 Cr non-operating restructuring/settlement hit"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 84,
      "reliabilityLabel": "Steady",
      "periods": [
        {
          "period": "FY24",
          "guided": "26% EBIT",
          "actual": "+6.8% · 24.6% EB",
          "delta": "Missed -1.4%",
          "status": "mixed"
        },
        {
          "period": "FY25",
          "guided": "26% EBIT",
          "actual": "+6.0% · 24.3% EB",
          "delta": "Missed -1.7%",
          "status": "mixed"
        },
        {
          "period": "FY26",
          "guided": "24–26% EBIT",
          "actual": "+4.6% · 25.0% EB",
          "delta": "Met",
          "status": "met"
        },
        {
          "period": "FY27E",
          "guided": "No rev guide",
          "actual": "₹1,45,463 Cr H1",
          "delta": "+12.6% YoY",
          "status": "progress",
          "progressPct": 54.5
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 28.9,
      "low": 13.9,
      "lowDate": "Jul 2026",
      "high": 39,
      "highDate": "Jan 2022",
      "sourceUrl": "https://www.screener.in/company/TCS/consolidated/#chart"
    },
    "guidance": {
      "status": "none",
      "statusLabel": "No guidance",
      "revenueDisplay": "No guide",
      "revenueNote": "5Y audited CAGR: 10.2%",
      "shortDetail": "5Y sales CAGR 10.2%",
      "detailLines": [
        "No annual guide",
        "5Y CAGR: 10.2%"
      ],
      "lines": [
        {
          "label": "Baseline",
          "value": "10.2% (5Y CAGR)"
        },
        {
          "label": "EBIT Band",
          "value": "24%+ operating"
        }
      ],
      "sortGrowthPct": null,
      "callLabel": "Q2 FY27 call · 8 Oct 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7dc14216-f892-46f1-bf82-5c7b387a83b9.pdf",
      "forecastRevenueRates": null,
      "defaultMarginMode": "net",
      "guidedEbitdaMargin": null,
      "guidedEbitdaYears": [],
      "guidedMarginNote": "No formal revenue guidance; starts at 5Y CAGR (10.22%) & FY26 net margin (18.52%)",
      "targets": [
        {
          "label": "AI revenue run-rate",
          "value": "$3.1B+",
          "detail": "Crossed 10% of total sales"
        },
        {
          "label": "Q2 deal TCV",
          "value": "$9.6B",
          "detail": "Porsche AG / MHP & Best Buy AICC"
        },
        {
          "label": "Operating margin",
          "value": "24.0%",
          "detail": "Attrition eased to 13.3%"
        }
      ]
    },
    "whatChanged": {
      "headline": "Annualized AI revenue crossed $3.1B as constant-currency growth stayed modest at 2.8% YoY.",
      "summary": "Q2 INR revenue rose 11.2% YoY (+2.8% CC) at 24.0% EBIT margin; trades 38% below 5Y median P/E.",
      "catalysts": [
        "17.85× trailing P/E vs 28.9× 5Y median & 22.1× IT sector.",
        "$3.1B+ annualized AI services & $9.6B Q2 deal wins.",
        "63% ROCE & ₹12/share interim dividend."
      ],
      "watchouts": [
        "Constant-currency growth sluggish at +2.8% YoY.",
        "AI productivity may compress legacy seat-based billing.",
        "Test 5–7% growth in forecast to stress-test downside."
      ]
    },
    "trackRecord": {
      "fy26Projected": "No formal annual revenue guidance",
      "fy26Delivered": "₹2,67,021 Cr (+4.6% YoY)",
      "fy26Verdict": "No guide",
      "fy26Note": "FY26 INR revenue slowed to 4.6% vs 10.2% 5Y CAGR.",
      "fy27TargetMidCr": null,
      "fy27TargetLabel": "No formal FY27 target",
      "h1ActualCr": 145463,
      "h1Note": "H1 FY27 INR revenue +12.6% YoY to ₹1,45,463 Cr."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 164177
      },
      {
        "fy": "FY22",
        "sales": 191754
      },
      {
        "fy": "FY23",
        "sales": 225458
      },
      {
        "fy": "FY24",
        "sales": 240893
      },
      {
        "fy": "FY25",
        "sales": 255324
      },
      {
        "fy": "FY26",
        "sales": 267021
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated (FY26 one-offs reflect restructuring/settlement)",
      "fy26": {
        "revenue": 267021,
        "opCosts": 194623,
        "ebitda": 72398,
        "da": 5560,
        "ebit": 66838,
        "finance": 1227,
        "otherIncome": 3670,
        "oneOffs": -3794,
        "pbt": 65487,
        "tax": 16033,
        "netProfit": 49454,
        "eps": 136.01
      },
      "h1fy26": {
        "revenue": 129236,
        "opCosts": 94383,
        "ebitda": 34853,
        "da": 2774,
        "ebit": 32079,
        "finance": 424,
        "otherIncome": 1392,
        "oneOffs": 0,
        "pbt": 33047,
        "tax": 8097,
        "netProfit": 24950,
        "eps": 68.64
      },
      "h1fy27": {
        "revenue": 145463,
        "opCosts": 108092,
        "ebitda": 37371,
        "da": 2501,
        "ebit": 34870,
        "finance": 525,
        "otherIncome": 2237,
        "oneOffs": 0,
        "pbt": 36582,
        "tax": 9228,
        "netProfit": 27354,
        "eps": 75.27
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7dc14216-f892-46f1-bf82-5c7b387a83b9.pdf",
      "pptLabel": "Q2 FY27 fact sheet",
      "pptUrl": "https://www.tcs.com/content/dam/tcs/investor-relations/financial-statements/2026-27/q2/Presentations/Q2%202026-27%20Fact%20Sheet.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/3365/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/ad42e748-d73c-4c79-8c52-bcf1b1399bc1.pdf",
      "irUrl": "https://www.tcs.com/investor-relations/financial-statements",
      "screenerUrl": "https://www.screener.in/company/TCS/consolidated/"
    },
    "concallIndex": {
      "congrats": 1,
      "count": 44,
      "tone": "Neutral",
      "takeaways": {
        "positive": [
          "AI services revenue crossed $3.1B (>10% of sales) with $9.6B Q2 deal bookings."
        ],
        "negative": [
          "Constant-currency revenue growth stayed stalled at +2.8% YoY.",
          "GenAI productivity gains are pressuring legacy headcount renewal pricing."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 7,
        "level": "High",
        "items": [
          {
            "topic": "AI cannibalization",
            "pushback": "Is GenAI shrinking legacy renewal billing faster than new wins?",
            "defence": "AI revenue crossed $3.1B (>10% of sales) with $9.6B TCV.",
            "verdict": "Unresolved",
            "status": "risk"
          },
          {
            "topic": "Growth stall",
            "pushback": "Constant-currency growth stuck at +2.8% YoY — when does it turn?",
            "defence": "US/EU discretionary spend still cautious; no formal timeline.",
            "verdict": "Unresolved",
            "status": "risk"
          }
        ]
      }
    },
    "compareWith": [
      "polycab-india",
      "td-power-systems"
    ]
  },
  {
    "slug": "hindustan-aeronautics",
    "name": "Hindustan Aeronautics",
    "ticker": "HAL",
    "bseCode": "541154",
    "sector": "Aerospace & Defence",
    "oneLiner": "India's flagship fighter-jet, helicopter, and aero-engine maker with a ₹2.55L Cr defence backlog.",
    "themes": [
      "large-cap",
      "order-giants",
      "ai-power"
    ],
    "featured": true,
    "price": 5491,
    "priceDate": "2026-12-08",
    "marketCapCr": 367843,
    "sharesCr": 66.99,
    "ownerShareRatio": 1,
    "fundamentals": {
      "rocePct": 32,
      "roePct": 24,
      "debtToEquity": 0,
      "promoterPct": 71.64,
      "promoter1YChange": 0,
      "pledgePct": 0,
      "fiiPct": 9.42,
      "diiPct": 12.47,
      "high52W": 5531,
      "low52W": 3479,
      "creditRating": "CARE AAA / Stable"
    },
    "industryBenchmark": {
      "name": "Aerospace & Defence",
      "industryPe": 54,
      "industryGrowthCagr": "14–16%",
      "industryGrowthMid": 15,
      "note": "Indigenous Tejas Mk1A, LCH Prachand & aero-engine indigenization"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 254538,
      "asOf": "Sep 2026",
      "inflowNote": "7.3× TTM sales · multi-year backlog"
    },
    "priceHistory1Y": {
      "roc12mPct": 28.08,
      "roc6mPct": 29.57,
      "dma50": 4914.65,
      "dma200": 4536.4,
      "points": [
        [
          "2025-12-08",
          4287.1
        ],
        [
          "2025-12-22",
          4386.1
        ],
        [
          "2026-01-06",
          4516
        ],
        [
          "2026-01-21",
          4259.4
        ],
        [
          "2026-02-05",
          4035.5
        ],
        [
          "2026-02-19",
          4132.6
        ],
        [
          "2026-03-09",
          3989.9
        ],
        [
          "2026-03-23",
          3634.6
        ],
        [
          "2026-04-09",
          4032.9
        ],
        [
          "2026-04-24",
          4265.8
        ],
        [
          "2026-05-11",
          4756.3
        ],
        [
          "2026-05-26",
          4427.7
        ],
        [
          "2026-06-10",
          4219.2
        ],
        [
          "2026-06-24",
          4368.9
        ],
        [
          "2026-07-10",
          4506.8
        ],
        [
          "2026-07-24",
          4573.4
        ],
        [
          "2026-08-07",
          4910
        ],
        [
          "2026-08-21",
          5000
        ],
        [
          "2026-09-04",
          4856
        ],
        [
          "2026-09-22",
          4800
        ],
        [
          "2026-10-07",
          4746.3
        ],
        [
          "2026-10-22",
          4875
        ],
        [
          "2026-11-06",
          4980
        ],
        [
          "2026-11-23",
          4780
        ],
        [
          "2026-12-08",
          5491
        ]
      ],
      "dma50Series": [
        4700.45,
        4600.31,
        4518.94,
        4461.92,
        4404.69,
        4348.28,
        4273.89,
        4167.29,
        4027.08,
        4013.01,
        4085.7,
        4187.8,
        4267.76,
        4385.07,
        4405.41,
        4387.76,
        4444.83,
        4596.39,
        4689.92,
        4784.38,
        4823.96,
        4850.04,
        4829.77,
        4822.14,
        4914.65
      ],
      "dma200Series": [
        4512.28,
        4559.98,
        4611.29,
        4636.04,
        4647.15,
        4634.82,
        4593.4,
        4538.59,
        4473.27,
        4443.01,
        4423.42,
        4412.32,
        4400.44,
        4396.64,
        4388.24,
        4373.88,
        4367.26,
        4377.62,
        4384.02,
        4397.65,
        4415.13,
        4440.5,
        4463.99,
        4483.49,
        4536.4
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "Debt-free (₹10 Cr)",
          "detail": "Virtually zero borrowings (D/E 0.00) · ₹10,906 Cr FY26 CFO > PAT"
        },
        {
          "tag": "₹2.55L Cr backlog",
          "detail": "7.3× TTM sales visibility across Tejas Mk1A, ALH & RoH"
        },
        {
          "tag": "32.0% ROCE · 30% margin",
          "detail": "ROE 24.0% · sovereign PSU cash generation"
        }
      ],
      "red": [
        {
          "tag": "GE F404 engine bottleneck",
          "detail": "US engine delays drove FY25–FY26 top-line misses"
        },
        {
          "tag": "Heavy H2 execution skew",
          "detail": "35.7% of FY27 target delivered in H1 (typical PSU defence phasing)"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 68,
      "reliabilityLabel": "Mixed",
      "periods": [
        {
          "period": "FY24",
          "guided": "+8–10%",
          "actual": "+12.8%",
          "delta": "Beat +3.8%",
          "status": "beat"
        },
        {
          "period": "FY25",
          "guided": "+8–10%",
          "actual": "+2.0%",
          "delta": "Missed -7.0%",
          "status": "miss"
        },
        {
          "period": "FY26",
          "guided": "+8–10%",
          "actual": "+6.8%",
          "delta": "Missed -2.2%",
          "status": "miss"
        },
        {
          "period": "FY27E",
          "guided": "+10–12% (~₹36.7k Cr)",
          "actual": "₹13,128 Cr H1",
          "delta": "35.7% done",
          "status": "progress",
          "progressPct": 35.7
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 32,
      "low": 9.9,
      "lowDate": "May 2022",
      "high": 48.7,
      "highDate": "Jul 2024",
      "sourceUrl": "https://www.screener.in/company/HAL/consolidated/#chart"
    },
    "guidance": {
      "status": "maintained",
      "statusLabel": "Maintained",
      "revenueDisplay": "10–12%",
      "revenueNote": "~₹36.4–37.1k Cr FY27 · 30–31% EBITDA margin",
      "shortDetail": "10–12% · ₹2.55L Cr OB",
      "detailLines": [
        "FY27: +10–12% (~₹36.7k Cr)",
        "EBITDA 30–31% · 7.3× OB"
      ],
      "lines": [
        {
          "label": "Range",
          "value": "10–12%"
        },
        {
          "label": "FY27 Guide",
          "value": "~₹36,700 Cr"
        },
        {
          "label": "EBITDA",
          "value": "30–31%"
        }
      ],
      "sortGrowthPct": 11,
      "callLabel": "FY26/H1 FY27 concall & Q2 results",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=344500e7-2fff-4cc6-a792-c4693e0340f6.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 11,
          "basis": "guided",
          "note": "Midpoint of 10–12% FY27 revenue growth guidance"
        },
        {
          "year": "FY28E",
          "rate": 12,
          "basis": "carried",
          "note": "Carries forward double-digit Tejas Mk1A delivery ramp"
        },
        {
          "year": "FY29E",
          "rate": 12,
          "basis": "carried",
          "note": "Multi-year backlog conversion across jets & helicopters"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 30.5,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "30–31% EBITDA margin guidance reiterated",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": "+10–12%",
          "detail": "~₹36,700 Cr anchored by Tejas Mk1A & RoH"
        },
        {
          "label": "EBITDA margin",
          "value": "30–31%",
          "detail": "High-margin Repair & Overhaul cushions supply costs"
        },
        {
          "label": "Order backlog",
          "value": "₹2.55L Cr",
          "detail": "7.3× TTM sales visibility"
        }
      ]
    },
    "whatChanged": {
      "headline": "H1 FY27 sales accelerated +14.7% YoY with a ₹2.55L Cr order book behind Tejas Mk1A.",
      "summary": "After two sluggish years from GE F404 engine delays, H1 FY27 revenue rose to ₹13,128 Cr and Q2 PAT climbed +15.5% YoY as engine arrivals started trickling in.",
      "catalysts": [
        "₹2,54,538 Cr order book gives ~7.3 years of revenue visibility.",
        "GE F404 engine deliveries resumed (6 received; 15–20 committed).",
        "FY26 operating cash flow (₹10,906 Cr) exceeded net profit."
      ],
      "watchouts": [
        "Any fresh GE engine delay directly stalls Tejas Mk1A handovers.",
        "Trading at 38.3× P/E vs 32.0× 5Y median leaves tighter margin of safety."
      ]
    },
    "trackRecord": {
      "fy26Projected": "+8–10% (~₹33.8k Cr)",
      "fy26Delivered": "₹33,089 Cr (+6.8% YoY)",
      "fy26Verdict": "Miss",
      "fy26Note": "Slightly short of double-digit goal due to GE F404 engine delays.",
      "fy27TargetMidCr": 36729,
      "fy27TargetLabel": "~₹36,729 Cr (+11%)",
      "h1ActualCr": 13128,
      "h1Note": "35.7% done in H1; HAL historically bills ~60–65% in H2."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 22755
      },
      {
        "fy": "FY22",
        "sales": 24620
      },
      {
        "fy": "FY23",
        "sales": 26927
      },
      {
        "fy": "FY24",
        "sales": 30381
      },
      {
        "fy": "FY25",
        "sales": 30981
      },
      {
        "fy": "FY26",
        "sales": 33089
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 33089,
        "opCosts": 23301,
        "ebitda": 9788,
        "da": 1355,
        "ebit": 8433,
        "finance": 24,
        "otherIncome": 3743,
        "oneOffs": 0,
        "pbt": 12152,
        "tax": 3036,
        "netProfit": 9116,
        "eps": 136.3
      },
      "h1fy26": {
        "revenue": 11448,
        "opCosts": 8608,
        "ebitda": 2840,
        "da": 411,
        "ebit": 2429,
        "finance": 0,
        "otherIncome": 1652,
        "oneOffs": 0,
        "pbt": 4081,
        "tax": 1028,
        "netProfit": 3053,
        "eps": 45.65
      },
      "h1fy27": {
        "revenue": 13128,
        "opCosts": 9862,
        "ebitda": 3266,
        "da": 562,
        "ebit": 2704,
        "finance": 0,
        "otherIncome": 1997,
        "oneOffs": 0,
        "pbt": 4700,
        "tax": 1174,
        "netProfit": 3526,
        "eps": 52.71
      }
    },
    "sources": {
      "transcriptLabel": "FY26/FY27 outlook concall (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=344500e7-2fff-4cc6-a792-c4693e0340f6.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c9bf7532-45d1-4a0b-b9ca-8d4d0769b65c.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/1274307/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/3acba06e-38a8-4dd8-8524-1875087acd5b.pdf",
      "screenerUrl": "https://www.screener.in/company/HAL/consolidated/",
      "irUrl": "https://hal-india.co.in/investors"
    },
    "concallIndex": {
      "congrats": 5,
      "count": 14,
      "tone": "Constructive",
      "takeaways": {
        "positive": [
          "Order book climbed to ₹2,54,538 Cr (7.3× TTM sales) with H1 sales up +14.7% YoY.",
          "First batch of GE F404 engines received and flying on Tejas Mk1A test jets."
        ],
        "negative": [
          "GE F404 engine delivery timeline remains the single biggest swing factor for FY27 targets."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 6,
        "level": "Medium",
        "items": [
          {
            "topic": "GE engines",
            "pushback": "How many Tejas Mk1A jets are baked into FY27 guidance if GE slips again?",
            "defence": "6 engines received; GE committed 15–20 more, with RoH & ALH buffering revenue.",
            "verdict": "Watch",
            "status": "watch"
          }
        ]
      }
    },
    "compareWith": [
      "bharat-electronics",
      "solar-industries"
    ]
  },
  {
    "slug": "bharat-electronics",
    "name": "Bharat Electronics",
    "ticker": "BEL",
    "bseCode": "500049",
    "sector": "Defence Electronics",
    "oneLiner": "India's premier defence electronics PSU supplying radars, missile systems, and electronic warfare suites.",
    "themes": [
      "large-cap",
      "order-giants",
      "ai-power"
    ],
    "featured": true,
    "price": 405.2,
    "priceDate": "2026-12-08",
    "marketCapCr": 298568,
    "sharesCr": 736.84,
    "ownerShareRatio": 1,
    "fundamentals": {
      "rocePct": 36.4,
      "roePct": 27.5,
      "debtToEquity": 0,
      "promoterPct": 51.14,
      "promoter1YChange": 0,
      "pledgePct": 0,
      "fiiPct": 16.99,
      "diiPct": 21.86,
      "high52W": 473,
      "low52W": 355,
      "creditRating": "ICRA AAA / Stable"
    },
    "industryBenchmark": {
      "name": "Aerospace & Defence",
      "industryPe": 54,
      "industryGrowthCagr": "15–18%",
      "industryGrowthMid": 16.5,
      "note": "Indigenous defence electronics, radars & QRSAM air-defence cycle"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 68717,
      "asOf": "Oct 2026",
      "inflowNote": "FY27 inflow guide ₹55k+ Cr incl. QRSAM"
    },
    "priceHistory1Y": {
      "roc12mPct": 4.87,
      "roc6mPct": -1.88,
      "dma50": 390.02,
      "dma200": 412.66,
      "points": [
        [
          "2025-12-08",
          386.4
        ],
        [
          "2025-12-22",
          398.95
        ],
        [
          "2026-01-06",
          413.1
        ],
        [
          "2026-01-21",
          402.65
        ],
        [
          "2026-02-05",
          432.9
        ],
        [
          "2026-02-19",
          435.35
        ],
        [
          "2026-03-09",
          457.35
        ],
        [
          "2026-03-23",
          405.5
        ],
        [
          "2026-04-09",
          439.75
        ],
        [
          "2026-04-24",
          444.45
        ],
        [
          "2026-05-11",
          431.95
        ],
        [
          "2026-05-26",
          420.1
        ],
        [
          "2026-06-10",
          408.35
        ],
        [
          "2026-06-24",
          413.55
        ],
        [
          "2026-07-10",
          414.85
        ],
        [
          "2026-07-24",
          405
        ],
        [
          "2026-08-07",
          401
        ],
        [
          "2026-08-21",
          414
        ],
        [
          "2026-09-04",
          405.35
        ],
        [
          "2026-09-22",
          397.9
        ],
        [
          "2026-10-07",
          378.3
        ],
        [
          "2026-10-22",
          364.5
        ],
        [
          "2026-11-06",
          396
        ],
        [
          "2026-11-23",
          395.8
        ],
        [
          "2026-12-08",
          405.2
        ]
      ],
      "dma50Series": [
        412.73,
        409.42,
        407,
        406.5,
        409.44,
        415.94,
        428.59,
        435.4,
        436.67,
        439.66,
        438.77,
        432.4,
        427.75,
        426.49,
        418.93,
        414.01,
        408.35,
        408.51,
        407.04,
        403.57,
        399.51,
        395.79,
        388.39,
        386.55,
        390.02
      ],
      "dma200Series": [
        367.8,
        374.64,
        381.03,
        387.59,
        394.95,
        401.46,
        407.34,
        409.94,
        411.18,
        412.9,
        413.9,
        415.39,
        416.63,
        418.82,
        420.51,
        420.72,
        419.93,
        419.68,
        419.15,
        418.17,
        417.75,
        416.79,
        414.87,
        413.89,
        412.66
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "Debt-free (D/E 0.00)",
          "detail": "₹85 Cr borrowings vs ₹2.99L Cr market cap"
        },
        {
          "tag": "Strong H1 (+25.8% YoY)",
          "detail": "₹12,875 Cr H1 sales tracking ahead of 15%+ FY27 guide"
        },
        {
          "tag": "36.4% ROCE · 28% margin",
          "detail": "Consistent beat-or-meet guidance track record"
        }
      ],
      "red": [
        {
          "tag": "Cash flow trailed PAT",
          "detail": "FY26 CFO ₹1,541 Cr vs ₹6,062 Cr PAT on defence receivables"
        },
        {
          "tag": "QRSAM award slip",
          "detail": "₹30,000 Cr air-defence contract pushed across quarters"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 88,
      "reliabilityLabel": "High",
      "periods": [
        {
          "period": "FY24",
          "guided": "+15–17%",
          "actual": "+14.3%",
          "delta": "Met",
          "status": "met"
        },
        {
          "period": "FY25",
          "guided": "+15–17%",
          "actual": "+17.3%",
          "delta": "Beat +1.3%",
          "status": "beat"
        },
        {
          "period": "FY26",
          "guided": "+15%+",
          "actual": "+16.2%",
          "delta": "Beat +1.2%",
          "status": "beat"
        },
        {
          "period": "FY27E",
          "guided": "≥15% (~₹32.0k Cr)",
          "actual": "₹12,875 Cr H1",
          "delta": "40.2% done",
          "status": "progress",
          "progressPct": 40.2
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 43.2,
      "low": 18.6,
      "lowDate": "Feb 2022",
      "high": 61.1,
      "highDate": "Jul 2024",
      "sourceUrl": "https://www.screener.in/company/BEL/consolidated/#chart"
    },
    "guidance": {
      "status": "maintained",
      "statusLabel": "Maintained",
      "revenueDisplay": "15%+",
      "revenueNote": "~₹32,000 Cr+ FY27 · ~28% EBITDA margin",
      "shortDetail": "15%+ · ₹68.7k Cr OB",
      "detailLines": [
        "FY27: ≥15% (H1 +25.8%)",
        "EBITDA ~28% · ₹55k Cr inflows"
      ],
      "lines": [
        {
          "label": "Range",
          "value": "15%+"
        },
        {
          "label": "EBITDA",
          "value": "~28%"
        },
        {
          "label": "Inflows",
          "value": "₹55k+ Cr"
        }
      ],
      "sortGrowthPct": 16,
      "callLabel": "Q2 FY27 call · 3 Nov 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ae1ae7ce-d870-47a4-900c-c087a6e84e65.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 16,
          "basis": "guided",
          "note": "Conservative floor above ≥15% FY27 revenue guidance (H1 +25.8%)"
        },
        {
          "year": "FY28E",
          "rate": 15,
          "basis": "carried",
          "note": "Sustained radar, naval & QRSAM execution"
        },
        {
          "year": "FY29E",
          "rate": 15,
          "basis": "carried",
          "note": "Multi-year defence electronics compounding"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 28,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "~28% EBITDA margin guidance reaffirmed on Q2 FY27 call",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": "≥15% YoY",
          "detail": "H1 already +25.8% YoY; upside buffer likely"
        },
        {
          "label": "EBITDA margin",
          "value": "~28%",
          "detail": "Reaffirmed full-year average around 28%+"
        },
        {
          "label": "Order inflows",
          "value": "₹55,000+ Cr",
          "detail": "₹25k Cr base + QRSAM (~₹30k Cr) & NGC"
        }
      ]
    },
    "whatChanged": {
      "headline": "H1 sales surged +25.8% YoY while management kept a conservative 15%+ FY27 bar.",
      "summary": "Q2 FY27 net profit jumped ~20% YoY to ₹1,540 Cr on strong radar and electronic warfare deliveries; management stuck to 15%+ sales and 28% EBITDA guidance pending QRSAM award timing.",
      "catalysts": [
        "H1 FY27 revenue ₹12,875 Cr (+25.8% YoY) puts full-year 15%+ floor well within reach.",
        "₹68,717 Cr backlog (2.3× TTM sales) with QRSAM (~₹30k Cr) in final stages.",
        "High 36.4% ROCE and zero-debt balance sheet."
      ],
      "watchouts": [
        "FY26 CFO dipped to ₹1,541 Cr on defence working-capital stretch.",
        "QRSAM order finalization has slipped across multiple quarters."
      ]
    },
    "trackRecord": {
      "fy26Projected": "+15%+ (~₹27,330 Cr)",
      "fy26Delivered": "₹27,610 Cr (+16.2% YoY)",
      "fy26Verdict": "Beat",
      "fy26Note": "Delivered 16.2% growth with 29.2% EBITDA margin, beating 15% floor.",
      "fy27TargetMidCr": 32028,
      "fy27TargetLabel": "~₹32,028 Cr (+16%)",
      "h1ActualCr": 12875,
      "h1Note": "40.2% done in H1 (vs ~37% typical H1 share)."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 14109
      },
      {
        "fy": "FY22",
        "sales": 15368
      },
      {
        "fy": "FY23",
        "sales": 17734
      },
      {
        "fy": "FY24",
        "sales": 20268
      },
      {
        "fy": "FY25",
        "sales": 23769
      },
      {
        "fy": "FY26",
        "sales": 27610
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 27610,
        "opCosts": 19557,
        "ebitda": 8053,
        "da": 556,
        "ebit": 7497,
        "finance": 10,
        "otherIncome": 566,
        "oneOffs": 0,
        "pbt": 8053,
        "tax": 1991,
        "netProfit": 6062,
        "eps": 8.29
      },
      "h1fy26": {
        "revenue": 10232,
        "opCosts": 7292,
        "ebitda": 2940,
        "da": 247,
        "ebit": 2693,
        "finance": 3,
        "otherIncome": 317,
        "oneOffs": 0,
        "pbt": 3007,
        "tax": 751,
        "netProfit": 2256,
        "eps": 3.09
      },
      "h1fy27": {
        "revenue": 12875,
        "opCosts": 9446,
        "ebitda": 3429,
        "da": 332,
        "ebit": 3097,
        "finance": 4,
        "otherIncome": 357,
        "oneOffs": 0,
        "pbt": 3450,
        "tax": 855,
        "netProfit": 2595,
        "eps": 3.55
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ae1ae7ce-d870-47a4-900c-c087a6e84e65.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=db003c2f-e880-4afb-b01f-8f407cc35fa2.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/456/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/fe7510ea-01e4-4f93-99bd-b41007aebe1d.pdf",
      "screenerUrl": "https://www.screener.in/company/BEL/consolidated/",
      "irUrl": "https://bel-india.in/investors/"
    },
    "concallIndex": {
      "congrats": 3,
      "count": 32,
      "tone": "Constructive",
      "takeaways": {
        "positive": [
          "H1 FY27 revenue jumped +25.8% YoY to ₹12,875 Cr, tracking well ahead of 15%+ FY27 guide.",
          "Reaffirmed ₹55,000+ Cr FY27 inflow target incl. QRSAM."
        ],
        "negative": [
          "₹30,000 Cr QRSAM mega-order continues facing government approval delays."
        ],
        "neutral": [
          "Kept conservative official floor at 15%+ sales growth and ~28% EBITDA margin."
        ]
      },
      "skepticism": {
        "score": 4,
        "level": "Low",
        "items": [
          {
            "topic": "QRSAM delay",
            "pushback": "QRSAM has slipped multiple times — will it really close in FY27?",
            "defence": "Technical steps done; confident of booking within the fiscal year.",
            "verdict": "Watch",
            "status": "watch"
          }
        ]
      }
    },
    "compareWith": [
      "hindustan-aeronautics",
      "solar-industries"
    ]
  },
  {
    "slug": "larsen-and-toubro",
    "name": "Larsen & Toubro",
    "ticker": "LT",
    "bseCode": "500510",
    "sector": "Infrastructure & EPC",
    "oneLiner": "India's largest engineering, infrastructure, energy EPC, and defence conglomerate with an ₹8.54L Cr backlog.",
    "themes": [
      "large-cap",
      "order-giants",
      "below-median"
    ],
    "featured": true,
    "price": 4161.8,
    "priceDate": "2026-12-08",
    "marketCapCr": 572244,
    "sharesCr": 137.5,
    "ownerShareRatio": 0.848,
    "fundamentals": {
      "rocePct": 14.6,
      "roePct": 15.9,
      "debtToEquity": 1.24,
      "promoterPct": 0,
      "promoter1YChange": 0,
      "pledgePct": 0,
      "fiiPct": 19.22,
      "diiPct": 42.85,
      "high52W": 4440,
      "low52W": 3288,
      "creditRating": "CRISIL AAA / Stable"
    },
    "industryBenchmark": {
      "name": "Construction & Engineering",
      "industryPe": 31.5,
      "industryGrowthCagr": "11–13%",
      "industryGrowthMid": 12,
      "note": "India public capex + Middle East renewables & hydrocarbon EPC"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 853514,
      "asOf": "Sep 2026",
      "inflowNote": "Q2 inflows ₹1.48L Cr (+28% YoY)"
    },
    "priceHistory1Y": {
      "roc12mPct": 4.13,
      "roc6mPct": 7.39,
      "dma50": 3919.23,
      "dma200": 3953.17,
      "points": [
        [
          "2025-12-08",
          3996.7
        ],
        [
          "2025-12-22",
          4072.4
        ],
        [
          "2026-01-06",
          4140.6
        ],
        [
          "2026-01-21",
          3766.5
        ],
        [
          "2026-02-05",
          4063.3
        ],
        [
          "2026-02-19",
          4280.5
        ],
        [
          "2026-03-09",
          3842.1
        ],
        [
          "2026-03-23",
          3342.4
        ],
        [
          "2026-04-09",
          3896.2
        ],
        [
          "2026-04-24",
          4014.3
        ],
        [
          "2026-05-11",
          3940.2
        ],
        [
          "2026-05-26",
          4037.8
        ],
        [
          "2026-06-10",
          3917.5
        ],
        [
          "2026-06-24",
          4181.7
        ],
        [
          "2026-07-10",
          3945.8
        ],
        [
          "2026-07-24",
          3785.6
        ],
        [
          "2026-08-07",
          4056
        ],
        [
          "2026-08-21",
          4093
        ],
        [
          "2026-09-04",
          3964.1
        ],
        [
          "2026-09-22",
          3866.4
        ],
        [
          "2026-10-07",
          3701.5
        ],
        [
          "2026-10-22",
          3638.3
        ],
        [
          "2026-11-06",
          4117.7
        ],
        [
          "2026-11-23",
          4099.9
        ],
        [
          "2026-12-08",
          4161.8
        ]
      ],
      "dma50Series": [
        3906.44,
        3973.88,
        4024.21,
        4018.93,
        3999.22,
        4032.18,
        4054.66,
        3948.73,
        3909.68,
        3930.74,
        3891.18,
        3853.2,
        3939.83,
        4023.55,
        4021.69,
        3986.65,
        3987.91,
        4010.69,
        3980.16,
        3954.8,
        3949.71,
        3880.87,
        3835.71,
        3869.18,
        3919.23
      ],
      "dma200Series": [
        3591.38,
        3631.68,
        3675.91,
        3704.14,
        3739.15,
        3783.38,
        3817.91,
        3814.59,
        3816.7,
        3837,
        3860.74,
        3884.57,
        3900.59,
        3928.01,
        3953.82,
        3961.26,
        3971.96,
        3979.47,
        3983.13,
        3975.62,
        3963.91,
        3943.49,
        3932.69,
        3949.96,
        3953.17
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "₹8.54L Cr record backlog",
          "detail": "2.8× TTM sales (+28% YoY) · ~33 months of execution visibility"
        },
        {
          "tag": "Strong cash flow",
          "detail": "FY26 CFO rebounded to ₹16,741 Cr (vs ₹9,151 Cr FY25)"
        },
        {
          "tag": "Below 5Y median P/E",
          "detail": "32.0× TTM P/E vs 32.5× 5-year median"
        }
      ],
      "red": [
        {
          "tag": "High consolidated debt",
          "detail": "D/E 1.24 (₹1.40L Cr borrowings, largely L&T Finance & Hyderabad Metro)"
        },
        {
          "tag": "Core EPC margin drag",
          "detail": "Raw-material cost swings weighing on PP&M margins (~7.8% target)"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 82,
      "reliabilityLabel": "High",
      "periods": [
        {
          "period": "FY24",
          "guided": "+12–15%",
          "actual": "+20.6%",
          "delta": "Beat +7.1%",
          "status": "beat"
        },
        {
          "period": "FY25",
          "guided": "+15%",
          "actual": "+15.7%",
          "delta": "Beat +0.7%",
          "status": "beat"
        },
        {
          "period": "FY26",
          "guided": "+15%",
          "actual": "+11.8%",
          "delta": "Missed -3.2%",
          "status": "miss"
        },
        {
          "period": "FY27E",
          "guided": "+10–12% (₹3.17L Cr)",
          "actual": "₹1.47L Cr H1",
          "delta": "46.2% done",
          "status": "progress",
          "progressPct": 46.2
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 32.5,
      "low": 24.3,
      "lowDate": "Jun 2022",
      "high": 41.5,
      "highDate": "Jun 2024",
      "sourceUrl": "https://www.screener.in/company/LT/consolidated/#chart"
    },
    "guidance": {
      "status": "maintained",
      "statusLabel": "Maintained",
      "revenueDisplay": "10–12%",
      "revenueNote": "~₹3.17L Cr FY27 · ₹8.54L Cr backlog",
      "shortDetail": "10–12% · ₹8.54L Cr OB",
      "detailLines": [
        "FY27: +10–12% rev & inflows",
        "Backlog ₹8.54L Cr (2.8×)"
      ],
      "lines": [
        {
          "label": "Range",
          "value": "10–12%"
        },
        {
          "label": "Order Book",
          "value": "₹8.54L Cr"
        },
        {
          "label": "Core Margin",
          "value": "~7.8%"
        }
      ],
      "sortGrowthPct": 11,
      "callLabel": "Q2 FY27 call · 27 Oct 2026",
      "callUrl": "https://investors.larsentoubro.com/",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 11,
          "basis": "guided",
          "note": "Midpoint of 10–12% FY27 revenue growth guidance"
        },
        {
          "year": "FY28E",
          "rate": 11,
          "basis": "carried",
          "note": "Backed by ₹8.54L Cr order book (33 months visibility)"
        },
        {
          "year": "FY29E",
          "rate": 11,
          "basis": "carried",
          "note": "Steady compounding across EPC, IT & energy"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 12.7,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "Consolidated FY26 EBITDA margin (12.7%) held; core PP&M guided ~7.8%",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": "+10–12%",
          "detail": "H1 already +11.4% YoY at ₹1.47L Cr"
        },
        {
          "label": "Order inflows",
          "value": "+10–12%",
          "detail": "Q2 hit record ₹1.48L Cr (+28% YoY)"
        },
        {
          "label": "PP&M margin",
          "value": "~7.8%",
          "detail": "Core engineering margin; consolidated ~12.7%"
        }
      ]
    },
    "whatChanged": {
      "headline": "Order book surged +28% YoY to a record ₹8.54L Cr while reaffirming 10–12% FY27 growth.",
      "summary": "Q2 FY27 revenue climbed +16% YoY to ₹78,750 Cr with record quarterly inflows of ₹1.48L Cr across renewables, grids, and West Asia energy projects, though input costs capped margin expansion.",
      "catalysts": [
        "₹8,53,514 Cr order book equals 2.8× TTM sales (~33 months of work).",
        "Q2 inflows jumped +28% YoY to ₹1.48L Cr, running well ahead of 10–12% annual guidance.",
        "Trading slightly below its 5-year median P/E (32.0× vs 32.5×)."
      ],
      "watchouts": [
        "Core PP&M EBITDA margins remain tight (~7.8%) amid commodity swings.",
        "Heavy international order exposure in Middle East energy/infra."
      ]
    },
    "trackRecord": {
      "fy26Projected": "+15% (~₹2.94L Cr)",
      "fy26Delivered": "₹2,85,874 Cr (+11.8% YoY)",
      "fy26Verdict": "Miss",
      "fy26Note": "Domestic water/infra billing delays trimmed FY26 below 15% target.",
      "fy27TargetMidCr": 317320,
      "fy27TargetLabel": "~₹3.17L Cr (+11%)",
      "h1ActualCr": 146692,
      "h1Note": "46.2% done in H1; right on track for 10–12% full-year guide."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 135979
      },
      {
        "fy": "FY22",
        "sales": 156521
      },
      {
        "fy": "FY23",
        "sales": 183341
      },
      {
        "fy": "FY24",
        "sales": 221113
      },
      {
        "fy": "FY25",
        "sales": 255734
      },
      {
        "fy": "FY26",
        "sales": 285874
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 285874,
        "opCosts": 249529,
        "ebitda": 36345,
        "da": 4365,
        "ebit": 31980,
        "finance": 10056,
        "otherIncome": 4052,
        "oneOffs": 0,
        "pbt": 25976,
        "tax": 7022,
        "netProfit": 18954,
        "eps": 116.92
      },
      "h1fy26": {
        "revenue": 131663,
        "opCosts": 115126,
        "ebitda": 16537,
        "da": 2125,
        "ebit": 14412,
        "finance": 4958,
        "otherIncome": 2741,
        "oneOffs": 0,
        "pbt": 12196,
        "tax": 3200,
        "netProfit": 8996,
        "eps": 54.84
      },
      "h1fy27": {
        "revenue": 146692,
        "opCosts": 129729,
        "ebitda": 16963,
        "da": 2069,
        "ebit": 14894,
        "finance": 5013,
        "otherIncome": 4683,
        "oneOffs": 0,
        "pbt": 14563,
        "tax": 3626,
        "netProfit": 10937,
        "eps": 67.78
      }
    },
    "sources": {
      "transcriptLabel": "Investor relations & transcripts",
      "transcriptUrl": "https://investors.larsentoubro.com/",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4c027e30-6b95-4915-9843-bd4e4c437bb1.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/1870/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/825f9859-e7f2-4e90-8583-01a38850f795.pdf",
      "screenerUrl": "https://www.screener.in/company/LT/consolidated/",
      "irUrl": "https://investors.larsentoubro.com/"
    },
    "concallIndex": {
      "count": 28,
      "tone": "Constructive",
      "takeaways": {
        "positive": [
          "Record Q2 inflows of ₹1.48L Cr (+28% YoY) pushed backlog to ₹8.54L Cr (2.8× TTM sales).",
          "Q2 consolidated revenue accelerated +16% YoY to ₹78,750 Cr."
        ],
        "negative": [
          "Raw-material cost swings continue to cap core PP&M EBITDA margins around 7.8%."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 5,
        "level": "Medium",
        "items": [
          {
            "topic": "Core margins",
            "pushback": "Why are PP&M margins still stuck near 7.8% despite record scale?",
            "defence": "Fixed-price input inflation and project mix weigh near term; newer wins carry better terms.",
            "verdict": "Watch",
            "status": "watch"
          }
        ]
      }
    },
    "compareWith": [
      "kec-international",
      "hindustan-aeronautics"
    ]
  },
  {
    "slug": "infosys",
    "name": "Infosys",
    "ticker": "INFY",
    "bseCode": "500209",
    "sector": "IT Services",
    "oneLiner": "Global IT services & AI transformation bellwether with $5.2B quarterly deal wins and 40% ROCE.",
    "themes": [
      "large-cap",
      "below-median"
    ],
    "featured": false,
    "price": 1218.1,
    "priceDate": "2026-12-08",
    "marketCapCr": 491088,
    "sharesCr": 403.16,
    "ownerShareRatio": 0.993,
    "fundamentals": {
      "rocePct": 40,
      "roePct": 31.9,
      "debtToEquity": 0.09,
      "promoterPct": 13.9,
      "promoter1YChange": -0.4,
      "pledgePct": 0,
      "fiiPct": 27.44,
      "diiPct": 42.66,
      "high52W": 1728,
      "low52W": 980,
      "creditRating": "CRISIL AAA / Stable"
    },
    "industryBenchmark": {
      "name": "IT Services & Consulting",
      "industryPe": 21.5,
      "industryGrowthCagr": "4–6%",
      "industryGrowthMid": 5,
      "note": "Enterprise AI transition vs sluggish discretionary tech budgets"
    },
    "orderBook": {
      "hasOrderBook": false,
      "amountCr": null,
      "asOf": "Sep 2026",
      "inflowNote": "$5.2B Q2 large-deal TCV (62% net-new)"
    },
    "priceHistory1Y": {
      "roc12mPct": -24.38,
      "roc6mPct": 2.57,
      "dma50": 1114.99,
      "dma200": 1159.14,
      "points": [
        [
          "2025-12-08",
          1610.8
        ],
        [
          "2025-12-22",
          1689.6
        ],
        [
          "2026-01-06",
          1612.2
        ],
        [
          "2026-01-21",
          1654.4
        ],
        [
          "2026-02-05",
          1520.2
        ],
        [
          "2026-02-19",
          1370.5
        ],
        [
          "2026-03-09",
          1315
        ],
        [
          "2026-03-23",
          1256.8
        ],
        [
          "2026-04-09",
          1331.6
        ],
        [
          "2026-04-24",
          1154.6
        ],
        [
          "2026-05-11",
          1177
        ],
        [
          "2026-05-26",
          1167.7
        ],
        [
          "2026-06-10",
          1145.3
        ],
        [
          "2026-06-24",
          1056.6
        ],
        [
          "2026-07-10",
          1068
        ],
        [
          "2026-07-24",
          1040.9
        ],
        [
          "2026-08-07",
          1175.1
        ],
        [
          "2026-08-21",
          1121
        ],
        [
          "2026-09-04",
          1130
        ],
        [
          "2026-09-22",
          1029.4
        ],
        [
          "2026-10-07",
          992
        ],
        [
          "2026-10-22",
          1153.35
        ],
        [
          "2026-11-06",
          1181.4
        ],
        [
          "2026-11-23",
          1103.4
        ],
        [
          "2026-12-08",
          1218.1
        ]
      ],
      "dma50Series": [
        1509.14,
        1538.9,
        1568.62,
        1598.89,
        1619.57,
        1587.94,
        1517.77,
        1443.57,
        1376,
        1308.66,
        1261.22,
        1229.2,
        1216.74,
        1176.85,
        1129.28,
        1111.41,
        1109.18,
        1101.91,
        1110.2,
        1111.77,
        1099.39,
        1085.84,
        1088.1,
        1088.99,
        1114.99
      ],
      "dma200Series": [
        1547.99,
        1538.74,
        1537.36,
        1539.81,
        1549.95,
        1546.82,
        1532.59,
        1517.29,
        1502.05,
        1485.73,
        1463.59,
        1441.97,
        1429.45,
        1410,
        1385.22,
        1364.42,
        1347.84,
        1330.89,
        1312.49,
        1285.74,
        1256.53,
        1229.08,
        1203.87,
        1177.13,
        1159.14
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "Cash machine (115% CFO)",
          "detail": "FY26 CFO ₹33,986 Cr vs ₹29,474 Cr PAT · D/E 0.09"
        },
        {
          "tag": "40.0% ROCE · 31.9% ROE",
          "detail": "Best-in-class capital efficiency & high dividend payout"
        },
        {
          "tag": "Cheap vs 5Y P/E (15.9×)",
          "detail": "36% below 24.9× 5-year median · $5.2B Q2 large deals"
        }
      ],
      "red": [
        {
          "tag": "FY27 guidance cut",
          "detail": "Lowered to 1–2% CC growth amid weak discretionary spend"
        },
        {
          "tag": "Low promoter stake",
          "detail": "13.9% promoter holding (-0.4% YoY)"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 72,
      "reliabilityLabel": "Good",
      "periods": [
        {
          "period": "FY24",
          "guided": "+4–7% CC",
          "actual": "+1.4% CC",
          "delta": "Missed -4.1%",
          "status": "miss"
        },
        {
          "period": "FY25",
          "guided": "+1–3% CC",
          "actual": "+4.2% CC",
          "delta": "Beat +2.2%",
          "status": "beat"
        },
        {
          "period": "FY26",
          "guided": "+0–3% CC",
          "actual": "+3.5% CC",
          "delta": "Beat +2.0%",
          "status": "beat"
        },
        {
          "period": "FY27E",
          "guided": "+1–2% CC (cut)",
          "actual": "₹97,455 Cr H1",
          "delta": "53.7% done",
          "status": "progress",
          "progressPct": 53.7
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 24.9,
      "low": 13,
      "lowDate": "Sep 2026",
      "high": 38,
      "highDate": "Dec 2021",
      "sourceUrl": "https://www.screener.in/company/INFY/consolidated/#chart"
    },
    "guidance": {
      "status": "cut",
      "statusLabel": "Guidance cut",
      "revenueDisplay": "1–2% CC",
      "revenueNote": "Cut to 1–2% CC · 20–22% EBIT margin",
      "shortDetail": "1–2% CC (cut) · $5.2B TCV",
      "detailLines": [
        "FY27: 1–2% CC (cut)",
        "EBIT 20–22% · $5.2B deals"
      ],
      "lines": [
        {
          "label": "FY27 CC",
          "value": "1–2%"
        },
        {
          "label": "EBIT Margin",
          "value": "20–22%"
        },
        {
          "label": "Q2 TCV",
          "value": "$5.2B"
        }
      ],
      "sortGrowthPct": 1.5,
      "callLabel": "Q2 FY27 call · Oct 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7982fc61-7765-4981-ab3d-6aec36ba2137.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 1.5,
          "basis": "guided",
          "note": "Midpoint of cut 1–2% FY27 constant-currency guidance"
        },
        {
          "year": "FY28E",
          "rate": 4,
          "basis": "carried",
          "note": "Gradual lift as $2B+ mega-deal ramps (>1% FY28 boost)"
        },
        {
          "year": "FY29E",
          "rate": 5,
          "basis": "carried",
          "note": "Normalized enterprise AI & IT services pace"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 23.7,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "20–22% EBIT margin guidance (~23.7% EBITDA incl. D&A)",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": "1–2% CC",
          "detail": "Cut on soft discretionary tech & H2 furloughs"
        },
        {
          "label": "EBIT margin",
          "value": "20–22%",
          "detail": "Retained via offshore mix & GenAI productivity"
        },
        {
          "label": "Large deals",
          "value": "$5.2B Q2",
          "detail": "62% net-new incl. $2B+ 7-year mega deal"
        }
      ]
    },
    "whatChanged": {
      "headline": "Cut FY27 growth outlook to 1–2% CC even as large deal wins hit $5.2B and AI crossed 10.5% of sales.",
      "summary": "Q2 constant-currency growth stayed sluggish at +1.5% YoY, prompting a guidance trim, while trading at a steep 15.9× P/E discount (vs 24.9× 5Y median) with 115% cash conversion.",
      "catalysts": [
        "Booked $5.2B in Q2 large deals (62% net-new), including a $2B+ mega-contract.",
        "AI revenue surged +29% QoQ to 10.5% of total revenue.",
        "Deep valuation discount at 15.9× P/E (36% below 5Y median) with 40% ROCE."
      ],
      "watchouts": [
        "FY27 revenue guidance cut to 1–2% CC — slowest pace in years.",
        "Higher offshore mix and walking away from low-margin deals trimmed near-term revenue ~1.8–2%."
      ]
    },
    "trackRecord": {
      "fy26Projected": "+0–3% CC",
      "fy26Delivered": "₹1,78,650 Cr (+9.6% INR / +3.5% CC)",
      "fy26Verdict": "Beat",
      "fy26Note": "Beat initial conservative FY26 CC band, aided by FX tailwinds.",
      "fy27TargetMidCr": 181330,
      "fy27TargetLabel": "+1–2% CC (~₹1.81L Cr base)",
      "h1ActualCr": 97455,
      "h1Note": "H1 INR sales ₹97,455 Cr (+12.3% INR on FX; +1.5% USD CC)."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 100472
      },
      {
        "fy": "FY22",
        "sales": 121641
      },
      {
        "fy": "FY23",
        "sales": 146767
      },
      {
        "fy": "FY24",
        "sales": 153670
      },
      {
        "fy": "FY25",
        "sales": 162990
      },
      {
        "fy": "FY26",
        "sales": 178650
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 178650,
        "opCosts": 136370,
        "ebitda": 42280,
        "da": 4902,
        "ebit": 37378,
        "finance": 416,
        "otherIncome": 3033,
        "oneOffs": 0,
        "pbt": 39995,
        "tax": 10521,
        "netProfit": 29474,
        "eps": 72.59
      },
      "h1fy26": {
        "revenue": 86769,
        "opCosts": 66291,
        "ebitda": 20478,
        "da": 2322,
        "ebit": 18156,
        "finance": 211,
        "otherIncome": 2024,
        "oneOffs": 0,
        "pbt": 19969,
        "tax": 5670,
        "netProfit": 14299,
        "eps": 34.39
      },
      "h1fy27": {
        "revenue": 97455,
        "opCosts": 74357,
        "ebitda": 23098,
        "da": 2605,
        "ebit": 20493,
        "finance": 234,
        "otherIncome": 1832,
        "oneOffs": 0,
        "pbt": 22091,
        "tax": 6478,
        "netProfit": 15613,
        "eps": 38.43
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7982fc61-7765-4981-ab3d-6aec36ba2137.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=048f2a46-2734-4c94-be94-07b0c483aaab.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/1489/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/19dd605c-2b6b-4084-8dca-9d578a3eb7a0.pdf",
      "screenerUrl": "https://www.screener.in/company/INFY/consolidated/",
      "irUrl": "https://www.infosys.com/investors.html"
    },
    "concallIndex": {
      "congrats": 1,
      "count": 46,
      "tone": "Cautious",
      "takeaways": {
        "positive": [
          "Large-deal TCV surged to $5.2B (incl. $2B+ mega-deal) and AI revenue jumped +29% QoQ to 10.5% of sales."
        ],
        "negative": [
          "Cut full-year FY27 revenue guidance down to 1–2% CC on weak discretionary tech spend.",
          "Offshore mix shift and H2 furloughs are weighing on near-term revenue conversion."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 7,
        "level": "High",
        "items": [
          {
            "topic": "Guidance cut",
            "pushback": "Why cut FY27 to 1–2% CC when Q2 large deals hit $5.2B?",
            "defence": "Mega-deals ramp in FY28 while H2 furloughs & offshore shifts hurt near-term billing.",
            "verdict": "Unresolved",
            "status": "risk"
          },
          {
            "topic": "AI cannibalization",
            "pushback": "Is GenAI shrinking legacy renewal pricing faster than new AI wins grow?",
            "defence": "AI revenue rose +29% QoQ to 10.5% of sales, offsetting legacy compression.",
            "verdict": "Watch",
            "status": "watch"
          }
        ]
      }
    },
    "compareWith": [
      "tcs",
      "larsen-and-toubro"
    ]
  },
  {
    "slug": "solar-industries",
    "name": "Solar Industries India",
    "ticker": "SOLARINDS",
    "bseCode": "532725",
    "sector": "Defence & Explosives",
    "oneLiner": "Global industrial explosives leader rapidly scaling into high-margin defence ammunition, rockets & drones.",
    "themes": [
      "large-cap",
      "raised",
      "order-giants",
      "ai-power"
    ],
    "featured": true,
    "price": 20085,
    "priceDate": "2026-12-08",
    "marketCapCr": 181355,
    "sharesCr": 9.03,
    "ownerShareRatio": 0.964,
    "fundamentals": {
      "rocePct": 38.1,
      "roePct": 32.6,
      "debtToEquity": 0.23,
      "promoterPct": 73.15,
      "promoter1YChange": 0,
      "pledgePct": 0,
      "fiiPct": 6.13,
      "diiPct": 13.55,
      "high52W": 22700,
      "low52W": 11646,
      "creditRating": "CRISIL AA+ / Stable"
    },
    "industryBenchmark": {
      "name": "Defence & Specialty Chemicals",
      "industryPe": 62,
      "industryGrowthCagr": "18–22%",
      "industryGrowthMid": 20,
      "note": "Private-sector ammunition exports & domestic Pinaka/loitering munition ramp"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 20178,
      "asOf": "Sep 2026",
      "inflowNote": "₹17,568 Cr defence (87% of backlog)"
    },
    "priceHistory1Y": {
      "roc12mPct": 61.51,
      "roc6mPct": 10.88,
      "dma50": 19378.12,
      "dma200": 17631.29,
      "points": [
        [
          "2025-12-08",
          12436
        ],
        [
          "2025-12-22",
          12620
        ],
        [
          "2026-01-06",
          12856
        ],
        [
          "2026-01-21",
          12539
        ],
        [
          "2026-02-06",
          12999
        ],
        [
          "2026-02-20",
          13296
        ],
        [
          "2026-03-09",
          14977
        ],
        [
          "2026-03-23",
          12430
        ],
        [
          "2026-04-09",
          13928
        ],
        [
          "2026-04-27",
          15259
        ],
        [
          "2026-05-12",
          15585
        ],
        [
          "2026-05-26",
          18479
        ],
        [
          "2026-06-10",
          17697
        ],
        [
          "2026-06-24",
          17864
        ],
        [
          "2026-07-09",
          17380
        ],
        [
          "2026-07-23",
          18621
        ],
        [
          "2026-08-07",
          18650
        ],
        [
          "2026-08-21",
          19900
        ],
        [
          "2026-09-04",
          21445
        ],
        [
          "2026-09-21",
          19265
        ],
        [
          "2026-10-06",
          20071
        ],
        [
          "2026-10-22",
          19010
        ],
        [
          "2026-11-05",
          18520
        ],
        [
          "2026-11-20",
          18710
        ],
        [
          "2026-12-08",
          20085
        ]
      ],
      "dma50Series": [
        13715.36,
        13385.3,
        13059.42,
        12893.96,
        12787,
        12844.1,
        13217.78,
        13485.76,
        13507.78,
        13873.18,
        14351.36,
        15060.6,
        15994.5,
        16886.36,
        17510.02,
        18077.56,
        18210.58,
        18508.74,
        19068,
        19538.68,
        19733.02,
        20039.8,
        19908.08,
        19554.9,
        19378.12
      ],
      "dma200Series": [
        13699.01,
        13870.05,
        14012.39,
        14122.74,
        14222.6,
        14232.58,
        14257.97,
        14161.27,
        13970.33,
        13851.03,
        13833.55,
        13983.97,
        14167.32,
        14322.94,
        14529.5,
        14737.32,
        14987.73,
        15268.06,
        15602.88,
        15951.28,
        16286.26,
        16706.89,
        17023.94,
        17324.81,
        17631.29
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "Explosive H1 (+69.7% YoY)",
          "detail": "₹7,187 Cr H1 puts company ahead of ₹14,000 Cr FY27 target"
        },
        {
          "tag": "₹20,178 Cr backlog",
          "detail": "87% high-margin defence orders · >29% EBITDA margin"
        },
        {
          "tag": "38.1% ROCE · 73% promoter",
          "detail": "ROE 32.6% · 0% promoter pledge"
        }
      ],
      "red": [
        {
          "tag": "Cash flow lagged PAT",
          "detail": "FY26 CFO dipped to ₹621 Cr vs ₹1,737 Cr PAT on working capital"
        },
        {
          "tag": "Rising borrowings",
          "detail": "Debt climbed ₹975 Cr → ₹1,788 Cr to fund defence capex"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 78,
      "reliabilityLabel": "Good",
      "periods": [
        {
          "period": "FY24",
          "guided": "+15–20%",
          "actual": "-12.3%",
          "delta": "Missed (AN prices)",
          "status": "miss"
        },
        {
          "period": "FY25",
          "guided": "+20–25%",
          "actual": "+24.2%",
          "delta": "Met",
          "status": "met"
        },
        {
          "period": "FY26",
          "guided": "+25–30%",
          "actual": "+30.5%",
          "delta": "Beat +3.0%",
          "status": "beat"
        },
        {
          "period": "FY27E",
          "guided": ">₹14,000 Cr (raised)",
          "actual": "₹7,187 Cr H1",
          "delta": "51.3% done",
          "status": "progress",
          "progressPct": 51.3
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 81.6,
      "low": 42.2,
      "lowDate": "Jul 2023",
      "high": 130.8,
      "highDate": "Jun 2025",
      "sourceUrl": "https://www.screener.in/company/SOLARINDS/consolidated/#chart"
    },
    "guidance": {
      "status": "raised",
      "statusLabel": "Guidance raised",
      "revenueDisplay": "45%+",
      "revenueNote": "Tracking above ₹14,000 Cr FY27 · >29% EBITDA",
      "shortDetail": "45%+ · >₹14k Cr FY27",
      "detailLines": [
        "FY27: >₹14,000 Cr (+45%+)",
        "Defence >₹4.5k Cr · 29%+ EBITDA"
      ],
      "lines": [
        {
          "label": "FY27 Guide",
          "value": ">₹14,000 Cr"
        },
        {
          "label": "Defence",
          "value": ">₹4,500 Cr"
        },
        {
          "label": "EBITDA",
          "value": ">29%"
        }
      ],
      "sortGrowthPct": 47.4,
      "callLabel": "Q2 FY27 call · 4 Nov 2026",
      "callUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f0c8af66-1e5c-4b88-a0c2-dd7de85f1e61.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 47.4,
          "basis": "guided",
          "note": "Management expects to surpass ₹14,000 Cr FY27 target (~₹14,500 Cr)"
        },
        {
          "year": "FY28E",
          "rate": 28,
          "basis": "carried",
          "note": "Moderated multi-year defence backlog conversion"
        },
        {
          "year": "FY29E",
          "rate": 25,
          "basis": "carried",
          "note": "Continued export & Pinaka ammunition scaling"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 29.5,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "Management expects full-year FY27 EBITDA margin to exceed 29%",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": ">₹14,000 Cr",
          "detail": "H1 already ₹7,187 Cr (+69.7% YoY)"
        },
        {
          "label": "Defence sales",
          "value": ">₹4,500 Cr",
          "detail": "₹17,568 Cr defence backlog (export-led)"
        },
        {
          "label": "EBITDA margin",
          "value": ">29%",
          "detail": "Up from 27.6% FY26 on defence mix"
        }
      ]
    },
    "whatChanged": {
      "headline": "H1 revenue exploded +69.7% YoY — management now expects to beat its ₹14,000 Cr FY27 target.",
      "summary": "Q2 FY27 revenue jumped +69% YoY to ₹3,519 Cr and PAT surged ~80% on international ammunition deliveries, pushing the order book past ₹20,178 Cr (87% defence).",
      "catalysts": [
        "Management explicitly confirmed on the Q2 call it expects to cross ₹14,000 Cr total and ₹4,500 Cr defence revenue.",
        "6 analysts congratulated management on the Q2 FY27 call (Congrats Index: 6).",
        "Trading slightly below its 5-year median P/E (80.3× vs 81.6×)."
      ],
      "watchouts": [
        "FY26 operating cash flow fell to ₹621 Cr vs ₹1,737 Cr PAT as working capital expanded.",
        "80× P/E demands flawless execution on international defence deliveries."
      ]
    },
    "trackRecord": {
      "fy26Projected": "+25–30% (~₹9,600 Cr)",
      "fy26Delivered": "₹9,838 Cr (+30.5% YoY)",
      "fy26Verdict": "Beat",
      "fy26Note": "Beat FY26 top-end growth as defence shipments scaled sharply.",
      "fy27TargetMidCr": 14000,
      "fy27TargetLabel": ">₹14,000 Cr",
      "h1ActualCr": 7187,
      "h1Note": "51.3% of original ₹14,000 Cr target already booked in H1."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 2516
      },
      {
        "fy": "FY22",
        "sales": 3948
      },
      {
        "fy": "FY23",
        "sales": 6918
      },
      {
        "fy": "FY24",
        "sales": 6070
      },
      {
        "fy": "FY25",
        "sales": 7540
      },
      {
        "fy": "FY26",
        "sales": 9838
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 9838,
        "opCosts": 7121,
        "ebitda": 2717,
        "da": 251,
        "ebit": 2466,
        "finance": 134,
        "otherIncome": 33,
        "oneOffs": 0,
        "pbt": 2365,
        "tax": 628,
        "netProfit": 1737,
        "eps": 185.38
      },
      "h1fy26": {
        "revenue": 4236,
        "opCosts": 3149,
        "ebitda": 1087,
        "da": 117,
        "ebit": 970,
        "finance": 58,
        "otherIncome": 58,
        "oneOffs": 0,
        "pbt": 971,
        "tax": 257,
        "netProfit": 714,
        "eps": 75.55
      },
      "h1fy27": {
        "revenue": 7187,
        "opCosts": 5167,
        "ebitda": 2020,
        "da": 168,
        "ebit": 1852,
        "finance": 96,
        "otherIncome": 32,
        "oneOffs": 0,
        "pbt": 1788,
        "tax": 472,
        "netProfit": 1316,
        "eps": 140.3
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript (BSE)",
      "transcriptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f0c8af66-1e5c-4b88-a0c2-dd7de85f1e61.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=dc3432c8-2b79-4448-8c64-81193b2872d1.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/3115/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/83d2a209-44e0-4b21-8585-4905541a7832.pdf",
      "screenerUrl": "https://www.screener.in/company/SOLARINDS/consolidated/",
      "irUrl": "https://solargroup.com/investors/"
    },
    "concallIndex": {
      "congrats": 6,
      "count": 38,
      "tone": "Bullish",
      "takeaways": {
        "positive": [
          "Management expects to surpass both ₹14,000 Cr total and ₹4,500 Cr defence FY27 targets (Q2 +69% YoY).",
          "Order book crossed ₹20,178 Cr, with 87% (₹17,568 Cr) in high-margin defence."
        ],
        "negative": [
          "Higher working capital and defence capex pushed borrowings up to ₹1,788 Cr."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 3,
        "level": "Low",
        "items": [
          {
            "topic": "FY28–29 visibility",
            "pushback": "What defence revenue scale should we expect in FY28 and FY29?",
            "defence": "Will share formal FY28–29 clarity only after FY27 results; ₹17.6k Cr defence backlog underpins growth.",
            "verdict": "Watch",
            "status": "watch"
          }
        ]
      }
    },
    "compareWith": [
      "hindustan-aeronautics",
      "bharat-electronics"
    ]
  },
  {
    "slug": "apollo-hospitals",
    "name": "Apollo Hospitals Enterprise",
    "ticker": "APOLLOHOSP",
    "bseCode": "508869",
    "sector": "Healthcare & Hospitals",
    "oneLiner": "India's largest integrated hospital, diagnostics, and omnichannel pharmacy network (Apollo 24/7).",
    "themes": [
      "large-cap",
      "below-median"
    ],
    "featured": false,
    "price": 9303,
    "priceDate": "2026-12-08",
    "marketCapCr": 134165,
    "sharesCr": 14.42,
    "ownerShareRatio": 0.972,
    "fundamentals": {
      "rocePct": 17.4,
      "roePct": 21.5,
      "debtToEquity": 0.77,
      "promoterPct": 28.02,
      "promoter1YChange": 0,
      "pledgePct": 0,
      "fiiPct": 43.19,
      "diiPct": 22.07,
      "high52W": 9412,
      "low52W": 6696,
      "creditRating": "CRISIL AA+ / Stable"
    },
    "industryBenchmark": {
      "name": "Hospitals & Healthcare",
      "industryPe": 58,
      "industryGrowthCagr": "14–16%",
      "industryGrowthMid": 15,
      "note": "Structural hospital bed expansion, rising ARPOB & digital health profitability"
    },
    "orderBook": {
      "hasOrderBook": false,
      "amountCr": null,
      "asOf": "Sep 2026",
      "inflowNote": "5,800+ bed expansion pipeline"
    },
    "priceHistory1Y": {
      "roc12mPct": 31.1,
      "roc6mPct": 11.3,
      "dma50": 8473.96,
      "dma200": 8318.8,
      "points": [
        [
          "2025-12-08",
          7096
        ],
        [
          "2025-12-22",
          7054
        ],
        [
          "2026-01-06",
          7348
        ],
        [
          "2026-01-21",
          6826.5
        ],
        [
          "2026-02-05",
          7122
        ],
        [
          "2026-02-19",
          7592.5
        ],
        [
          "2026-03-09",
          7779
        ],
        [
          "2026-03-23",
          7145
        ],
        [
          "2026-04-09",
          7481.5
        ],
        [
          "2026-04-24",
          7732.5
        ],
        [
          "2026-05-11",
          8082
        ],
        [
          "2026-05-26",
          8258.5
        ],
        [
          "2026-06-10",
          8488.5
        ],
        [
          "2026-06-24",
          8573.5
        ],
        [
          "2026-07-10",
          8841
        ],
        [
          "2026-07-24",
          8805.5
        ],
        [
          "2026-08-07",
          8945
        ],
        [
          "2026-08-21",
          8693
        ],
        [
          "2026-09-04",
          8650
        ],
        [
          "2026-09-22",
          8835.5
        ],
        [
          "2026-10-07",
          7917
        ],
        [
          "2026-10-22",
          7604.5
        ],
        [
          "2026-11-06",
          8446
        ],
        [
          "2026-11-23",
          9257
        ],
        [
          "2026-12-08",
          9303
        ]
      ],
      "dma50Series": [
        7573.65,
        7467.01,
        7320.82,
        7203.94,
        7105.99,
        7151.76,
        7306.27,
        7367.81,
        7425.43,
        7562.44,
        7624.76,
        7711.86,
        7880.22,
        8089.08,
        8323.83,
        8526.02,
        8673.89,
        8764.25,
        8822.31,
        8835.88,
        8748.92,
        8517.98,
        8401.71,
        8401.25,
        8473.96
      ],
      "dma200Series": [
        7203.91,
        7241.14,
        7288.32,
        7325.21,
        7328.85,
        7350.65,
        7395.01,
        7421.52,
        7444.14,
        7468.05,
        7487.85,
        7530.68,
        7577.47,
        7610.85,
        7661.93,
        7722.78,
        7786.68,
        7829.99,
        7887.9,
        7967.91,
        8034.22,
        8071.28,
        8125.44,
        8216.65,
        8318.8
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "Strong cash flow",
          "detail": "FY26 CFO ₹2,856 Cr > PAT ₹2,003 Cr (143% conversion)"
        },
        {
          "tag": "Apollo 24/7 cash-positive",
          "detail": "Digital health arm reached cash-positive milestone in Q2"
        },
        {
          "tag": "21% below 5Y median P/E",
          "detail": "59.7× P/E vs 76.0× 5Y median · +20.9% H1 revenue"
        }
      ],
      "red": [
        {
          "tag": "Elevated debt (D/E 0.77)",
          "detail": "₹8,149 Cr borrowings supporting multi-year hospital expansion"
        },
        {
          "tag": "New hospital margin drag",
          "detail": "Early ramp-up losses at newly commissioned Gurgaon/Hyderabad beds"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 86,
      "reliabilityLabel": "High",
      "periods": [
        {
          "period": "FY24",
          "guided": "+15–17%",
          "actual": "+14.7%",
          "delta": "Met",
          "status": "met"
        },
        {
          "period": "FY25",
          "guided": "+14–16%",
          "actual": "+14.4%",
          "delta": "Met",
          "status": "met"
        },
        {
          "period": "FY26",
          "guided": "+15–17%",
          "actual": "+15.8%",
          "delta": "Met",
          "status": "met"
        },
        {
          "period": "FY27E",
          "guided": "+18–20% (~₹30k Cr)",
          "actual": "₹14,547 Cr H1",
          "delta": "48.5% done",
          "status": "progress",
          "progressPct": 48.5
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 76,
      "low": 52.5,
      "lowDate": "Oct 2026",
      "high": 130.5,
      "highDate": "Feb 2024",
      "sourceUrl": "https://www.screener.in/company/APOLLOHOSP/consolidated/#chart"
    },
    "guidance": {
      "status": "maintained",
      "statusLabel": "Maintained",
      "revenueDisplay": "18–20%",
      "revenueNote": "~₹30,000 Cr FY27 · 5,800-bed expansion",
      "shortDetail": "18–20% · 24/7 cash-pos.",
      "detailLines": [
        "FY27: +18–20% (~₹30k Cr)",
        "Occupancy 73% · 24/7 +ve"
      ],
      "lines": [
        {
          "label": "Range",
          "value": "18–20%"
        },
        {
          "label": "H1 Growth",
          "value": "+20.9%"
        },
        {
          "label": "Occupancy",
          "value": "73%"
        }
      ],
      "sortGrowthPct": 19,
      "callLabel": "Q2 FY27 call · 5 Nov 2026",
      "callUrl": "https://www.apollohospitals.com/sites/default/files/2026-11/transcript-of-apollo-hospitals---q2-fy27-earnings-call.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 19,
          "basis": "guided",
          "note": "Midpoint of 18–20% FY27 revenue growth guidance"
        },
        {
          "year": "FY28E",
          "rate": 18,
          "basis": "carried",
          "note": "New hospital clusters + pharmacy & digital scaling"
        },
        {
          "year": "FY29E",
          "rate": 18,
          "basis": "carried",
          "note": "5,800+ bed capacity rollout through FY29"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 15.5,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "15.5% consolidated EBITDA margin as Apollo 24/7 turns cash-positive",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": "+18–20%",
          "detail": "H1 FY27 already +20.9% YoY (₹14,547 Cr)"
        },
        {
          "label": "Apollo 24/7",
          "value": "Cash positive",
          "detail": "Hit pre-ESOP operating cash milestone in Q2"
        },
        {
          "label": "Bed pipeline",
          "value": "5,800+ beds",
          "detail": "New Gurgaon & Hyderabad clusters ramping"
        }
      ]
    },
    "whatChanged": {
      "headline": "Q2 revenue grew +23% YoY and Apollo 24/7 finally turned cash-positive pre-ESOP.",
      "summary": "Hospital inpatient volumes rose +14% YoY with 73% occupancy and +32% YoY PAT growth to ₹630 Cr, while trading 21% below its 5-year median P/E (59.7× vs 76.0×).",
      "catalysts": [
        "Apollo 24/7 digital arm turned cash-positive, removing a multi-year profit overhang.",
        "H1 FY27 revenue up +20.9% YoY — tracking slightly ahead of 18–20% guidance.",
        "Strong 143% FY26 CFO/PAT conversion (₹2,856 Cr operating cash)."
      ],
      "watchouts": [
        "Newly commissioned hospital beds create near-term EBITDA drag during ramp-up.",
        "₹8,149 Cr consolidated borrowings (D/E 0.77) keep interest costs meaningful."
      ]
    },
    "trackRecord": {
      "fy26Projected": "+15–17% (~₹25,280 Cr)",
      "fy26Delivered": "₹25,228 Cr (+15.8% YoY)",
      "fy26Verdict": "Met",
      "fy26Note": "Consistent mid-teens compounding across hospitals and HealthCo.",
      "fy27TargetMidCr": 30021,
      "fy27TargetLabel": "~₹30,021 Cr (+19%)",
      "h1ActualCr": 14547,
      "h1Note": "48.5% reached in H1; tracking right on pace for 18–20% growth."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 10560
      },
      {
        "fy": "FY22",
        "sales": 14663
      },
      {
        "fy": "FY23",
        "sales": 16612
      },
      {
        "fy": "FY24",
        "sales": 19059
      },
      {
        "fy": "FY25",
        "sales": 21794
      },
      {
        "fy": "FY26",
        "sales": 25228
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 25228,
        "opCosts": 21449,
        "ebitda": 3779,
        "da": 876,
        "ebit": 2903,
        "finance": 450,
        "otherIncome": 207,
        "oneOffs": 0,
        "pbt": 2661,
        "tax": 658,
        "netProfit": 2003,
        "eps": 135.04
      },
      "h1fy26": {
        "revenue": 12031,
        "opCosts": 10255,
        "ebitda": 1776,
        "da": 420,
        "ebit": 1356,
        "finance": 207,
        "otherIncome": 108,
        "oneOffs": 0,
        "pbt": 1258,
        "tax": 323,
        "netProfit": 935,
        "eps": 63.29
      },
      "h1fy27": {
        "revenue": 14547,
        "opCosts": 12279,
        "ebitda": 2268,
        "da": 452,
        "ebit": 1816,
        "finance": 222,
        "otherIncome": 110,
        "oneOffs": 0,
        "pbt": 1703,
        "tax": 433,
        "netProfit": 1270,
        "eps": 84.2
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript",
      "transcriptUrl": "https://www.apollohospitals.com/sites/default/files/2026-11/transcript-of-apollo-hospitals---q2-fy27-earnings-call.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=07d2ef05-77bf-4d0c-91e5-420c92221f1e.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/218/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/f9b40997-8116-48ba-949a-ca2e7775e3c2.pdf",
      "screenerUrl": "https://www.screener.in/company/APOLLOHOSP/consolidated/",
      "irUrl": "https://www.apollohospitals.com/corporate/investor-relations/"
    },
    "concallIndex": {
      "count": 30,
      "tone": "Constructive",
      "takeaways": {
        "positive": [
          "Apollo 24/7 digital arm turned operating cash-positive pre-ESOP in Q2.",
          "Q2 consolidated revenue rose +23% YoY and PAT jumped +32% YoY with 73% occupancy."
        ],
        "negative": [
          "Initial ramp-up losses at newly launched hospitals slightly trimmed margin expansion."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 4,
        "level": "Low",
        "items": [
          {
            "topic": "New unit drag",
            "pushback": "How long will newly commissioned hospitals drag consolidated EBITDA?",
            "defence": "Breakeven expected within 12–15 months as occupancy scales past 50%.",
            "verdict": "Clarified",
            "status": "ok"
          }
        ]
      }
    },
    "compareWith": [
      "polycab-india",
      "larsen-and-toubro"
    ]
  },
  {
    "slug": "kec-international",
    "name": "KEC International",
    "ticker": "KEC",
    "bseCode": "532714",
    "sector": "Power T&D & Infra EPC",
    "oneLiner": "RPG Group midcap power-transmission, railways, and civil EPC contractor with a ₹40,000 Cr order book.",
    "themes": [
      "order-giants",
      "below-median"
    ],
    "featured": false,
    "price": 287.8,
    "priceDate": "2026-12-08",
    "marketCapCr": 7702,
    "sharesCr": 26.76,
    "ownerShareRatio": 1,
    "fundamentals": {
      "rocePct": 16.5,
      "roePct": 11.4,
      "debtToEquity": 1.04,
      "promoterPct": 50.1,
      "promoter1YChange": 0,
      "pledgePct": 0,
      "fiiPct": 8.69,
      "diiPct": 20.77,
      "high52W": 765,
      "low52W": 281,
      "creditRating": "CRISIL AA- / Stable"
    },
    "industryBenchmark": {
      "name": "Power T&D & EPC",
      "industryPe": 34,
      "industryGrowthCagr": "12–15%",
      "industryGrowthMid": 13.5,
      "note": "Domestic PGCIL grid tenders & global transmission expansion"
    },
    "orderBook": {
      "hasOrderBook": true,
      "amountCr": 40000,
      "asOf": "Sep 2026",
      "inflowNote": "₹43,500 Cr incl. L1 · 65% T&D"
    },
    "priceHistory1Y": {
      "roc12mPct": -57.77,
      "roc6mPct": -40.41,
      "dma50": 334.52,
      "dma200": 464.22,
      "points": [
        [
          "2025-12-08",
          681.55
        ],
        [
          "2025-12-22",
          745
        ],
        [
          "2026-01-06",
          727.8
        ],
        [
          "2026-01-21",
          651.55
        ],
        [
          "2026-02-05",
          610.15
        ],
        [
          "2026-02-19",
          586.15
        ],
        [
          "2026-03-09",
          525.25
        ],
        [
          "2026-03-23",
          514.85
        ],
        [
          "2026-04-09",
          578.2
        ],
        [
          "2026-04-24",
          575.15
        ],
        [
          "2026-05-11",
          582
        ],
        [
          "2026-05-26",
          499.1
        ],
        [
          "2026-06-10",
          494.75
        ],
        [
          "2026-06-24",
          531.15
        ],
        [
          "2026-07-10",
          504.85
        ],
        [
          "2026-07-24",
          469.9
        ],
        [
          "2026-08-07",
          478.85
        ],
        [
          "2026-08-21",
          435.95
        ],
        [
          "2026-09-04",
          408.55
        ],
        [
          "2026-09-22",
          391.55
        ],
        [
          "2026-10-07",
          362.5
        ],
        [
          "2026-10-22",
          331.95
        ],
        [
          "2026-11-06",
          333.35
        ],
        [
          "2026-11-23",
          295.25
        ],
        [
          "2026-12-08",
          287.8
        ]
      ],
      "dma50Series": [
        793.09,
        762.02,
        739.34,
        714.38,
        692.56,
        674.67,
        643.61,
        606.55,
        578.46,
        566.76,
        561.47,
        549.47,
        539.64,
        535.77,
        521.57,
        504.13,
        498.48,
        487.46,
        465.73,
        442.82,
        422.12,
        397.67,
        375.16,
        356.66,
        334.52
      ],
      "dma200Series": [
        805.67,
        804.06,
        805.88,
        800.45,
        797.66,
        792.3,
        781.98,
        766.55,
        748.78,
        732.19,
        716.94,
        697.24,
        681.48,
        666.67,
        647.03,
        628.1,
        608.92,
        588.8,
        570.51,
        553.33,
        537.55,
        518.9,
        497.82,
        480.85,
        464.22
      ]
    },
    "flags": {
      "green": [
        {
          "tag": "₹40,000 Cr backlog",
          "detail": "1.7× TTM sales · ₹3,000 Cr+ PGCIL T&D wins ended 15-month lull"
        },
        {
          "tag": "55% below 5Y median P/E",
          "detail": "18.1× P/E vs 40.4× 5-year median"
        }
      ],
      "red": [
        {
          "tag": "Negative FY26 CFO (-₹414 Cr)",
          "detail": "Cash burn worsened as receivables and project claims built up"
        },
        {
          "tag": "High debt (D/E 1.04)",
          "detail": "Borrowings climbed ₹3,957 Cr → ₹6,305 Cr in 18 months"
        },
        {
          "tag": "Guidance cut + Q2 PAT -80%",
          "detail": "Cut FY27 growth to 8–10% and withdrew margin guidance"
        },
        {
          "tag": "Repeated delivery misses",
          "detail": "Missed FY25 & FY26 targets; H1 FY27 sales fell -5.6% YoY"
        }
      ]
    },
    "guidanceHistory": {
      "reliabilityScore": 45,
      "reliabilityLabel": "Low",
      "periods": [
        {
          "period": "FY24",
          "guided": "+15%",
          "actual": "+15.2%",
          "delta": "Met",
          "status": "met"
        },
        {
          "period": "FY25",
          "guided": "+15%",
          "actual": "+9.7%",
          "delta": "Missed -5.3%",
          "status": "miss"
        },
        {
          "period": "FY26",
          "guided": "+15%",
          "actual": "+7.6%",
          "delta": "Missed -7.4%",
          "status": "miss"
        },
        {
          "period": "FY27E",
          "guided": "+8–10% (cut)",
          "actual": "₹10,492 Cr H1",
          "delta": "40.9% done",
          "status": "progress",
          "progressPct": 40.9
        }
      ]
    },
    "peHistory": {
      "spanLabel": "5 years (Dec 2021 – Dec 2026)",
      "isFullFiveYear": true,
      "median": 40.4,
      "low": 14.5,
      "lowDate": "Oct 2026",
      "high": 94.1,
      "highDate": "Oct 2023",
      "sourceUrl": "https://www.screener.in/company/KEC/consolidated/#chart"
    },
    "guidance": {
      "status": "cut",
      "statusLabel": "Guidance cut",
      "revenueDisplay": "8–10%",
      "revenueNote": "Cut from 10–15% · Margin guide withdrawn",
      "shortDetail": "8–10% (cut) · ₹40k Cr OB",
      "detailLines": [
        "FY27: 8–10% (cut)",
        "OB ₹40k Cr · 0 congrats"
      ],
      "lines": [
        {
          "label": "FY27 Guide",
          "value": "8–10%"
        },
        {
          "label": "Order Book",
          "value": "₹40,000 Cr"
        },
        {
          "label": "H1 Sales",
          "value": "-5.6% YoY"
        }
      ],
      "sortGrowthPct": 9,
      "callLabel": "Q2 FY27 call · 3 Nov 2026",
      "callUrl": "https://www.kecrpg.com/public/media/earningsCallRecordingFilesMedia/KEC%20Q2%20FY27%20Earnings%20Call%20Transcript.pdf",
      "forecastRevenueRates": [
        {
          "year": "FY27E",
          "rate": 9,
          "basis": "guided",
          "note": "Midpoint of lowered 8–10% FY27 revenue guidance"
        },
        {
          "year": "FY28E",
          "rate": 10,
          "basis": "carried",
          "note": "Gradual T&D recovery backed by ₹40,000 Cr backlog"
        },
        {
          "year": "FY29E",
          "rate": 10,
          "basis": "carried",
          "note": "Normalized EPC execution pace"
        }
      ],
      "defaultMarginMode": "ebitda",
      "guidedEbitdaMargin": 6.5,
      "guidedEbitdaYears": [
        "FY27E"
      ],
      "guidedMarginNote": "Conservative 6.5% EBITDA assumption after management withdrew margin guidance",
      "targets": [
        {
          "label": "FY27 revenue",
          "value": "+8–10%",
          "detail": "Cut from 10–15% due to Middle East disruptions"
        },
        {
          "label": "EBITDA margin",
          "value": "Withdrawn",
          "detail": "Depends on Middle East cost-escalation claim settlements"
        },
        {
          "label": "Order backlog",
          "value": "₹40,000 Cr",
          "detail": "₹43,500 Cr incl. L1; 65% Power T&D"
        }
      ]
    },
    "whatChanged": {
      "headline": "Cut FY27 revenue guide to 8–10% and withdrew margin guidance as Q2 PAT plunged 80%.",
      "summary": "Middle East logistics disruptions and legacy India civil mix crushed Q2 PAT to ₹30 Cr (0 analyst congratulations), even as ₹40,000 Cr backlog and ₹3,000 Cr+ fresh PGCIL wins offer a long-term floor.",
      "catalysts": [
        "Record ₹40,000 Cr order book (+₹3,500 Cr L1) with ₹3,000 Cr+ PGCIL T&D orders won.",
        "Collected ₹200+ Cr of long-stuck Afghanistan receivables & ₹300 Cr client advances.",
        "Valued at 18.1× P/E vs 40.4× 5-year median."
      ],
      "watchouts": [
        "FY26 CFO turned negative (-₹414 Cr) while borrowings jumped to ₹6,305 Cr (D/E 1.04).",
        "Zero visibility on when Middle East cost-escalation claims will settle."
      ]
    },
    "trackRecord": {
      "fy26Projected": "+15% (~₹25,120 Cr)",
      "fy26Delivered": "₹23,506 Cr (+7.6% YoY)",
      "fy26Verdict": "Miss",
      "fy26Note": "Second straight year missing its 15% revenue growth guidance.",
      "fy27TargetMidCr": 25622,
      "fy27TargetLabel": "~₹25,622 Cr (+9%)",
      "h1ActualCr": 10492,
      "h1Note": "40.9% done in H1 (-5.6% YoY) — requires sharp H2 rebound."
    },
    "annualSalesHistory": [
      {
        "fy": "FY21",
        "sales": 13114
      },
      {
        "fy": "FY22",
        "sales": 13742
      },
      {
        "fy": "FY23",
        "sales": 17282
      },
      {
        "fy": "FY24",
        "sales": 19914
      },
      {
        "fy": "FY25",
        "sales": 21847
      },
      {
        "fy": "FY26",
        "sales": 23506
      }
    ],
    "pl": {
      "note": "Consolidated · ₹ crore unless stated",
      "fy26": {
        "revenue": 23506,
        "opCosts": 21637,
        "ebitda": 1869,
        "da": 197,
        "ebit": 1672,
        "finance": 872,
        "otherIncome": -11,
        "oneOffs": 0,
        "pbt": 789,
        "tax": 183,
        "netProfit": 606,
        "eps": 22.75
      },
      "h1fy26": {
        "revenue": 11115,
        "opCosts": 10335,
        "ebitda": 780,
        "da": 97,
        "ebit": 683,
        "finance": 322,
        "otherIncome": 10,
        "oneOffs": 0,
        "pbt": 372,
        "tax": 86,
        "netProfit": 286,
        "eps": 10.72
      },
      "h1fy27": {
        "revenue": 10492,
        "opCosts": 9930,
        "ebitda": 562,
        "da": 104,
        "ebit": 458,
        "finance": 355,
        "otherIncome": 27,
        "oneOffs": 0,
        "pbt": 131,
        "tax": 28,
        "netProfit": 103,
        "eps": 3.85
      }
    },
    "sources": {
      "transcriptLabel": "Q2 FY27 transcript",
      "transcriptUrl": "https://www.kecrpg.com/public/media/earningsCallRecordingFilesMedia/KEC%20Q2%20FY27%20Earnings%20Call%20Transcript.pdf",
      "pptLabel": "Q2 FY27 presentation",
      "pptUrl": "https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=81f89c56-1641-4a90-8590-a4e775f5c23e.pdf",
      "resultsLabel": "Q2 FY27 results",
      "resultsUrl": "https://www.screener.in/company/source/quarter/1741/9/2026/",
      "annualReportUrl": "https://www.bseindia.com/xml-data/corpfiling/AttachHis/dd9830e5-29a5-4316-95c0-8dd5ee893d7b.pdf",
      "screenerUrl": "https://www.screener.in/company/KEC/consolidated/",
      "irUrl": "https://www.kecrpg.com/investors"
    },
    "concallIndex": {
      "congrats": 0,
      "count": 36,
      "tone": "Cautious",
      "takeaways": {
        "positive": [
          "Record ₹40,000 Cr order book and ₹3,000+ Cr PGCIL wins broke a 15-month domestic T&D dry spell."
        ],
        "negative": [
          "Q2 PAT collapsed >80% YoY to ₹30 Cr as revenue fell -10% YoY.",
          "Cut FY27 revenue guidance to 8–10% and withdrew margin guidance entirely.",
          "Borrowings climbed to ₹6,305 Cr (D/E 1.04) after negative FY26 CFO (-₹414 Cr)."
        ],
        "neutral": []
      },
      "skepticism": {
        "score": 9,
        "level": "High",
        "items": [
          {
            "topic": "Margins withdrawn",
            "pushback": "Why can't you give even a rough FY27 EBITDA margin range?",
            "defence": "Middle East claim settlements are unpredictable; unwilling to hazard a guess.",
            "verdict": "Unresolved",
            "status": "risk"
          },
          {
            "topic": "Rising debt",
            "pushback": "Borrowings crossed ₹6,300 Cr after negative FY26 CFO — when does debt peak?",
            "defence": "₹300 Cr client advances & ₹200 Cr Afghanistan recovery should ease H2 working capital.",
            "verdict": "Unresolved",
            "status": "risk"
          }
        ]
      }
    },
    "compareWith": [
      "larsen-and-toubro",
      "transformers-and-rectifiers"
    ]
  }
];
