// QuarterNote — Carbon-Obsidian Precision Fintech & Interactive Forecast Studio
(function () {
  "use strict";

  const STORAGE_KEY = "quarternote_saved_slugs_v1";
  const THESIS_KEY = "quarternote_thesis_v1";
  const THEME_KEY = "quarternote_theme_v3";
  const FORECAST_YEARS = [
    { key: "FY27E", endDate: "2027-03-31" },
    { key: "FY28E", endDate: "2028-03-31" },
    { key: "FY29E", endDate: "2029-03-31" }
  ];

  const ICON_EXT = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const ICON_BACK = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const ICON_SLIDERS = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 21V14M4 10V3M12 21V12M12 8V3M20 21V16M20 12V3M2 14H6M10 8H14M18 16H22" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
  const ICON_FILTER = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 5H21L14 13.5V19.5L10 21V13.5L3 5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`;
  const ICON_BOOKMARK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-3.8L6 21V4.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`;
  const ICON_BOOKMARK_FILL = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-3.8L6 21V4.5Z"/></svg>`;
  const ICON_CHECK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.9"/><path d="M8.5 12.2L10.8 14.5L15.8 9.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const ICON_ALERT = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.5L21 19.5H3L12 3.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 10V13.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16.7" r="1" fill="currentColor"/></svg>`;

  let activeSnapshotDate = SNAPSHOT_DATE;
  let activeSnapshotLabel = SNAPSHOT_DATE_LABEL;

  function formatShortSnapshot(iso) {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00Z");
    if (Number.isNaN(d.getTime())) return activeSnapshotLabel;
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  }

  const state = {
    spotlightSlug: "td-power-systems",
    spotlightPeMode: "current", // 'current' | 'median'
    leaderboardIdx: 0, // 0: Highest guidance | 1: Biggest order books | 2: Congrats Index | 3: Most reliable
    discoverTheme: "guided",
    screenerTab: "guided",
    screenerSortCol: "guidance", // 'name' | 'guidance' | 'ret1y' | 'orderbook' | 'reliability' | 'congrats' | 'pe' | 'fwd_pe' | 'median_pe' | 'peg' | 'momentum' | 'quality' | 'value'
    screenerSortDir: "desc",     // 'asc' | 'desc'
    screenerShowScores: false,
    screenerShow1yReturn: false,
    filtersOpen: false,
    minGrowth: "",
    min1yReturn: "",
    maxPe: "",
    maxFwdPe: "",
    maxPeg: "",
    minOrderBook: "",
    minReliability: "",
    minCongrats: "",
    minRoe: "",
    minRoce: "",
    sectorFilter: "",
    onlyBelowMed: false,
    onlyZeroPledge: false,
    onlyLowDebt: false,
    compareSlugs: ["td-power-systems", "zen-technologies"],
    compareHalfGrowth: false,
    compareMedianPe: false,
    compareExtraMetrics: [], // optional user-added metrics: 'momentum' | 'quality' | 'value' | 'peg' | 'roe' | 'roce' | 'debt' | 'pushback'
    savedSlugs: loadSaved(),
    thesisBySlug: loadThesisMap(),
    forecastOpenBySlug: {},
    forecastModelBySlug: {},
    priceRangeBySlug: {}, // '1Y' | '6M' | '3M'
    showDmaBySlug: {},
    showFormulaBySlug: {}
  };

  let spotlightTimer = null;
  let leaderboardTimer = null;
  let exploreTimer = null;
  let spotlightPaused = false;
  let leaderboardPaused = false;
  let explorePaused = false;
  function clearSpotlightTimer() {
    if (spotlightTimer) { clearInterval(spotlightTimer); spotlightTimer = null; }
    if (leaderboardTimer) { clearInterval(leaderboardTimer); leaderboardTimer = null; }
    if (exploreTimer) { clearInterval(exploreTimer); exploreTimer = null; }
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedSlugs));
    } catch {}
    updateSavedBadge();
  }

  function loadThesisMap() {
    try {
      const raw = localStorage.getItem(THESIS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }

  function persistThesisMap() {
    try {
      localStorage.setItem(THESIS_KEY, JSON.stringify(state.thesisBySlug));
    } catch {}
  }

  function saveStockThesisFromForecast(stock) {
    const model = getForecastModel(stock);
    const fc = calculateForecast(stock, model);
    const fy29 = fc[2];
    const rev3yCagr = roundTo((Math.pow(fy29.revenue / stock.pl.fy26.revenue, 1 / 3) - 1) * 100, 1);
    const prev = state.thesisBySlug[stock.slug] || {};
    state.thesisBySlug[stock.slug] = {
      savedAt: activeSnapshotLabel,
      savedPrice: stock.price,
      revCagr: rev3yCagr,
      exitPe: roundTo(model.exitPes[2], 1),
      marginMode: model.marginMode,
      marginPct: roundTo(model.marginMode === "net" ? model.netMargins[2].value : model.ebitdaMargins[2].value, 1),
      fy29Price: Math.round(fy29.impliedPrice),
      fy29Cagr: fy29.priceCagr !== null ? roundTo(fy29.priceCagr, 1) : null,
      note: prev.note || ""
    };
    if (!state.savedSlugs.includes(stock.slug)) {
      state.savedSlugs.push(stock.slug);
      persistSaved();
    }
    persistThesisMap();
    showToast(`Saved ${stock.name} forecast to My Thesis`);
  }

  function updateSavedBadge() {
    const badge = document.getElementById("saved-count");
    if (!badge) return;
    if (state.savedSlugs.length > 0) {
      badge.hidden = false;
      badge.textContent = String(state.savedSlugs.length);
    } else {
      badge.hidden = true;
    }
  }

  function showToast(msg) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    region.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem(THEME_KEY, next); } catch {}
      showToast(next === "dark" ? "Obsidian dark mode" : "Daylight mode");
    });
  }

  // ==================== FINANCIAL MATH ====================
  function roundTo(val, decimals) {
    const f = Math.pow(10, decimals);
    return Math.round(val * f) / f;
  }

  function formatInr(num, decimals = 0) {
    if (num === null || num === undefined || Number.isNaN(num)) return "—";
    return Number(num).toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function formatCompactCr(num) {
    if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
    if (num >= 10000) return `${(num / 1000).toFixed(0)}k`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}k`;
    return String(Math.round(num));
  }

  function formatPct(num, decimals = 1, showPlus = false) {
    if (num === null || num === undefined || Number.isNaN(num)) return "—";
    const sign = showPlus && num > 0 ? "+" : "";
    return `${sign}${roundTo(num, decimals).toFixed(decimals)}%`;
  }

  function formatCagrDisplay(num, isAnnualized = true) {
    if (num === null || num === undefined || Number.isNaN(num)) return { text: "—", title: "" };
    const exact = formatPct(num, 1, true);
    if (!isAnnualized) {
      const tip = `${exact} plain total return (under 1 year — not annualized)`;
      if (num >= 999.5) return { text: ">999%", title: tip };
      if (Math.abs(num) >= 100) return { text: formatPct(num, 0, true), title: tip };
      return { text: exact, title: tip };
    }
    if (num >= 999.5) return { text: ">999%", title: `${exact} annualized yearly return (CAGR)` };
    if (Math.abs(num) >= 100) return { text: formatPct(num, 0, true), title: `${exact} annualized yearly return (CAGR)` };
    return { text: exact, title: `${exact} annualized yearly return (CAGR)` };
  }

  function yearsBetween(startIso, endIso) {
    const start = new Date(startIso + "T00:00:00Z");
    const end = new Date(endIso + "T00:00:00Z");
    return (end - start) / (1000 * 60 * 60 * 24) / 365;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getStockBySlug(slug) {
    return STOCKS.find((s) => s.slug === slug) || null;
  }

  function computeHistoricalCagr(stock) {
    const hist = stock.annualSalesHistory;
    if (!hist || hist.length < 2) return { cagrPct: 10, years: 0, start: null, end: null };
    const maxSpan = Math.min(5, hist.length - 1);
    const start = hist[hist.length - 1 - maxSpan];
    const end = hist[hist.length - 1];
    const cagr = (Math.pow(end.sales / start.sales, 1 / maxSpan) - 1) * 100;
    return { cagrPct: roundTo(cagr, 2), years: maxSpan, start, end };
  }

  function computeDerivedMetrics(stock) {
    const fy = stock.pl.fy26;
    const h1Old = stock.pl.h1fy26;
    const h1New = stock.pl.h1fy27;
    const ttmRevenue = fy.revenue + h1New.revenue - h1Old.revenue;
    const ttmEps = fy.eps + h1New.eps - h1Old.eps;
    const trailingPe = roundTo(stock.price / ttmEps, 2);
    const ttmEbitda = Math.round(fy.ebitda + h1New.ebitda - h1Old.ebitda);
    const histCagr = computeHistoricalCagr(stock);
    const peVsMedianPct = stock.peHistory && stock.peHistory.median
      ? roundTo(((trailingPe - stock.peHistory.median) / stock.peHistory.median) * 100, 1)
      : null;
    const pegGuided = stock.guidance.sortGrowthPct
      ? roundTo(trailingPe / stock.guidance.sortGrowthPct, 2)
      : null;
    const ob = stock.orderBook;
    const orderBookCoverage = ob && ob.hasOrderBook && ob.amountCr > 0 && ttmRevenue > 0
      ? roundTo(ob.amountCr / ttmRevenue, 2)
      : null;

    return {
      ttmRevenue,
      ttmEps: roundTo(ttmEps, 2),
      trailingPe,
      ttmEbitda,
      histCagr,
      peVsMedianPct,
      pegGuided,
      orderBookCoverage,
      fy26EbitdaMargin: roundTo((fy.ebitda / fy.revenue) * 100, 2),
      fy26NetMargin: roundTo((fy.netProfit / fy.revenue) * 100, 2),
      fy26TaxRate: fy.pbt > 0 ? Math.max(0, Math.min(0.45, fy.tax / fy.pbt)) : 0.25,
      daShare: fy.da / fy.revenue,
      finShare: fy.finance / fy.revenue,
      othShare: fy.otherIncome / fy.revenue
    };
  }

  function renderMiniScorePill(prefix, val) {
    const cls = val >= 70 ? "is-good" : val >= 45 ? "is-mid" : "is-low";
    return `<span class="mscore-pill ${cls}">${prefix} ${val}</span>`;
  }

  function getPeSpanShort(peHistory) {
    if (!peHistory) return "5Y";
    if (peHistory.isFullFiveYear) return "5Y";
    const match = String(peHistory.spanLabel || "").match(/(\d+(?:\.\d+)?)\s*years?/i);
    if (match) {
      const yrs = parseFloat(match[1]);
      return Number.isInteger(yrs) ? `${yrs}Y` : `${yrs.toFixed(1)}Y`;
    }
    return "Hist.";
  }

  function getGuidancePillClass(status) {
    if (status === "raised") return "pill-raised";
    if (status === "maintained") return "pill-maintained";
    if (status === "cut") return "pill-warn";
    return "pill-none";
  }

  function getGuidanceShortStatus(status) {
    if (status === "raised") return "Guidance raised";
    if (status === "maintained") return "Maintained";
    if (status === "cut") return "Guidance cut";
    return "No guide";
  }

  function formatGuidanceMidpoint(stock) {
    if (!stock.guidance || stock.guidance.status === "none" || stock.guidance.sortGrowthPct === null || stock.guidance.sortGrowthPct === undefined) {
      return "—";
    }
    return `${Math.round(stock.guidance.sortGrowthPct)}%`;
  }

  function renderGuidanceDetails(stock) {
    if (!stock.guidance) return "—";
    const lines = Array.isArray(stock.guidance.detailLines) && stock.guidance.detailLines.length > 0
      ? stock.guidance.detailLines
      : [stock.guidance.shortDetail || stock.guidance.revenueNote || "—"];
    return lines.map((ln, idx) => `<div class="detail-line ${idx === 0 ? "is-primary" : ""}">${escapeHtml(ln)}</div>`).join("");
  }

  function renderOrderBookCell(stock, m) {
    const ob = stock.orderBook;
    if (!ob || !ob.hasOrderBook || !ob.amountCr) {
      return `<span class="ob-na">NA</span>`;
    }
    const cov = m.orderBookCoverage !== null ? `${m.orderBookCoverage.toFixed(1)}× TTM sales` : "";
    const covCls = m.orderBookCoverage >= 1.5 ? "is-strong" : "is-normal";
    return `
      <strong class="mono">₹${formatInr(ob.amountCr)} Cr</strong>
      ${cov ? `<span class="ob-cov-pill ${covCls}">${cov}</span>` : ""}
    `;
  }

  // ==================== 3 VISUAL SCORES (MOMENTUM, QUALITY, VALUE PEG) ====================
  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function computeStockScores(stock, m) {
    // 1. Momentum Score (0-100) from average of 12M & 6M ROC
    const ph = stock.priceHistory1Y;
    const avgRoc = (ph.roc12mPct + ph.roc6mPct) / 2;
    const momentum = Math.round(clamp(50 + avgRoc * 0.55, 5, 99));

    // 2. Quality Score (0-100) from ROCE (35), ROE (25), Low D/E (20), EBITDA margin (20)
    const f = stock.fundamentals;
    const rocePts = Math.min(35, (f.rocePct / 35) * 35);
    const roePts = Math.min(25, (f.roePct / 28) * 25);
    const debtPts = Math.max(0, 20 - f.debtToEquity * 22);
    const marginPts = Math.min(20, (m.fy26EbitdaMargin / 24) * 20);
    const quality = Math.round(clamp(rocePts + roePts + debtPts + marginPts, 5, 99));

    // 3. Value Score (0-100) — Peter Lynch PEG using forward 3-year Revenue CAGR (always CAGR)
    const defModel = createDefaultForecastModel(stock);
    const defFc = calculateForecast(stock, defModel);
    const rev3yCagr = roundTo((Math.pow(defFc[2].revenue / stock.pl.fy26.revenue, 1 / 3) - 1) * 100, 1);
    const pat3yCagr = defFc[2].netProfit > 0 && stock.pl.fy26.netProfit > 0
      ? roundTo((Math.pow(defFc[2].netProfit / stock.pl.fy26.netProfit, 1 / 3) - 1) * 100, 1)
      : rev3yCagr;
    const growthForPeg = Math.max(1, rev3yCagr);
    const peg = roundTo(m.trailingPe / growthForPeg, 2);
    const value = Math.round(clamp(118 - 33 * peg, 5, 99));

    const fy27 = defFc[0];
    const fy29 = defFc[2];
    const fy27ReturnPct = fy27 && fy27.priceCagr !== null ? roundTo(fy27.priceCagr, 1) : null;
    const forwardPe = fy27 && fy27.eps > 0 ? roundTo(stock.price / fy27.eps, 1) : null;
    const fy29Multiple = stock.price > 0 && fy29.impliedPrice > 0 ? roundTo(fy29.impliedPrice / stock.price, 1) : null;

    return {
      momentum,
      avgRoc: roundTo(avgRoc, 1),
      roc12m: ph.roc12mPct,
      roc6m: ph.roc6mPct,
      quality,
      value,
      peg,
      rev3yCagr,
      pat3yCagr,
      fy27ReturnPct,
      forwardPe,
      fy29Price: fy29.impliedPrice,
      fy29Cagr: fy29.priceCagr,
      fy29Multiple
    };
  }

  // ==================== 4-POINT DECISION SCORECARD (GROWTH · PRICE · DELIVERY · SAFETY) ====================
  function computeFourChecks(stock, m, scores) {
    // 1. Growth
    const hasGuide = stock.guidance.status !== "none" && stock.guidance.sortGrowthPct !== null;
    const growthNum = hasGuide ? stock.guidance.sortGrowthPct : m.histCagr.cagrPct;
    let growthCheck;
    if (hasGuide && growthNum >= 25) {
      growthCheck = { key: "Growth", status: "pass", badge: "Strong", tip: `Guided ${Math.round(growthNum)}% FY27 revenue growth` };
    } else if (growthNum >= 15) {
      growthCheck = { key: "Growth", status: "watch", badge: "Steady", tip: `${hasGuide ? "Guided" : "5Y CAGR"} ${growthNum.toFixed(0)}% growth` };
    } else {
      growthCheck = { key: "Growth", status: "fail", badge: "Slow", tip: `Only ${growthNum.toFixed(1)}% historical revenue pace` };
    }

    // 2. Price (Valuation)
    const peDiff = m.peVsMedianPct ?? 0;
    let priceCheck;
    if (peDiff <= 0 || scores.peg <= 1.5) {
      priceCheck = {
        key: "Price",
        status: "pass",
        badge: peDiff <= -10 ? "Cheap" : "Reasonable",
        tip: `${m.trailingPe.toFixed(1)}× P/E (${peDiff <= 0 ? Math.abs(peDiff).toFixed(0) + "% below" : "+" + peDiff.toFixed(0) + "% vs"} median) · 3Y PEG ${scores.peg}×`
      };
    } else if (peDiff <= 20 || scores.peg <= 2.3) {
      priceCheck = {
        key: "Price",
        status: "watch",
        badge: "Fair",
        tip: `${m.trailingPe.toFixed(1)}× P/E vs ${stock.peHistory.median}× median · 3Y PEG ${scores.peg}×`
      };
    } else {
      priceCheck = {
        key: "Price",
        status: "fail",
        badge: "Pricey",
        tip: `${m.trailingPe.toFixed(1)}× P/E (+${peDiff.toFixed(0)}% above median) · 3Y PEG ${scores.peg}×`
      };
    }

    // 3. Delivery (Track Record + FY27 Pace)
    const rel = stock.guidanceHistory.reliabilityScore;
    const tr = stock.trackRecord;
    const donePct = tr && tr.fy27TargetMidCr && tr.h1ActualCr ? (tr.h1ActualCr / tr.fy27TargetMidCr) * 100 : null;
    const behindH1 = donePct !== null && donePct < 42;
    let deliveryCheck;
    if (rel >= 75 && !behindH1) {
      deliveryCheck = { key: "Delivery", status: "pass", badge: "Reliable", tip: `Reliability ${rel}/100${donePct !== null ? ` · ${Math.round(donePct)}% of FY27 done in H1` : ""}` };
    } else if (rel >= 60 && !behindH1) {
      deliveryCheck = { key: "Delivery", status: "watch", badge: "Mixed", tip: `Reliability ${rel}/100${donePct !== null ? ` · ${Math.round(donePct)}% done in H1` : ""}` };
    } else {
      deliveryCheck = { key: "Delivery", status: "fail", badge: behindH1 ? "Catch-up" : "Mixed", tip: `Reliability ${rel}/100${donePct !== null ? ` · Only ${Math.round(donePct)}% done in H1` : ""}` };
    }

    // 4. Safety (Forensic Red Flags + Concall Pushback)
    const redCount = (stock.flags && stock.flags.red) ? stock.flags.red.length : 0;
    const pushback = stock.concallIndex?.skepticism?.score ?? 5;
    let safetyCheck;
    if (redCount <= 1 && pushback <= 5) {
      safetyCheck = { key: "Safety", status: "pass", badge: "Clean", tip: `${redCount} red flag${redCount === 1 ? "" : "s"} · Pushback ${pushback}/10` };
    } else if (redCount <= 2 && pushback <= 6) {
      safetyCheck = { key: "Safety", status: "watch", badge: "Watch", tip: `${redCount} red flags · Pushback ${pushback}/10` };
    } else {
      safetyCheck = { key: "Safety", status: "fail", badge: "Caution", tip: `${redCount} red flags · Pushback ${pushback}/10` };
    }

    const list = [growthCheck, priceCheck, deliveryCheck, safetyCheck];
    const passCount = list.filter((c) => c.status === "pass").length;
    const failCount = list.filter((c) => c.status === "fail").length;
    const tone = passCount >= 3 && failCount === 0
      ? "is-good"
      : passCount >= 2 && failCount <= 1
        ? "is-mid"
        : "is-low";
    return { list, passCount, failCount, tone };
  }

  function renderFourChecksBar(stock, m, scores) {
    const fc4 = computeFourChecks(stock, m, scores);
    return `
      <section class="four-checks-bar" aria-label="4-point quick decision check">
        <div class="fc4-summary ${fc4.tone}">
          <span class="fc4-score">${fc4.passCount}/4</span>
          <span class="fc4-label">Quick check</span>
        </div>
        <div class="fc4-lamps">
          ${fc4.list.map((c) => {
            const sym = c.status === "pass" ? "✓" : c.status === "watch" ? "•" : "✕";
            return `
              <div class="fc4-lamp is-${c.status}" title="${escapeHtml(c.tip)}">
                <span class="fc4-dot is-${c.status}" aria-hidden="true">${sym}</span>
                <span class="fc4-key">${c.key}:</span>
                <strong class="fc4-val">${c.badge}</strong>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  // ==================== BEAR VS BASE RISK-REWARD (INSIDE FORECAST) ====================
  function computeRiskReward(stock, activeModel) {
    const baseFc = calculateForecast(stock, activeModel);
    const baseCol = baseFc[2]; // FY29E
    const basePrice = Math.max(0, baseCol.impliedPrice);
    const baseRetPct = stock.price > 0 ? roundTo(((basePrice - stock.price) / stock.price) * 100, 0) : 0;

    // Safe / Bear case: half growth + conservative P/E (lower of current model exit P/E and median P/E)
    const bearModel = createDefaultForecastModel(stock);
    bearModel.marginMode = activeModel.marginMode;
    bearModel.revRates.forEach((r, i) => {
      r.value = roundTo(activeModel.revRates[i].defaultValue * 0.5, 1);
    });
    bearModel.ebitdaMargins.forEach((em, i) => { em.value = activeModel.ebitdaMargins[i].value; });
    bearModel.netMargins.forEach((nm, i) => { nm.value = activeModel.netMargins[i].value; });
    const bearTargetPe = roundTo((stock.peHistory.low + stock.peHistory.median) / 2, 1);
    const safePe = Math.min(activeModel.exitPes[2], bearTargetPe);
    bearModel.exitPes = [safePe, safePe, safePe];

    const bearFc = calculateForecast(stock, bearModel);
    const bearCol = bearFc[2];
    const bearPrice = Math.max(0, bearCol.impliedPrice);
    const bearRetPct = stock.price > 0 ? roundTo(((bearPrice - stock.price) / stock.price) * 100, 0) : 0;

    let badge;
    if (bearRetPct >= 0 && baseRetPct > 20) {
      badge = { label: "Positive even if growth halves", cls: "is-easy" };
    } else if (baseRetPct > 0 && bearRetPct < 0) {
      const ratio = roundTo(baseRetPct / Math.max(1, Math.abs(bearRetPct)), 1);
      if (ratio >= 2.5) badge = { label: `${ratio.toFixed(1)}× more upside than downside`, cls: "is-easy" };
      else if (ratio >= 1.2) badge = { label: `${ratio.toFixed(1)}× upside-to-downside`, cls: "is-mid" };
      else badge = { label: "More downside than upside", cls: "is-hard" };
    } else {
      badge = { label: "Downside risk dominates", cls: "is-hard" };
    }

    return {
      basePrice: Math.round(basePrice),
      baseRetPct,
      baseCagr: baseCol.priceCagr,
      bearPrice: Math.round(bearPrice),
      bearRetPct,
      bearCagr: bearCol.priceCagr,
      safePe: roundTo(safePe, 1),
      badge
    };
  }

  function renderRiskRewardBar(stock, model) {
    const rr = computeRiskReward(stock, model);
    const downMag = Math.max(0, -rr.bearRetPct);
    const upMag = Math.max(0, rr.baseRetPct);
    const maxScale = Math.max(60, downMag, upMag);
    const downW = clamp((downMag / maxScale) * 100, downMag > 0 ? 6 : 0, 100);
    const upW = clamp((upMag / maxScale) * 100, upMag > 0 ? 6 : 0, 100);

    return `
      <div class="rr-box" id="rr-box" aria-label="If growth halves versus your forecast">
        <div class="rr-head">
          <div class="rr-title-wrap">
            <span class="rr-title">Upside vs. Downside (FY29)</span>
            <span class="h2-verdict-pill ${rr.badge.cls}" id="rr-badge">${escapeHtml(rr.badge.label)}</span>
          </div>
          <span class="rr-today">Today: <strong>₹${formatInr(stock.price, 0)}</strong></span>
        </div>

        <div class="rr-split-grid">
          <div class="rr-side is-bear">
            <div class="rr-side-top">
              <span class="rr-side-lbl">If growth halves @ ${rr.safePe}× P/E</span>
              <strong class="rr-side-val ${rr.bearRetPct >= 0 ? "is-up" : "is-down"}" id="rr-bear-val">₹${formatInr(rr.bearPrice, 0)} (${rr.bearRetPct >= 0 ? "+" : ""}${rr.bearRetPct}%)</strong>
            </div>
            <div class="rr-meter-track is-left">
              <div class="rr-meter-fill ${rr.bearRetPct >= 0 ? "is-up" : "is-down"}" id="rr-bear-bar" style="width:${rr.bearRetPct >= 0 ? clamp((rr.bearRetPct / maxScale) * 100, 6, 100) : downW}%"></div>
            </div>
          </div>

          <div class="rr-side is-base">
            <div class="rr-side-top">
              <span class="rr-side-lbl">Your forecast (FY29)</span>
              <strong class="rr-side-val ${rr.baseRetPct >= 0 ? "is-up" : "is-down"}" id="rr-base-val">₹${formatInr(rr.basePrice, 0)} (${rr.baseRetPct >= 0 ? "+" : ""}${rr.baseRetPct}%)</strong>
            </div>
            <div class="rr-meter-track">
              <div class="rr-meter-fill ${rr.baseRetPct >= 0 ? "is-up" : "is-down"}" id="rr-base-bar" style="width:${upW}%"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function scoreToneClass(score) {
    if (score >= 70) return "score-good";
    if (score >= 45) return "score-mid";
    return "score-low";
  }

  function renderScoreRing(label, score, tooltipRows) {
    const r = 19;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - score / 100);
    const cls = scoreToneClass(score);
    return `
      <div class="score-cell">
        <div class="score-ring-wrap" aria-label="${label} ${score} out of 100">
          <svg class="score-ring-svg" viewBox="0 0 46 46">
            <circle class="score-ring-bg" cx="23" cy="23" r="${r}" />
            <circle class="score-ring-fg ${cls}" cx="23" cy="23" r="${r}" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" />
          </svg>
          <span class="score-ring-num">${score}</span>
        </div>
        <div class="score-meta">
          <span class="score-name">${label}</span>
          <span class="score-info-wrap" tabindex="0" role="button" aria-label="Show ${label} breakdown">
            <span class="score-info-btn" aria-hidden="true">i</span>
            <span class="score-tooltip" role="tooltip">
              <span class="score-tt-title">${label} (${score}/100)</span>
              ${tooltipRows.map((row) => `
                <span class="score-tt-row">
                  <span>${escapeHtml(row.k)}</span>
                  <strong>${escapeHtml(row.v)}</strong>
                </span>
              `).join("")}
            </span>
          </span>
        </div>
      </div>
    `;
  }

  function formatShortDate(iso) {
    const d = new Date(iso + "T00:00:00Z");
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "2-digit", timeZone: "UTC" });
  }

  function getPriceSlice(stock, rangeKey) {
    const ph = stock.priceHistory1Y;
    const pts = ph.points || [];
    const s50 = Array.isArray(ph.dma50Series) ? ph.dma50Series : [];
    const s200 = Array.isArray(ph.dma200Series) ? ph.dma200Series : [];
    let startIdx = 0;
    if ((rangeKey === "3M" || rangeKey === "6M") && pts.length > 2) {
      const lastDate = new Date(pts[pts.length - 1][0] + "T00:00:00Z");
      const daysBack = rangeKey === "3M" ? 92 : 183;
      const cutoff = new Date(lastDate.getTime() - daysBack * 86400000);
      const found = pts.findIndex((p) => new Date(p[0] + "T00:00:00Z") >= cutoff);
      startIdx = found >= 0 ? found : Math.max(0, pts.length - (rangeKey === "3M" ? 7 : 13));
    }
    return {
      pts: pts.slice(startIdx),
      dma50: s50.slice(startIdx),
      dma200: s200.slice(startIdx)
    };
  }

  function buildSmoothSvgPath(points, tension = 0.2) {
    if (!points || points.length === 0) return "";
    if (points.length === 1) return `M${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
    if (points.length === 2 || tension <= 0) {
      return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    }
    let d = `M${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(points.length - 1, i + 2)];
      const cp1x = p1.x + (p2.x - p0.x) * tension;
      const cp1y = p1.y + (p2.y - p0.y) * tension;
      const cp2x = p2.x - (p3.x - p1.x) * tension;
      const cp2y = p2.y - (p3.y - p1.y) * tension;
      d += ` C${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${p2.x.toFixed(1)},${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function renderInteractivePriceChartSvg(stock, rangeKey) {
    const slice = getPriceSlice(stock, rangeKey);
    const pts = slice.pts;
    const showDma = Boolean(state.showDmaBySlug[stock.slug]);
    const vals = pts.map((p) => p[1]);
    const scaleVals = [...vals];
    if (showDma) {
      slice.dma50.forEach((v) => { if (typeof v === "number" && Number.isFinite(v)) scaleVals.push(v); });
      slice.dma200.forEach((v) => { if (typeof v === "number" && Number.isFinite(v)) scaleVals.push(v); });
    }
    const min = Math.min(...scaleVals);
    const max = Math.max(...scaleVals);
    const span = Math.max(1, max - min);
    const startVal = vals[0];
    const endVal = vals[vals.length - 1];
    const isUp = endVal >= startVal;
    const strokeCol = isUp ? "var(--up)" : "var(--down)";
    const gradId = `price-grad-${stock.slug}-${rangeKey}`;

    const W = 480, H = 156;
    const padL = 8, padR = 8, padT = 14, padB = 22;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const baseY = padT + plotH;
    const yOf = (v) => padT + plotH - ((v - min) / span) * plotH;

    const coords = pts.map((p, i) => {
      const x = padL + (i / Math.max(1, pts.length - 1)) * plotW;
      const y = yOf(p[1]);
      return { date: p[0], price: p[1], x, y };
    });

    const buildDmaPath = (series) => {
      const validPts = [];
      series.forEach((v, i) => {
        if (typeof v === "number" && Number.isFinite(v) && coords[i]) {
          validPts.push({ x: coords[i].x, y: yOf(v) });
        }
      });
      return buildSmoothSvgPath(validPts, 0.22);
    };

    const dma50D = showDma ? buildDmaPath(slice.dma50) : "";
    const dma200D = showDma ? buildDmaPath(slice.dma200) : "";

    const lineD = buildSmoothSvgPath(coords, 0.14);
    const areaD = `${lineD} L${coords[coords.length - 1].x.toFixed(1)},${baseY} L${coords[0].x.toFixed(1)},${baseY} Z`;
    const last = coords[coords.length - 1];
    const mid = coords[Math.floor(coords.length / 2)];

    return {
      svg: `
        <svg class="price-svg" id="stock-price-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(stock.name)} ${rangeKey} NSE closing price chart with 50 DMA and 200 DMA">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${strokeCol}" stop-opacity="0.22" />
              <stop offset="100%" stop-color="${strokeCol}" stop-opacity="0.01" />
            </linearGradient>
          </defs>
          <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="2 3" />
          <line x1="${padL}" y1="${(padT + plotH / 2).toFixed(1)}" x2="${W - padR}" y2="${(padT + plotH / 2).toFixed(1)}" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="2 3" />
          <line x1="${padL}" y1="${baseY}" x2="${W - padR}" y2="${baseY}" stroke="var(--border-soft)" stroke-width="1" />
          <path d="${areaD}" fill="url(#${gradId})" />
          ${dma200D ? `<path d="${dma200D}" fill="none" stroke="#F5A524" stroke-width="1.45" stroke-dasharray="3 3" stroke-linecap="round" opacity="0.88" />` : ""}
          ${dma50D ? `<path d="${dma50D}" fill="none" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="5 3" stroke-linecap="round" opacity="0.92" />` : ""}
          <path d="${lineD}" fill="none" stroke="${strokeCol}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <line id="chart-crosshair" x1="${last.x.toFixed(1)}" y1="${padT}" x2="${last.x.toFixed(1)}" y2="${baseY}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" opacity="0" />
          <circle id="chart-dot" cx="${last.x.toFixed(1)}" cy="${last.y.toFixed(1)}" r="3.8" fill="var(--bg-surface)" stroke="${strokeCol}" stroke-width="2.2" />
          <text x="${padL}" y="${H - 5}" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-muted)">${formatShortDate(coords[0].date)}</text>
          <text x="${(W / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-muted)">${formatShortDate(mid.date)}</text>
          <text x="${W - padR}" y="${H - 5}" text-anchor="end" font-family="var(--font-mono)" font-size="9.5" fill="var(--ink-muted)">${formatShortDate(last.date)}</text>
        </svg>
      `,
      coords,
      periodRoc: roundTo(((endVal - startVal) / startVal) * 100, 1),
      isUp,
      endPrice: endVal,
      endDate: last.date
    };
  }

  // ==================== FINTECH SVG CURVES & GAUGES ====================
  function renderMiniSparkSvg(stock) {
    const pts = stock.annualSalesHistory.slice(-6).map((h) => h.sales);
    const min = Math.min(...pts);
    const max = Math.max(...pts);
    const span = Math.max(1, max - min);
    const W = 64, H = 24, pad = 3;
    const coords = pts.map((v, i) => {
      const x = pad + (i / Math.max(1, pts.length - 1)) * (W - pad * 2);
      const y = H - pad - ((v - min) / span) * (H - pad * 2);
      return [x, y];
    });
    const pathD = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(" ");
    const stroke = stock.guidance.status === "none" ? "var(--history-ink)" : "var(--up)";
    const last = coords[coords.length - 1];
    return `
      <svg class="spark-mini" viewBox="0 0 ${W} ${H}" aria-hidden="true">
        <path d="${pathD}" fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="2" fill="${stroke}" />
      </svg>
    `;
  }

  function renderRevenueCurveSvg(stock, fc, uid) {
    const hist = stock.annualSalesHistory.slice(-5); // FY22..FY26
    const allPts = [
      ...hist.map((h) => ({ label: h.fy, val: h.sales, isFc: false, basis: "actual" })),
      ...fc.map((c) => ({ label: c.year, val: Math.max(0, c.revenue), isFc: true, basis: c.revBasis }))
    ];

    const W = 520, H = 138;
    const padL = 22, padR = 26, padT = 24, padB = 24;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxVal = Math.max(1, ...allPts.map((p) => p.val));
    const minVal = 0;

    const xy = allPts.map((p, i) => {
      const x = padL + (i / (allPts.length - 1)) * plotW;
      const y = padT + plotH - ((p.val - minVal) / (maxVal - minVal)) * plotH;
      return { ...p, x, y };
    });

    const splitIdx = hist.length - 1; // FY26 index
    const actualPts = xy.slice(0, splitIdx + 1);
    const fcPts = xy.slice(splitIdx); // starts at FY26 for continuous line

    const linePath = (arr) => arr.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const baseY = padT + plotH;

    const actualLine = linePath(actualPts);
    const actualArea = `${actualLine} L${actualPts[actualPts.length - 1].x.toFixed(1)},${baseY} L${actualPts[0].x.toFixed(1)},${baseY} Z`;

    const fcLine = linePath(fcPts);
    const fcArea = `${fcLine} L${fcPts[fcPts.length - 1].x.toFixed(1)},${baseY} L${fcPts[0].x.toFixed(1)},${baseY} Z`;

    const isUnguided = stock.guidance.status === "none";
    const fcColor = isUnguided ? "var(--history-ink)" : "var(--up)";
    const gradActual = `grad-act-${uid}`;
    const gradFc = `grad-fc-${uid}`;

    const basisStroke = (b) => {
      if (b === "guided") return "var(--guided-ink)";
      if (b === "history") return "var(--history-ink)";
      if (b === "edited") return "var(--edited-ink)";
      return "var(--carried-ink)";
    };

    const gridLines = [0.25, 0.5, 0.75, 1].map((frac) => {
      const gy = padT + plotH * (1 - frac);
      return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${W - padR}" y2="${gy.toFixed(1)}" stroke="var(--border-soft)" stroke-width="1" />`;
    }).join("");

    const nodes = xy.map((p, i) => {
      const col = p.isFc ? basisStroke(p.basis) : "var(--ink-secondary)";
      const r = p.isFc ? 3.8 : i === splitIdx ? 3.5 : 2.5;
      const showVal = p.isFc || i === splitIdx || i === 0;
      return `
        <g>
          ${p.isFc ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="7" fill="${col}" fill-opacity="0.14" />` : ""}
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r}" fill="var(--bg-surface)" stroke="${col}" stroke-width="2" />
          ${showVal ? `<text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" font-weight="${p.isFc ? "700" : "500"}" fill="${p.isFc ? "var(--ink-primary)" : "var(--ink-secondary)"}">${formatCompactCr(p.val)}</text>` : ""}
          <text x="${p.x.toFixed(1)}" y="${(H - 6).toFixed(1)}" text-anchor="middle" font-family="var(--font-mono)" font-size="9.5" font-weight="${p.isFc ? "700" : "500"}" fill="${p.isFc ? "var(--ink-primary)" : "var(--ink-muted)"}">${p.label}</text>
        </g>
      `;
    }).join("");

    const splitX = xy[splitIdx].x;

    return `
      <svg class="area-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Revenue trajectory from ${hist[0].fy} actuals to FY29E forecast in crore rupees">
        <defs>
          <linearGradient id="${gradActual}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--ink-secondary)" stop-opacity="0.22" />
            <stop offset="100%" stop-color="var(--ink-secondary)" stop-opacity="0.01" />
          </linearGradient>
          <linearGradient id="${gradFc}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${fcColor}" stop-opacity="0.26" />
            <stop offset="100%" stop-color="${fcColor}" stop-opacity="0.01" />
          </linearGradient>
        </defs>
        ${gridLines}
        <line x1="${padL}" y1="${baseY}" x2="${W - padR}" y2="${baseY}" stroke="var(--border-strong)" stroke-width="1" />
        <line x1="${splitX.toFixed(1)}" y1="${padT - 8}" x2="${splitX.toFixed(1)}" y2="${baseY}" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" />
        <path d="${actualArea}" fill="url(#${gradActual})" />
        <path d="${fcArea}" fill="url(#${gradFc})" />
        <path d="${actualLine}" fill="none" stroke="var(--ink-secondary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="${fcLine}" fill="none" stroke="${fcColor}" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round" stroke-linejoin="round" />
        ${nodes}
      </svg>
    `;
  }

  function renderPeGauge(stock, m) {
    const pe = stock.peHistory;
    if (!pe) return "";
    const min = Math.max(1, Math.min(pe.low, m.trailingPe));
    const max = Math.max(min + 1, Math.max(pe.high, m.trailingPe));
    const logMin = Math.log(min);
    const logMax = Math.log(max);
    const logSpan = Math.max(0.01, logMax - logMin);
    const toPos = (v) => Math.max(3, Math.min(97, ((Math.log(Math.max(1, v)) - logMin) / logSpan) * 100));
    const medPos = toPos(pe.median);
    const curPos = toPos(m.trailingPe);
    const medLabelPos = Math.max(20, Math.min(80, medPos));
    const curLabelPos = Math.max(10, Math.min(90, curPos));
    const isBelow = m.trailingPe <= pe.median;
    const spanWord = getPeSpanShort(pe);

    return `
      <div class="pe-gauge" aria-label="${spanWord} P/E range: current ${m.trailingPe.toFixed(1)}x versus low ${pe.low}x, median ${pe.median}x, high ${pe.high}x">
        <div class="pe-gauge-head">
          <span class="pe-gauge-title">${spanWord} P/E range</span>
        </div>
        <div class="pe-gauge-cur-lane">
          <span class="pe-cur-val ${isBelow ? "is-below" : "is-above"}" style="left:${curLabelPos.toFixed(1)}%;">${m.trailingPe.toFixed(1)}×</span>
        </div>
        <div class="pe-gauge-track">
          <div class="pe-gauge-median" style="left:${medPos.toFixed(1)}%;" title="Median ${pe.median.toFixed(1)}×"></div>
          <div class="pe-gauge-current ${isBelow ? "is-below" : "is-above"}" style="left:${curPos.toFixed(1)}%;" title="TTM P/E ${m.trailingPe.toFixed(1)}×"></div>
        </div>
        <div class="pe-gauge-scale">
          <span class="pe-scale-item pe-scale-low">
            <strong>${pe.low.toFixed(0)}×</strong>
            <small>low</small>
          </span>
          <span class="pe-scale-item pe-scale-med" style="left:${medLabelPos.toFixed(1)}%;">
            <strong>${pe.median.toFixed(0)}×</strong>
            <small>med</small>
          </span>
          <span class="pe-scale-item pe-scale-high">
            <strong>${pe.high.toFixed(0)}×</strong>
            <small>high</small>
          </span>
        </div>
      </div>
    `;
  }

  // ==================== CONTINUOUS MARQUEE TICKER TAPE ====================
  let lastTickerSignature = "";

  function renderTickerTape(activeSlug, force = false) {
    const el = document.getElementById("ticker-tape");
    if (!el) return;
    const sig = `${activeSlug || ""}:${activeSnapshotDate}:${STOCKS.map((s) => s.price).join(",")}`;
    if (!force && sig === lastTickerSignature && el.childElementCount > 0) return;
    lastTickerSignature = sig;

    const chipsHtml = STOCKS.map((s) => {
      const m = computeDerivedMetrics(s);
      const isCur = s.slug === activeSlug;
      const tag = s.guidance.status === "none"
        ? `${m.trailingPe.toFixed(1)}× P/E`
        : `${formatGuidanceMidpoint(s)} guide`;
      const cls = s.guidance.status === "none" ? "is-val" : "is-up";
      return `
        <a class="tape-chip ${isCur ? "is-current" : ""}" href="#stock/${s.slug}">
          <span class="tape-sym">${escapeHtml(s.ticker)}</span>
          <span class="tape-price">₹${formatInr(s.price, 0)}</span>
          <span class="tape-tag ${cls}">${escapeHtml(tag)}</span>
        </a>
      `;
    }).join("");

    el.innerHTML = `
      <div class="ticker-marquee-track">
        <div class="ticker-marquee-group">${chipsHtml}</div>
        <div class="ticker-marquee-group" aria-hidden="true">${chipsHtml}</div>
      </div>
    `;
  }

  // ==================== FORECAST MODEL & MATH ====================
  function createDefaultForecastModel(stock) {
    const m = computeDerivedMetrics(stock);
    const hasRevGuide = Array.isArray(stock.guidance.forecastRevenueRates);

    const revRates = FORECAST_YEARS.map((fyObj, idx) => {
      if (hasRevGuide) {
        const g = stock.guidance.forecastRevenueRates[idx];
        return { value: g.rate, defaultValue: g.rate, basis: g.basis, defaultBasis: g.basis, userEdited: false };
      }
      const baseBasis = idx === 0 ? "history" : "carried";
      return { value: m.histCagr.cagrPct, defaultValue: m.histCagr.cagrPct, basis: baseBasis, defaultBasis: baseBasis, userEdited: false };
    });

    const guidedEbitda = stock.guidance.guidedEbitdaMargin;
    const defaultMode = stock.guidance.defaultMarginMode || (guidedEbitda !== null ? "ebitda" : "net");

    const ebitdaMargins = FORECAST_YEARS.map((fyObj) => {
      if (guidedEbitda !== null) {
        const isExplicitGuided = (stock.guidance.guidedEbitdaYears || []).includes(fyObj.key);
        const basis = isExplicitGuided ? "guided" : "carried";
        return { value: guidedEbitda, defaultValue: guidedEbitda, basis, defaultBasis: basis, userEdited: false };
      }
      return { value: m.fy26EbitdaMargin, defaultValue: m.fy26EbitdaMargin, basis: "carried", defaultBasis: "carried", userEdited: false };
    });

    const netMargins = FORECAST_YEARS.map(() => ({
      value: m.fy26NetMargin,
      defaultValue: m.fy26NetMargin,
      basis: "carried",
      defaultBasis: "carried",
      userEdited: false
    }));

    return {
      marginMode: defaultMode,
      revRates,
      ebitdaMargins,
      netMargins,
      exitPes: FORECAST_YEARS.map(() => m.trailingPe),
      activePePreset: "current",
      activeScenarios: {
        halveGrowth: false,
        medianPe: false
      }
    };
  }

  function getForecastModel(stock) {
    if (!state.forecastModelBySlug[stock.slug]) {
      state.forecastModelBySlug[stock.slug] = createDefaultForecastModel(stock);
    }
    return state.forecastModelBySlug[stock.slug];
  }

  function calculateForecast(stock, model) {
    const m = computeDerivedMetrics(stock);
    let prevRev = stock.pl.fy26.revenue;
    const cols = [];

    for (let i = 0; i < FORECAST_YEARS.length; i++) {
      const fyMeta = FORECAST_YEARS[i];
      const growthPct = Number(model.revRates[i].value);
      const safeGrowth = Number.isFinite(growthPct) ? growthPct : 0;
      const revenue = prevRev * (1 + safeGrowth / 100);
      prevRev = revenue;

      const da = revenue * m.daShare;
      const finance = stock.pl.fy26.finance;
      const otherIncome = stock.pl.fy26.otherIncome;
      const oneOffs = 0;

      let ebitda, ebitdaMarginPct, ebit, pbt, tax, netProfit, netMarginPct, opCosts;

      if (model.marginMode === "ebitda") {
        const em = Number(model.ebitdaMargins[i].value);
        ebitdaMarginPct = Number.isFinite(em) ? em : 0;
        ebitda = revenue * (ebitdaMarginPct / 100);
        opCosts = revenue - ebitda;
        ebit = ebitda - da;
        pbt = ebit - finance + otherIncome + oneOffs;
        tax = pbt > 0 ? pbt * m.fy26TaxRate : 0;
        netProfit = pbt - tax;
        netMarginPct = revenue > 0 ? (netProfit / revenue) * 100 : 0;
      } else {
        const nm = Number(model.netMargins[i].value);
        netMarginPct = Number.isFinite(nm) ? nm : 0;
        netProfit = revenue * (netMarginPct / 100);
        pbt = netProfit > 0 ? netProfit / (1 - m.fy26TaxRate) : netProfit;
        tax = pbt - netProfit;
        ebit = pbt + finance - otherIncome - oneOffs;
        ebitda = ebit + da;
        ebitdaMarginPct = revenue > 0 ? (ebitda / revenue) * 100 : 0;
        opCosts = revenue - ebitda;
      }

      const ownerNetProfit = netProfit * (stock.ownerShareRatio || 1.0);
      const eps = ownerNetProfit / stock.sharesCr;
      const exitPe = Number(model.exitPes[i]);
      const safePe = Number.isFinite(exitPe) && exitPe > 0 ? exitPe : 0;
      const impliedPrice = eps > 0 ? eps * safePe : 0;

      const yrs = yearsBetween(stock.priceDate, fyMeta.endDate);
      const totalReturnPct = impliedPrice > 0 && stock.price > 0
        ? ((impliedPrice - stock.price) / stock.price) * 100
        : null;
      const isAnnualized = yrs >= 1;
      let priceCagr = null;
      if (impliedPrice > 0 && stock.price > 0) {
        if (isAnnualized) {
          priceCagr = (Math.pow(impliedPrice / stock.price, 1 / yrs) - 1) * 100;
        } else {
          priceCagr = totalReturnPct;
        }
      }

      cols.push({
        year: fyMeta.key,
        endDate: fyMeta.endDate,
        growthPct: safeGrowth,
        revBasis: model.revRates[i].basis,
        revenue, opCosts, ebitda, ebitdaMarginPct,
        ebitdaBasis: model.ebitdaMargins[i].basis,
        da, ebit, finance, otherIncome, oneOffs, pbt, tax, netProfit, netMarginPct,
        netBasis: model.netMargins[i].basis,
        eps, exitPe: safePe, impliedPrice, priceCagr, totalReturnPct, isAnnualized
      });
    }
    return cols;
  }

  function getReverseModel(stock) {
    if (!state.reverseModelBySlug[stock.slug]) {
      const m = computeDerivedMetrics(stock);
      const isNet = stock.guidance.defaultMarginMode === "net" && stock.guidance.guidedEbitdaMargin === null;
      const defMargin = isNet
        ? m.fy26NetMargin
        : (stock.guidance.guidedEbitdaMargin !== null ? stock.guidance.guidedEbitdaMargin : m.fy26EbitdaMargin);
      state.reverseModelBySlug[stock.slug] = {
        targetCagr: 15,
        exitPe: m.trailingPe,
        marginPct: roundTo(defMargin, 1),
        marginType: isNet ? "net" : "ebitda"
      };
    }
    return state.reverseModelBySlug[stock.slug];
  }

  function solveReverseForecast(stock, revModel) {
    const m = computeDerivedMetrics(stock);
    const yrs = yearsBetween(stock.priceDate, "2029-03-31");
    const targetCagr = Number.isFinite(revModel.targetCagr) ? revModel.targetCagr : 15;
    const exitPe = Number.isFinite(revModel.exitPe) && revModel.exitPe > 0 ? revModel.exitPe : m.trailingPe;
    const marginPct = Number.isFinite(revModel.marginPct) ? revModel.marginPct : m.fy26EbitdaMargin;

    const targetPrice = stock.price * Math.pow(1 + targetCagr / 100, Math.max(0.5, yrs));

    const evalPriceAtGrowth = (gPct) => {
      const testModel = createDefaultForecastModel(stock);
      testModel.marginMode = revModel.marginType;
      testModel.revRates.forEach((r) => { r.value = gPct; });
      if (revModel.marginType === "net") {
        testModel.netMargins.forEach((nm) => { nm.value = marginPct; });
      } else {
        testModel.ebitdaMargins.forEach((em) => { em.value = marginPct; });
      }
      testModel.exitPes = [exitPe, exitPe, exitPe];
      const fc = calculateForecast(stock, testModel);
      return fc[2].impliedPrice;
    };

    let lo = -45;
    let hi = 240;
    const priceAtLo = evalPriceAtGrowth(lo);
    const priceAtHi = evalPriceAtGrowth(hi);
    let requiredGrowth = null;
    if (targetPrice <= priceAtLo) {
      requiredGrowth = lo;
    } else if (targetPrice >= priceAtHi) {
      requiredGrowth = hi;
    } else {
      for (let step = 0; step < 28; step++) {
        const mid = (lo + hi) / 2;
        if (evalPriceAtGrowth(mid) < targetPrice) lo = mid;
        else hi = mid;
      }
      requiredGrowth = roundTo((lo + hi) / 2, 1);
    }

    const defScores = computeStockScores(stock, m);
    const benchGrowth = defScores.rev3yCagr;
    const buffer = roundTo(benchGrowth - requiredGrowth, 1);
    let verdict;
    if (requiredGrowth >= 240) {
      verdict = { label: "Unrealistic ask", cls: "is-hard" };
    } else if (buffer >= 5) {
      verdict = { label: `Room to spare (+${buffer.toFixed(0)}%)`, cls: "is-easy" };
    } else if (buffer >= -5) {
      verdict = { label: "Priced right on guide", cls: "is-mid" };
    } else {
      verdict = { label: `Priced for perfection (${buffer.toFixed(0)}%)`, cls: "is-hard" };
    }

    return {
      targetPrice: Math.round(targetPrice),
      requiredGrowth,
      benchGrowth,
      benchLabel: stock.guidance.status === "none" ? "5Y audited CAGR" : "Guided 3Y path",
      buffer,
      verdict
    };
  }

  function renderWhatsPricedInBox(stock) {
    const m = computeDerivedMetrics(stock);
    const rm = getReverseModel(stock);
    const res = solveReverseForecast(stock, rm);
    const peSpanShort = getPeSpanShort(stock.peHistory);
    const reqText = res.requiredGrowth >= 240
      ? ">240%"
      : res.requiredGrowth <= -45
        ? "<−45%"
        : `${res.requiredGrowth.toFixed(1)}%`;

    const maxBar = Math.max(40, Math.min(120, Math.max(res.requiredGrowth, res.benchGrowth) * 1.15));
    const reqW = clamp((Math.max(0, res.requiredGrowth) / maxBar) * 100, 3, 100);
    const benchW = clamp((Math.max(0, res.benchGrowth) / maxBar) * 100, 3, 100);
    const marginWord = rm.marginType === "net" ? "Net margin" : "EBITDA margin";

    return `
      <div class="priced-in-card" id="priced-in-card" aria-label="What's priced in interactive reverse forecast">
        <div class="priced-in-head">
          <div class="priced-in-title-row">
            <span class="priced-in-kicker">What’s priced in?</span>
            <span class="priced-verdict-pill ${res.verdict.cls}" id="wpi-verdict">${escapeHtml(res.verdict.label)}</span>
          </div>
          <div class="priced-pe-chips" role="group" aria-label="Quick Exit P/E presets for reverse forecast">
            <button type="button" class="wpi-chip ${Math.abs(rm.exitPe - m.trailingPe) < 0.2 ? "is-active" : ""}" data-wpi-pe="${m.trailingPe}">Current ${m.trailingPe.toFixed(1)}×</button>
            <button type="button" class="wpi-chip ${Math.abs(rm.exitPe - stock.peHistory.median) < 0.2 ? "is-active" : ""}" data-wpi-pe="${stock.peHistory.median}">${peSpanShort} med ${stock.peHistory.median.toFixed(1)}×</button>
            <button type="button" class="wpi-chip ${Math.abs(rm.exitPe - stock.peHistory.low) < 0.2 ? "is-active" : ""}" data-wpi-pe="${stock.peHistory.low}">Low ${stock.peHistory.low.toFixed(1)}×</button>
            <button type="button" class="wpi-chip ${Math.abs(rm.exitPe - stock.peHistory.high) < 0.2 ? "is-active" : ""}" data-wpi-pe="${stock.peHistory.high}">High ${stock.peHistory.high.toFixed(1)}×</button>
          </div>
        </div>

        <p class="priced-sentence">
          To earn
          <label class="wpi-inline-field" title="Edit your target annual return %">
            <input id="wpi-cagr" type="number" step="1" min="-30" max="100" value="${rm.targetCagr}">
            <span>%</span>
          </label>
          /yr over 3 years at
          <label class="wpi-inline-field" title="Edit exit P/E multiple">
            <input id="wpi-pe" type="number" step="0.5" min="1" max="600" value="${roundTo(rm.exitPe, 1)}">
            <span>×</span>
          </label>
          exit P/E &amp;
          <label class="wpi-inline-field" title="Edit ${marginWord} %">
            <input id="wpi-margin" type="number" step="0.5" min="1" max="80" value="${roundTo(rm.marginPct, 1)}">
            <span>%</span>
          </label>
          ${marginWord}, <strong>${escapeHtml(stock.name)}</strong> must grow revenue
          <span class="wpi-answer ${res.verdict.cls}" id="wpi-req-growth">${reqText} /yr</span>
          <span class="wpi-target-note" id="wpi-target-note">(target ₹${formatInr(res.targetPrice, 0)})</span>
        </p>

        <div class="wpi-bars">
          <div class="wpi-bar-row">
            <span class="wpi-bar-lbl">Market demands</span>
            <div class="wpi-bar-track"><div class="wpi-bar-fill is-req ${res.verdict.cls}" id="wpi-req-bar" style="width:${reqW.toFixed(1)}%"></div></div>
            <strong class="wpi-bar-val" id="wpi-req-val">${reqText}/yr</strong>
          </div>
          <div class="wpi-bar-row">
            <span class="wpi-bar-lbl">${escapeHtml(res.benchLabel)}</span>
            <div class="wpi-bar-track"><div class="wpi-bar-fill is-bench" style="width:${benchW.toFixed(1)}%"></div></div>
            <strong class="wpi-bar-val">${res.benchGrowth.toFixed(1)}%/yr</strong>
          </div>
        </div>
      </div>
    `;
  }

  function updateWhatsPricedInDOM(stock) {
    const rm = getReverseModel(stock);
    const m = computeDerivedMetrics(stock);
    const res = solveReverseForecast(stock, rm);
    const reqText = res.requiredGrowth >= 240
      ? ">240%"
      : res.requiredGrowth <= -45
        ? "<−45%"
        : `${res.requiredGrowth.toFixed(1)}%`;
    const maxBar = Math.max(40, Math.min(120, Math.max(res.requiredGrowth, res.benchGrowth) * 1.15));
    const reqW = clamp((Math.max(0, res.requiredGrowth) / maxBar) * 100, 3, 100);

    const vEl = document.getElementById("wpi-verdict");
    if (vEl) {
      vEl.textContent = res.verdict.label;
      vEl.className = `priced-verdict-pill ${res.verdict.cls}`;
    }
    const gEl = document.getElementById("wpi-req-growth");
    if (gEl) {
      gEl.textContent = `${reqText} /yr`;
      gEl.className = `wpi-answer ${res.verdict.cls}`;
    }
    const tEl = document.getElementById("wpi-target-note");
    if (tEl) tEl.textContent = `(target ₹${formatInr(res.targetPrice, 0)})`;

    const barEl = document.getElementById("wpi-req-bar");
    if (barEl) {
      barEl.style.width = `${reqW.toFixed(1)}%`;
      barEl.className = `wpi-bar-fill is-req ${res.verdict.cls}`;
    }
    const valEl = document.getElementById("wpi-req-val");
    if (valEl) valEl.textContent = `${reqText}/yr`;

    document.querySelectorAll("[data-wpi-pe]").forEach((btn) => {
      const pv = parseFloat(btn.dataset.wpiPe);
      btn.classList.toggle("is-active", Number.isFinite(pv) && Math.abs(rm.exitPe - pv) < 0.2);
    });
  }

  function handleRateEdit(stock, type, idx, newVal) {
    const model = getForecastModel(stock);
    const arr = type === "rev" ? model.revRates : type === "ebitda" ? model.ebitdaMargins : model.netMargins;
    arr[idx].value = newVal;
    arr[idx].userEdited = true;
    arr[idx].basis = "edited";
    for (let j = idx + 1; j < arr.length; j++) {
      if (!arr[j].userEdited) {
        arr[j].value = newVal;
        arr[j].basis = "carried";
      }
    }
    if (type === "rev" && model.activeScenarios) {
      model.activeScenarios.halveGrowth = false;
    }
  }

  function switchMarginMode(stock, nextMode) {
    const model = getForecastModel(stock);
    if (model.marginMode === nextMode) return;
    const currentCalc = calculateForecast(stock, model);
    if (nextMode === "net") {
      currentCalc.forEach((col, i) => {
        if (!model.netMargins[i].userEdited) {
          model.netMargins[i].value = roundTo(col.netMarginPct, 2);
          model.netMargins[i].basis = "carried";
        }
      });
    } else {
      currentCalc.forEach((col, i) => {
        if (!model.ebitdaMargins[i].userEdited) {
          model.ebitdaMargins[i].value = roundTo(col.ebitdaMarginPct, 2);
        }
      });
    }
    model.marginMode = nextMode;
  }

  function toggleScenario(stock, presetId) {
    const model = getForecastModel(stock);
    if (!model.activeScenarios) {
      model.activeScenarios = { halveGrowth: false, medianPe: false };
    }
    const m = computeDerivedMetrics(stock);

    if (presetId === "fade-half") {
      const next = !model.activeScenarios.halveGrowth;
      model.activeScenarios.halveGrowth = next;
      if (next) {
        model.revRates.forEach((r) => {
          r.value = roundTo(r.defaultValue * 0.5, 1);
          r.basis = "edited";
          r.userEdited = true;
        });
        showToast("Half growth ON");
      } else {
        model.revRates.forEach((r) => {
          r.value = r.defaultValue;
          r.basis = r.defaultBasis;
          r.userEdited = false;
        });
        showToast("Half growth OFF");
      }
    } else if (presetId === "median-pe") {
      const next = !model.activeScenarios.medianPe;
      model.activeScenarios.medianPe = next;
      if (next) {
        const med = stock.peHistory.median;
        model.exitPes = [med, med, med];
        model.activePePreset = "median";
        showToast("Median P/E ON");
      } else {
        model.exitPes = [m.trailingPe, m.trailingPe, m.trailingPe];
        model.activePePreset = "current";
        showToast("Median P/E OFF");
      }
    }

    state.forecastOpenBySlug[stock.slug] = true;
  }

  // ==================== ROUTING ====================
  function parseRoute() {
    const raw = (window.location.hash || "#discover").replace(/^#/, "");
    if (raw.startsWith("stock/")) {
      const slug = raw.slice(6).split("?")[0];
      const openForecast = raw.includes("forecast=1");
      const openConcall = raw.includes("concall=1");
      return { view: "stock", slug, openForecast, openConcall };
    }
    if (raw === "compare" || raw.startsWith("compare/")) {
      const pairStr = raw.startsWith("compare/") ? raw.slice(8) : "";
      const slugs = pairStr.split(",").map((s) => s.trim()).filter((s) => Boolean(getStockBySlug(s))).slice(0, 3);
      return { view: "compare", slugs };
    }
    if (raw === "screener") return { view: "screener" };
    if (raw === "saved") return { view: "saved" };
    return { view: "discover" };
  }

  function navigate(hash) {
    if (window.location.hash === hash) render();
    else window.location.hash = hash;
  }

  function updateNavHighlight(view) {
    document.querySelectorAll(".nav-link").forEach((a) => {
      a.classList.toggle("is-active", a.dataset.nav === view);
    });
  }

  let lastRouteKey = "";

  function render() {
    const route = parseRoute();
    const routeKey = `${route.view}:${route.slug || ""}`;
    const isRouteChanged = routeKey !== lastRouteKey;
    lastRouteKey = routeKey;

    const main = document.getElementById("main-content");
    if (!main) return;

    updateNavHighlight(route.view === "stock" ? "screener" : route.view);
    updateSavedBadge();
    renderTickerTape(route.view === "stock" ? route.slug : null);
    if (route.view !== "discover") clearSpotlightTimer();

    if (route.view === "stock") {
      const stock = getStockBySlug(route.slug);
      if (!stock) {
        main.innerHTML = `
          <div class="empty-state">
            <h2>Company not found</h2>
            <p>That stock isn't in QuarterNote yet. Pick one of the ${STOCKS.length} tracked companies from the screener.</p>
            <a class="btn btn-primary" href="#screener">Open screener</a>
          </div>`;
        if (isRouteChanged) window.scrollTo(0, 0);
        return;
      }
      if (route.openForecast) state.forecastOpenBySlug[stock.slug] = true;
      main.innerHTML = renderStockPage(stock);
      bindStockEvents(stock);
      if (route.openForecast) {
        const plEl = document.getElementById("pl-section");
        if (plEl) plEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (route.openConcall) {
        const ccEl = document.getElementById("concall-section");
        if (ccEl) ccEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (isRouteChanged) {
        window.scrollTo(0, 0);
      }
      return;
    }

    if (route.view === "screener") {
      main.innerHTML = renderScreenerPage();
      bindScreenerEvents();
      if (isRouteChanged) window.scrollTo(0, 0);
      return;
    }

    if (route.view === "compare") {
      if (route.slugs && route.slugs.length >= 2) {
        state.compareSlugs = route.slugs;
      }
      main.innerHTML = renderComparePage();
      bindCompareEvents();
      if (isRouteChanged) window.scrollTo(0, 0);
      return;
    }

    if (route.view === "saved") {
      main.innerHTML = renderSavedPage();
      bindSavedEvents();
      if (isRouteChanged) window.scrollTo(0, 0);
      return;
    }

    main.innerHTML = renderDiscoverPage();
    bindDiscoverEvents();
    if (isRouteChanged) window.scrollTo(0, 0);
  }

  // ---------- 1. DISCOVER VIEW ----------
  function getShowcaseStocks() {
    const guided = STOCKS.filter((s) => s.guidance.status !== "none")
      .sort((a, b) => (b.guidance.sortGrowthPct ?? 0) - (a.guidance.sortGrowthPct ?? 0));
    return guided.length > 0 ? guided : STOCKS;
  }

  function renderSpotlightLeft(stock) {
    const m = computeDerivedMetrics(stock);
    const scores = computeStockScores(stock, m);
    const previewModel = createDefaultForecastModel(stock);
    if (state.spotlightPeMode === "median") {
      previewModel.exitPes = [stock.peHistory.median, stock.peHistory.median, stock.peHistory.median];
    }
    const fc = calculateForecast(stock, previewModel);
    const fy29 = fc[2];
    const fy29Cagr = formatCagrDisplay(fy29.priceCagr);
    const activePe = state.spotlightPeMode === "median" ? stock.peHistory.median : m.trailingPe;
    const pillClass = getGuidancePillClass(stock.guidance.status);

    const showcase = getShowcaseStocks();
    const curIdx = showcase.findIndex((s) => s.slug === stock.slug);
    const rel = stock.guidanceHistory.reliabilityScore;
    const relCls = rel >= 80 ? "is-good" : rel >= 60 ? "is-mid" : "is-low";

    return `
      <div class="spot-progress-bar" aria-hidden="true"><div class="spot-progress-fill" key="${stock.slug}"></div></div>
      <div class="spot-anim-body">
        <div class="stage-top-bar">
          <div class="stage-company-meta">
            <span class="pill ${pillClass}">${escapeHtml(stock.guidance.statusLabel)}</span>
          </div>
          <div class="stage-carousel-ctrl" aria-label="Featured stock controls">
            <button type="button" class="stage-nav-btn" data-spot-step="-1" aria-label="Previous stock">‹</button>
            <span class="stage-counter">${curIdx >= 0 ? curIdx + 1 : 1}/${showcase.length}</span>
            <button type="button" class="stage-nav-btn" data-spot-step="1" aria-label="Next stock">›</button>
          </div>
        </div>

        <div class="stage-price-row">
          <a class="stage-company-link" href="#stock/${stock.slug}"><h2 class="stage-company-name">${escapeHtml(stock.name)}</h2></a>
          <div class="stage-quote">
            <span class="stage-price">₹${formatInr(stock.price, 2)}</span>
            <span class="stage-pe-pill">${m.trailingPe.toFixed(1)}× TTM P/E</span>
          </div>
        </div>

        <p class="stage-headline">${escapeHtml(stock.whatChanged.headline)}</p>

        <div class="stage-scores-row" aria-label="Momentum, Quality, Value, and Reliability scores">
          ${renderMiniScorePill("Momentum", scores.momentum)}
          ${renderMiniScorePill("Quality", scores.quality)}
          ${renderMiniScorePill("Value", scores.value)}
          <span class="mscore-pill ${relCls}">Reliability ${rel}</span>
        </div>

        <div class="stage-chart-panel" style="margin-top:14px;">
          <div class="stage-chart-head stage-chart-head-end">
            <div class="mini-toggle" role="group" aria-label="Test exit multiple on spotlight">
              <button type="button" class="mini-toggle-btn ${state.spotlightPeMode === "current" ? "is-active" : ""}" data-spot-pe="current">Current ${m.trailingPe.toFixed(1)}×</button>
              <button type="button" class="mini-toggle-btn ${state.spotlightPeMode === "median" ? "is-active" : ""}" data-spot-pe="median">Median ${stock.peHistory.median.toFixed(1)}×</button>
            </div>
          </div>

          ${renderRevenueCurveSvg(stock, fc, "spot-" + stock.slug)}

          <div class="stage-outcomes">
            <div>
              <span class="outcome-label">${stock.guidance.status === "none" ? "5Y sales CAGR" : "Revenue guidance"}</span>
              <span class="outcome-val">${escapeHtml(stock.guidance.status === "none" ? m.histCagr.cagrPct.toFixed(0) + "%" : formatGuidanceMidpoint(stock))}</span>
            </div>
            <div>
              <span class="outcome-label">FY29E forecast @ ${activePe.toFixed(1)}×</span>
              <span class="outcome-val">₹${formatInr(fy29.impliedPrice, 0)}</span>
            </div>
            <div>
              <span class="outcome-label">FY29E return CAGR</span>
              <span class="outcome-val ${fy29.priceCagr >= 0 ? "cagr-up" : "cagr-down"}">${fy29Cagr.text}</span>
            </div>
          </div>
        </div>

        <div class="stage-actions" style="margin-top:14px;">
          <div class="stage-cta-group">
            <a class="btn btn-primary" href="#stock/${stock.slug}?forecast=1">${ICON_SLIDERS} Open full P&amp;L forecast</a>
          </div>
          <div class="stage-dots" role="tablist" aria-label="Jump to featured company">
            ${showcase.map((s) => `
              <button type="button" class="stage-dot ${s.slug === stock.slug ? "is-active" : ""}" data-spot-select="${s.slug}" aria-label="${escapeHtml(s.name)}" title="${escapeHtml(s.name)}"></button>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function getLeaderboardConfig(idx) {
    const slides = [
      {
        title: "Highest revenue guidance",
        colRight: "FY27 rev. guidance",
        rows: STOCKS.filter((s) => s.guidance.status !== "none")
          .sort((a, b) => (b.guidance.sortGrowthPct ?? 0) - (a.guidance.sortGrowthPct ?? 0))
          .slice(0, 8)
          .map((s) => ({
            stock: s,
            val: formatGuidanceMidpoint(s),
            valCls: "is-up",
            meta: ""
          }))
      },
      {
        title: "Biggest order books",
        colRight: "Order book",
        rows: STOCKS.map((s) => ({ s, m: computeDerivedMetrics(s) }))
          .filter((x) => x.s.orderBook && x.s.orderBook.hasOrderBook && x.m.orderBookCoverage !== null)
          .sort((a, b) => b.m.orderBookCoverage - a.m.orderBookCoverage)
          .slice(0, 8)
          .map(({ s, m }) => ({
            stock: s,
            val: `₹${formatInr(s.orderBook.amountCr)} Cr`,
            valCls: "is-blue",
            meta: `${m.orderBookCoverage.toFixed(1)}× TTM sales`
          }))
      },
      {
        title: "Highest Congrats Index",
        colRight: "Congrats Index",
        rows: STOCKS.filter((s) => s.concallIndex && s.concallIndex.congrats !== undefined)
          .sort((a, b) => b.concallIndex.congrats - a.concallIndex.congrats)
          .slice(0, 8)
          .map((s) => {
            const cg = s.concallIndex.congrats;
            return {
              stock: s,
              val: `${cg}`,
              valCls: cg >= 5 ? "is-up" : cg >= 2 ? "is-warn" : "is-neutral",
              meta: s.guidance.status === "none" ? "" : `${formatGuidanceMidpoint(s)} guide`
            };
          })
      },
      {
        title: "Most reliable guidance",
        colRight: "Reliability score",
        rows: [...STOCKS]
          .sort((a, b) => b.guidanceHistory.reliabilityScore - a.guidanceHistory.reliabilityScore)
          .slice(0, 8)
          .map((s) => {
            const rel = s.guidanceHistory.reliabilityScore;
            return {
              stock: s,
              val: `${rel}/100`,
              valCls: rel >= 80 ? "is-up" : "is-neutral",
              meta: ""
            };
          })
      }
    ];
    const safeIdx = ((idx % slides.length) + slides.length) % slides.length;
    return { ...slides[safeIdx], idx: safeIdx, total: slides.length };
  }

  function renderLeaderboardRail(spotlightSlug) {
    const lb = getLeaderboardConfig(state.leaderboardIdx);
    return `
      <div class="rail-anim-body">
        <div class="rail-header">
          <h2 class="rail-title-big">${escapeHtml(lb.title)}</h2>
          <div class="rail-nav">
            <button type="button" class="rail-nav-btn" data-lb-step="-1" aria-label="Previous leaderboard">‹</button>
            <button type="button" class="rail-nav-btn" data-lb-step="1" aria-label="Next leaderboard">›</button>
          </div>
        </div>
        <div class="rail-col-bar">
          <span>Company</span>
          <span>${escapeHtml(lb.colRight)}</span>
        </div>
        <div class="signal-list">
          ${lb.rows.map((r, i) => {
            const isSel = r.stock.slug === spotlightSlug;
            return `
              <button type="button" class="signal-row lb-row ${isSel ? "is-active-spot" : ""}" data-spot-select="${r.stock.slug}">
                <span class="lb-rank">${i + 1}</span>
                <span class="signal-name lb-name-big">${escapeHtml(r.stock.name)}</span>
                <div class="signal-right">
                  <span class="signal-guide lb-val-big ${r.valCls}">${escapeHtml(r.val)}</span>
                  ${r.meta ? `<span class="signal-pe">${escapeHtml(r.meta)}</span>` : ""}
                </div>
              </button>
            `;
          }).join("")}
        </div>
        <div class="rail-foot">
          <div class="rail-dots" role="tablist" aria-label="Switch leaderboard">
            ${Array.from({ length: lb.total }, (_, i) => `
              <button type="button" class="rail-dot ${i === lb.idx ? "is-active" : ""}" data-lb-idx="${i}" aria-label="Leaderboard ${i + 1}"></button>
            `).join("")}
          </div>
          <button type="button" class="rail-next-link" data-lb-step="1">Next →</button>
        </div>
      </div>
    `;
  }

  function renderDiscoverPage() {
    const showcase = getShowcaseStocks();
    const spotlightStock = getStockBySlug(state.spotlightSlug) || showcase[0] || STOCKS[0];
    const guidedCount = STOCKS.filter((s) => s.guidance.status !== "none").length;
    const raisedCount = STOCKS.filter((s) => s.guidance.status === "raised").length;
    const belowMedCount = STOCKS.filter((s) => computeDerivedMetrics(s).peVsMedianPct < 0).length;

    const filteredStocks = STOCKS.filter((s) => {
      const m = computeDerivedMetrics(s);
      if (state.discoverTheme === "all") return true;
      if (state.discoverTheme === "guided") return s.guidance.status !== "none";
      if (state.discoverTheme === "large-cap") return s.marketCapCr >= 50000;
      if (state.discoverTheme === "below-median") return m.peVsMedianPct < 0;
      if (state.discoverTheme === "order-giants") return (m.orderBookCoverage !== null && m.orderBookCoverage >= 1.5) || s.themes.includes("order-giants");
      return s.themes.includes(state.discoverTheme);
    });

    return `
      <section class="discover-intro">
        <h1 class="page-title">Forward guidance, modeled in three clicks.</h1>
        <div class="intro-meta-strip">
          <span class="intro-stat"><strong>${guidedCount}</strong> guided</span>
          <span class="intro-stat"><strong>${raisedCount}</strong> raised</span>
          <span class="intro-stat"><strong>${belowMedCount}</strong> below med. P/E</span>
        </div>
      </section>

      <section class="spotlight-stage" id="spotlight-stage" aria-label="Featured guidance spotlight and rotating leaderboards">
        <div class="stage-left" id="spotlight-left">
          ${renderSpotlightLeft(spotlightStock)}
        </div>

        <aside class="stage-right" id="discover-leaderboard" aria-label="Stock leaderboards">
          ${renderLeaderboardRail(spotlightStock.slug)}
        </aside>
      </section>

      <section id="explore-section" aria-label="Explore Q2 FY27 coverage">
        <div class="section-bar">
          <h2 class="section-title">Explore the quarter</h2>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="jump-track-btn">Track record</button>
            <a class="btn btn-secondary btn-sm" href="#screener">Open screener</a>
          </div>
        </div>

        <div class="chip-row" id="explore-chips" role="tablist" aria-label="Discovery themes">
          ${DISCOVERY_THEMES.map((t) => `
            <button
              type="button"
              class="chip ${state.discoverTheme === t.id ? "is-active" : ""}"
              role="tab"
              aria-selected="${state.discoverTheme === t.id}"
              data-discover-theme="${t.id}"
            >${escapeHtml(t.label)}</button>
          `).join("")}
        </div>

        <div class="coverage-grid explore-anim" id="explore-grid">
          ${filteredStocks.map((stock) => renderCoverageCell(stock)).join("")}
        </div>
      </section>
    `;
  }

  function renderCoverageCell(stock) {
    const m = computeDerivedMetrics(stock);
    const scores = computeStockScores(stock, m);
    const isSaved = state.savedSlugs.includes(stock.slug);
    const pillClass = getGuidancePillClass(stock.guidance.status);

    const growthVal = stock.guidance.status === "none"
      ? `${m.histCagr.cagrPct.toFixed(0)}%`
      : formatGuidanceMidpoint(stock);
    const growthLabel = stock.guidance.status === "none" ? "5Y CAGR" : "Rev. guidance";
    const obSummary = stock.orderBook && stock.orderBook.hasOrderBook && m.orderBookCoverage !== null
      ? `Order book ₹${formatInr(stock.orderBook.amountCr)} Cr (${m.orderBookCoverage.toFixed(1)}× TTM sales)`
      : `Order book: NA`;

    return `
      <article class="coverage-cell">
        <div class="cell-head">
          <div>
            <h3 class="cell-company">${escapeHtml(stock.name)}</h3>
            <span class="cell-sub">${escapeHtml(stock.ticker)} · ${escapeHtml(stock.sector)}</span>
          </div>
          <span class="pill ${pillClass}">${escapeHtml(stock.guidance.statusLabel)}</span>
        </div>

        <p class="cell-headline">${escapeHtml(stock.whatChanged.headline)}</p>

        <div class="cell-stats-row">
          <div>
            <span class="cell-stat-label">${growthLabel}</span>
            <span class="cell-stat-val">${escapeHtml(growthVal)}</span>
          </div>
          <div>
            <span class="cell-stat-label">Price</span>
            <span class="cell-stat-val">₹${formatInr(stock.price, 0)}</span>
          </div>
          <div>
            <span class="cell-stat-label">TTM P/E</span>
            <span class="cell-stat-val">${m.trailingPe.toFixed(1)}×</span>
          </div>
          ${renderMiniSparkSvg(stock)}
        </div>

        <div class="cell-badges-strip">
          ${obSummary ? `<span class="cell-ob-badge">${escapeHtml(obSummary)}</span>` : ""}
          <div class="mini-scores-strip" title="Momentum · Quality · Value (PEG) out of 100">
            ${renderMiniScorePill("M", scores.momentum)}
            ${renderMiniScorePill("Q", scores.quality)}
            ${renderMiniScorePill("V", scores.value)}
            <span class="mscore-rel">Rel ${stock.guidanceHistory.reliabilityScore}</span>
          </div>
        </div>

        ${renderPeGauge(stock, m)}

        <p class="cell-watchout"><strong>Watchout:</strong> ${escapeHtml(stock.whatChanged.watchouts[0])}</p>

        <div class="cell-foot">
          <div class="cell-actions">
            <a class="btn btn-primary btn-sm" href="#stock/${stock.slug}?forecast=1">${ICON_SLIDERS} Forecast</a>
            <a class="btn btn-secondary btn-sm" href="#stock/${stock.slug}">Brief</a>
          </div>
          <button
            type="button"
            class="btn btn-ghost btn-sm btn-save ${isSaved ? "is-saved" : ""}"
            data-toggle-save="${stock.slug}"
            aria-pressed="${isSaved}"
          >${isSaved ? ICON_BOOKMARK_FILL : ICON_BOOKMARK} ${isSaved ? "Saved" : "Save"}</button>
        </div>
      </article>
    `;
  }

  function updateSpotlightStock(slug) {
    state.spotlightSlug = slug;
    const left = document.getElementById("spotlight-left");
    const stock = getStockBySlug(slug);
    if (left && stock) {
      left.innerHTML = renderSpotlightLeft(stock);
      bindSpotlightLeftEvents();
    }
    document.querySelectorAll("#discover-leaderboard [data-spot-select]").forEach((b) => {
      b.classList.toggle("is-active-spot", b.dataset.spotSelect === slug);
    });
  }

  function updateExploreThemeInPlace(themeId) {
    state.discoverTheme = themeId;
    const grid = document.getElementById("explore-grid");
    if (!grid) return;
    const filtered = STOCKS.filter((s) => {
      const m = computeDerivedMetrics(s);
      if (themeId === "all") return true;
      if (themeId === "guided") return s.guidance.status !== "none";
      if (themeId === "large-cap") return s.marketCapCr >= 50000;
      if (themeId === "below-median") return m.peVsMedianPct < 0;
      if (themeId === "order-giants") return (m.orderBookCoverage !== null && m.orderBookCoverage >= 1.5) || s.themes.includes("order-giants");
      return s.themes.includes(themeId);
    });
    document.querySelectorAll("[data-discover-theme]").forEach((b) => {
      const active = b.dataset.discoverTheme === themeId;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
    grid.classList.remove("explore-anim");
    void grid.offsetWidth;
    grid.innerHTML = filtered.map((s) => renderCoverageCell(s)).join("");
    grid.classList.add("explore-anim");
    bindSaveButtons();
  }

  function bindLeaderboardEvents() {
    const rail = document.getElementById("discover-leaderboard");
    if (!rail) return;
    rail.querySelectorAll("[data-spot-select]").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateSpotlightStock(btn.dataset.spotSelect);
      });
    });
    rail.querySelectorAll("[data-lb-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.leaderboardIdx = (state.leaderboardIdx + Number(btn.dataset.lbStep) + 4) % 4;
        rail.innerHTML = renderLeaderboardRail(state.spotlightSlug);
        bindLeaderboardEvents();
      });
    });
    rail.querySelectorAll("[data-lb-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.leaderboardIdx = Number(btn.dataset.lbIdx);
        rail.innerHTML = renderLeaderboardRail(state.spotlightSlug);
        bindLeaderboardEvents();
      });
    });
  }

  function startSpotlightRotation() {
    clearSpotlightTimer();
    spotlightPaused = false;
    leaderboardPaused = false;
    explorePaused = false;
    const showcase = getShowcaseStocks();
    if (showcase.length > 1) {
      spotlightTimer = setInterval(() => {
        if (spotlightPaused) return;
        if (parseRoute().view !== "discover") { clearSpotlightTimer(); return; }
        const curIdx = showcase.findIndex((s) => s.slug === state.spotlightSlug);
        const next = showcase[(curIdx + 1) % showcase.length];
        if (next) updateSpotlightStock(next.slug);
      }, 6500);
    }
    leaderboardTimer = setInterval(() => {
      if (leaderboardPaused) return;
      if (parseRoute().view !== "discover") { clearSpotlightTimer(); return; }
      const rail = document.getElementById("discover-leaderboard");
      if (!rail) return;
      state.leaderboardIdx = (state.leaderboardIdx + 1) % 4;
      rail.innerHTML = renderLeaderboardRail(state.spotlightSlug);
      bindLeaderboardEvents();
    }, 9000);
    exploreTimer = setInterval(() => {
      if (explorePaused) return;
      if (parseRoute().view !== "discover") { clearSpotlightTimer(); return; }
      const cur = DISCOVERY_THEMES.findIndex((t) => t.id === state.discoverTheme);
      const next = DISCOVERY_THEMES[((cur >= 0 ? cur : 0) + 1) % DISCOVERY_THEMES.length];
      if (next) updateExploreThemeInPlace(next.id);
    }, 10000);
  }

  function bindDiscoverEvents() {
    bindLeaderboardEvents();
    bindSpotlightLeftEvents();

    const left = document.getElementById("spotlight-left");
    if (left) {
      left.addEventListener("mouseenter", () => { spotlightPaused = true; });
      left.addEventListener("mouseleave", () => { spotlightPaused = false; });
      left.addEventListener("focusin", () => { spotlightPaused = true; });
      left.addEventListener("focusout", () => { spotlightPaused = false; });
    }
    const rail = document.getElementById("discover-leaderboard");
    if (rail) {
      rail.addEventListener("mouseenter", () => { leaderboardPaused = true; });
      rail.addEventListener("mouseleave", () => { leaderboardPaused = false; });
    }
    const expSec = document.getElementById("explore-section");
    if (expSec) {
      expSec.addEventListener("mouseenter", () => { explorePaused = true; });
      expSec.addEventListener("mouseleave", () => { explorePaused = false; });
    }
    startSpotlightRotation();

    document.querySelectorAll("[data-discover-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        explorePaused = true;
        updateExploreThemeInPlace(btn.dataset.discoverTheme);
      });
    });

    const trackBtn = document.getElementById("jump-track-btn");
    if (trackBtn) {
      trackBtn.addEventListener("click", () => {
        state.screenerTab = "track";
        navigate("#screener");
      });
    }

    bindSaveButtons();
  }

  function bindSpotlightLeftEvents() {
    const left = document.getElementById("spotlight-left");
    if (!left) return;
    left.querySelectorAll("[data-spot-pe]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.spotlightPeMode = btn.dataset.spotPe;
        const stock = getStockBySlug(state.spotlightSlug) || STOCKS[0];
        left.innerHTML = renderSpotlightLeft(stock);
        bindSpotlightLeftEvents();
      });
    });
    left.querySelectorAll("[data-spot-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const showcase = getShowcaseStocks();
        const curIdx = showcase.findIndex((s) => s.slug === state.spotlightSlug);
        const step = Number(btn.dataset.spotStep);
        const next = showcase[((curIdx >= 0 ? curIdx : 0) + step + showcase.length) % showcase.length];
        if (next) updateSpotlightStock(next.slug);
      });
    });
    left.querySelectorAll("[data-spot-select]").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateSpotlightStock(btn.dataset.spotSelect);
      });
    });
  }

  // ---------- 2. SCREENER VIEW ----------
  function getActiveFilterTags() {
    const tags = [];
    if (state.minGrowth !== "") tags.push({ key: "minGrowth", label: `Guide ≥ ${state.minGrowth}%` });
    if (state.min1yReturn !== "") tags.push({ key: "min1yReturn", label: `1Y ret. ≥ ${state.min1yReturn}%` });
    if (state.maxPe !== "") tags.push({ key: "maxPe", label: `TTM P/E ≤ ${state.maxPe}×` });
    if (state.maxFwdPe !== "") tags.push({ key: "maxFwdPe", label: `Fwd P/E ≤ ${state.maxFwdPe}×` });
    if (state.maxPeg !== "") tags.push({ key: "maxPeg", label: `3Y PEG ≤ ${state.maxPeg}` });
    if (state.minOrderBook !== "") tags.push({ key: "minOrderBook", label: `Order book ≥ ${state.minOrderBook}×` });
    if (state.minReliability !== "") tags.push({ key: "minReliability", label: `Reliability ≥ ${state.minReliability}` });
    if (state.minCongrats !== "") tags.push({ key: "minCongrats", label: `Congrats ≥ ${state.minCongrats}` });
    if (state.minRoe !== "") tags.push({ key: "minRoe", label: `ROE ≥ ${state.minRoe}%` });
    if (state.minRoce !== "") tags.push({ key: "minRoce", label: `ROCE ≥ ${state.minRoce}%` });
    if (state.sectorFilter !== "") tags.push({ key: "sectorFilter", label: state.sectorFilter });
    if (state.onlyBelowMed) tags.push({ key: "onlyBelowMed", label: "Below median P/E" });
    if (state.onlyZeroPledge) tags.push({ key: "onlyZeroPledge", label: "0% pledge" });
    if (state.onlyLowDebt) tags.push({ key: "onlyLowDebt", label: "Debt / Eq ≤ 0.2" });
    return tags;
  }

  function clearSingleFilter(key) {
    if (key === "onlyBelowMed" || key === "onlyZeroPledge" || key === "onlyLowDebt") {
      state[key] = false;
    } else if (key in state) {
      state[key] = "";
    }
  }

  function resetAllFilters() {
    state.minGrowth = "";
    state.min1yReturn = "";
    state.maxPe = "";
    state.maxFwdPe = "";
    state.maxPeg = "";
    state.minOrderBook = "";
    state.minReliability = "";
    state.minCongrats = "";
    state.minRoe = "";
    state.minRoce = "";
    state.sectorFilter = "";
    state.onlyBelowMed = false;
    state.onlyZeroPledge = false;
    state.onlyLowDebt = false;
  }

  function getFilteredSortedStocks() {
    let list = STOCKS.map((stock) => {
      const m = computeDerivedMetrics(stock);
      const scores = computeStockScores(stock, m);
      return { stock, m, scores };
    });

    if (state.screenerTab === "guided") {
      list = list.filter((item) => item.stock.guidance.status !== "none");
    } else if (state.screenerTab === "raised") {
      list = list.filter((item) => item.stock.guidance.status === "raised");
    } else if (state.screenerTab === "benchmarks") {
      list = list.filter((item) => item.stock.guidance.status === "none");
    }

    const minG = state.minGrowth !== "" ? Number(state.minGrowth) : null;
    if (minG !== null && Number.isFinite(minG)) {
      list = list.filter((item) => item.stock.guidance.sortGrowthPct !== null && item.stock.guidance.sortGrowthPct >= minG);
    }
    const min1y = state.min1yReturn !== "" ? Number(state.min1yReturn) : null;
    if (min1y !== null && Number.isFinite(min1y)) {
      list = list.filter((item) => item.scores.fy27ReturnPct !== null && item.scores.fy27ReturnPct >= min1y);
    }
    const maxP = state.maxPe !== "" ? Number(state.maxPe) : null;
    if (maxP !== null && Number.isFinite(maxP)) {
      list = list.filter((item) => item.m.trailingPe <= maxP);
    }
    const maxFpe = state.maxFwdPe !== "" ? Number(state.maxFwdPe) : null;
    if (maxFpe !== null && Number.isFinite(maxFpe)) {
      list = list.filter((item) => item.scores.forwardPe !== null && item.scores.forwardPe <= maxFpe);
    }
    const maxPeg = state.maxPeg !== "" ? Number(state.maxPeg) : null;
    if (maxPeg !== null && Number.isFinite(maxPeg)) {
      list = list.filter((item) => item.scores.peg <= maxPeg);
    }
    const minOb = state.minOrderBook !== "" ? Number(state.minOrderBook) : null;
    if (minOb !== null && Number.isFinite(minOb)) {
      list = list.filter((item) => item.m.orderBookCoverage !== null && item.m.orderBookCoverage >= minOb);
    }
    const minRel = state.minReliability !== "" ? Number(state.minReliability) : null;
    if (minRel !== null && Number.isFinite(minRel)) {
      list = list.filter((item) => item.stock.guidanceHistory.reliabilityScore >= minRel);
    }
    const minCg = state.minCongrats !== "" ? Number(state.minCongrats) : null;
    if (minCg !== null && Number.isFinite(minCg)) {
      list = list.filter((item) => (item.stock.concallIndex?.congrats ?? 0) >= minCg);
    }
    const minRoe = state.minRoe !== "" ? Number(state.minRoe) : null;
    if (minRoe !== null && Number.isFinite(minRoe)) {
      list = list.filter((item) => item.stock.fundamentals.roePct >= minRoe);
    }
    const minRoce = state.minRoce !== "" ? Number(state.minRoce) : null;
    if (minRoce !== null && Number.isFinite(minRoce)) {
      list = list.filter((item) => item.stock.fundamentals.rocePct >= minRoce);
    }
    if (state.sectorFilter) {
      list = list.filter((item) => item.stock.sector === state.sectorFilter);
    }
    if (state.onlyBelowMed) {
      list = list.filter((item) => item.m.peVsMedianPct !== null && item.m.peVsMedianPct < 0);
    }
    if (state.onlyZeroPledge) {
      list = list.filter((item) => item.stock.fundamentals.pledgePct === 0);
    }
    if (state.onlyLowDebt) {
      list = list.filter((item) => item.stock.fundamentals.debtToEquity <= 0.2);
    }

    const dir = state.screenerSortDir === "asc" ? 1 : -1;
    list.sort((a, b) => {
      switch (state.screenerSortCol) {
        case "name":
          return a.stock.name.localeCompare(b.stock.name) * dir;
        case "orderbook": {
          const av = a.m.orderBookCoverage ?? -1;
          const bv = b.m.orderBookCoverage ?? -1;
          return (av - bv) * dir;
        }
        case "reliability":
          return (a.stock.guidanceHistory.reliabilityScore - b.stock.guidanceHistory.reliabilityScore) * dir;
        case "congrats":
          return ((a.stock.concallIndex?.congrats ?? -1) - (b.stock.concallIndex?.congrats ?? -1)) * dir;
        case "pe":
          return (a.m.trailingPe - b.m.trailingPe) * dir;
        case "fwd_pe": {
          const av = a.scores.forwardPe ?? 9999;
          const bv = b.scores.forwardPe ?? 9999;
          return (av - bv) * dir;
        }
        case "ret1y": {
          const av = a.scores.fy27ReturnPct ?? -9999;
          const bv = b.scores.fy27ReturnPct ?? -9999;
          return (av - bv) * dir;
        }
        case "ret3y": {
          const av = a.scores.fy29Cagr ?? -9999;
          const bv = b.scores.fy29Cagr ?? -9999;
          return (av - bv) * dir;
        }
        case "median_pe": {
          const av = a.m.peVsMedianPct ?? 999;
          const bv = b.m.peVsMedianPct ?? 999;
          return (av - bv) * dir;
        }
        case "roe":
          return (a.stock.fundamentals.roePct - b.stock.fundamentals.roePct) * dir;
        case "roce":
          return (a.stock.fundamentals.rocePct - b.stock.fundamentals.rocePct) * dir;
        case "debt":
          return (a.stock.fundamentals.debtToEquity - b.stock.fundamentals.debtToEquity) * dir;
        case "momentum":
          return (a.scores.momentum - b.scores.momentum) * dir;
        case "quality":
          return (a.scores.quality - b.scores.quality) * dir;
        case "value":
          return (a.scores.value - b.scores.value) * dir;
        case "peg":
          return (a.scores.peg - b.scores.peg) * dir;
        case "guidance":
        default: {
          const av = a.stock.guidance.sortGrowthPct ?? -1;
          const bv = b.stock.guidance.sortGrowthPct ?? -1;
          return (av - bv) * dir;
        }
      }
    });
    return list;
  }

  function renderSortTh(colKey, label, isNum = false, infoTip = "") {
    const active = state.screenerSortCol === colKey;
    const arrow = active ? (state.screenerSortDir === "asc" ? "↑" : "↓") : "↕";
    const ariaSort = active ? (state.screenerSortDir === "asc" ? "ascending" : "descending") : "none";
    const infoHtml = infoTip ? `
      <span class="th-info-wrap" tabindex="0" role="button" aria-label="About ${escapeHtml(label)}">
        <span class="th-info-btn" aria-hidden="true">i</span>
        <span class="th-tooltip" role="tooltip">
          <span class="th-tt-title">${escapeHtml(label)}</span>
          <span class="th-tt-body">${escapeHtml(infoTip)}</span>
        </span>
      </span>
    ` : "";
    return `
      <th class="${isNum ? "is-num" : ""} ${infoTip ? "has-info" : ""}" aria-sort="${ariaSort}">
        <span class="th-head-inline ${isNum ? "is-num" : ""}">
          <button type="button" class="th-sort-btn ${active ? "is-sorted" : ""} ${isNum ? "is-num" : ""}" data-sort-col="${colKey}">
            <span>${label}</span>
            <span class="sort-chevron" aria-hidden="true">${arrow}</span>
          </button>
          ${infoHtml}
        </span>
      </th>
    `;
  }

  function renderScreenerPage() {
    const items = getFilteredSortedStocks();
    const isTrack = state.screenerTab === "track";
    const guidedCount = STOCKS.filter((s) => s.guidance.status !== "none").length;
    const raisedCount = STOCKS.filter((s) => s.guidance.status === "raised").length;
    const benchCount = STOCKS.filter((s) => s.guidance.status === "none").length;
    const activeTags = getActiveFilterTags();
    const sectors = [...new Set(STOCKS.map((s) => s.sector))];

    // Optional / filter-activated columns
    const showScoresCols = Boolean(state.screenerShowScores);
    const show1yRetCol = Boolean(state.screenerShow1yReturn || state.min1yReturn !== "");
    const showMedianCol = Boolean(state.onlyBelowMed);
    const showRoeCol = state.minRoe !== "";
    const showRoceCol = state.minRoce !== "";
    const showDebtCol = Boolean(state.onlyLowDebt);

    return `
      <div class="screener-toolbar">
        <div class="screener-tabs" role="tablist" aria-label="Screener views">
          <button type="button" class="tab-btn ${state.screenerTab === "guided" ? "is-active" : ""}" role="tab" aria-selected="${state.screenerTab === "guided"}" data-screener-tab="guided">Guided (${guidedCount})</button>
          <button type="button" class="tab-btn ${state.screenerTab === "raised" ? "is-active" : ""}" role="tab" aria-selected="${state.screenerTab === "raised"}" data-screener-tab="raised">Raised (${raisedCount})</button>
          <button type="button" class="tab-btn ${state.screenerTab === "track" ? "is-active" : ""}" role="tab" aria-selected="${state.screenerTab === "track"}" data-screener-tab="track">Track record</button>
          <button type="button" class="tab-btn ${state.screenerTab === "benchmarks" ? "is-active" : ""}" role="tab" aria-selected="${state.screenerTab === "benchmarks"}" data-screener-tab="benchmarks">Benchmarks (${benchCount})</button>
          <button type="button" class="tab-btn ${state.screenerTab === "all" ? "is-active" : ""}" role="tab" aria-selected="${state.screenerTab === "all"}" data-screener-tab="all">All (${STOCKS.length})</button>
        </div>

        ${!isTrack ? `
          <div class="screener-toolbar-right">
            <button
              type="button"
              id="toggle-screener-1yret"
              class="scr-col-toggle ${show1yRetCol ? "is-active" : ""}"
              aria-pressed="${show1yRetCol}"
              title="Show or hide 1Y forecast return column"
            >${show1yRetCol ? "✓" : "+"} 1Y return</button>
            <button
              type="button"
              id="toggle-screener-scores"
              class="scr-col-toggle ${showScoresCols ? "is-active" : ""}"
              aria-pressed="${showScoresCols}"
              title="Show or hide Momentum, Quality, and Value score columns"
            >${showScoresCols ? "✓" : "+"} Scores</button>
            <button
              type="button"
              id="toggle-filters-btn"
              class="btn ${state.filtersOpen || activeTags.length > 0 ? "btn-primary" : "btn-secondary"} btn-sm"
              aria-expanded="${state.filtersOpen}"
              aria-controls="screener-filter-panel"
            >${ICON_FILTER} Filters${activeTags.length > 0 ? ` <span class="filter-count-pill">${activeTags.length}</span>` : ""}</button>
          </div>
        ` : ""}
      </div>

      ${!isTrack && state.filtersOpen ? `
        <section id="screener-filter-panel" class="filter-panel" aria-label="Screener filters">
          <div class="filter-grid">
            <div class="filter-group">
              <label class="filter-group-label" for="min-growth-input">Min. revenue guidance (%)</label>
              <div class="filter-control-row">
                <input id="min-growth-input" type="number" class="filter-input" placeholder="Any" value="${escapeHtml(state.minGrowth)}">
                <div class="filter-presets">
                  ${[25, 40, 60].map((v) => `<button type="button" class="fp-chip ${String(state.minGrowth) === String(v) ? "is-active" : ""}" data-preset-field="minGrowth" data-preset-val="${v}">${v}%+</button>`).join("")}
                </div>
              </div>
            </div>

            <div class="filter-group">
              <label class="filter-group-label" for="min-1y-return-input">Min. 1Y forecast return (%) <span class="fp-col-hint">+ col</span></label>
              <div class="filter-control-row">
                <input id="min-1y-return-input" type="number" class="filter-input" placeholder="Any" value="${escapeHtml(state.min1yReturn)}">
                <div class="filter-presets">
                  ${[10, 20, 35].map((v) => `<button type="button" class="fp-chip ${String(state.min1yReturn) === String(v) ? "is-active" : ""}" data-preset-field="min1yReturn" data-preset-val="${v}">${v}%+</button>`).join("")}
                </div>
              </div>
            </div>

            <div class="filter-group">
              <label class="filter-group-label" for="max-pe-input">Max. TTM P/E</label>
              <div class="filter-control-row">
                <input id="max-pe-input" type="number" class="filter-input" placeholder="Any" value="${escapeHtml(state.maxPe)}">
                <div class="filter-presets">
                  ${[40, 70, 100].map((v) => `<button type="button" class="fp-chip ${String(state.maxPe) === String(v) ? "is-active" : ""}" data-preset-field="maxPe" data-preset-val="${v}">≤${v}×</button>`).join("")}
                </div>
              </div>
            </div>

            <div class="filter-group">
              <label class="filter-group-label" for="max-fwd-pe-input">Max. Forward P/E (FY27E)</label>
              <div class="filter-control-row">
                <input id="max-fwd-pe-input" type="number" class="filter-input" placeholder="Any" value="${escapeHtml(state.maxFwdPe)}">
                <div class="filter-presets">
                  ${[35, 55, 80].map((v) => `<button type="button" class="fp-chip ${String(state.maxFwdPe) === String(v) ? "is-active" : ""}" data-preset-field="maxFwdPe" data-preset-val="${v}">≤${v}×</button>`).join("")}
                </div>
              </div>
            </div>

            <div class="filter-group">
              <label class="filter-group-label" for="max-peg-input">Max. 3Y PEG</label>
              <div class="filter-control-row">
                <input id="max-peg-input" type="number" step="0.1" class="filter-input" placeholder="Any" value="${escapeHtml(state.maxPeg)}">
                <div class="filter-presets">
                  ${[1.2, 1.5, 2.0].map((v) => `<button type="button" class="fp-chip ${String(state.maxPeg) === String(v) ? "is-active" : ""}" data-preset-field="maxPeg" data-preset-val="${v}">≤${v}</button>`).join("")}
                </div>
              </div>
            </div>

            <div class="filter-group">
              <span class="filter-group-label">Min. order book (× TTM sales)</span>
              <div class="filter-presets">
                ${[["", "Any"], ["1", "≥1×"], ["1.5", "≥1.5×"], ["2.5", "≥2.5×"]].map(([v, lbl]) => `
                  <button type="button" class="fp-chip ${String(state.minOrderBook) === v ? "is-active" : ""}" data-preset-field="minOrderBook" data-preset-val="${v}">${lbl}</button>
                `).join("")}
              </div>
            </div>

            <div class="filter-group">
              <label class="filter-group-label" for="min-roe-input">Min. ROE (%) <span class="fp-col-hint">+ col</span></label>
              <div class="filter-control-row">
                <input id="min-roe-input" type="number" class="filter-input" placeholder="Any" value="${escapeHtml(state.minRoe)}">
                <div class="filter-presets">
                  ${[15, 20, 25].map((v) => `<button type="button" class="fp-chip ${String(state.minRoe) === String(v) ? "is-active" : ""}" data-preset-field="minRoe" data-preset-val="${v}">${v}%+</button>`).join("")}
                </div>
              </div>
            </div>

            <div class="filter-group">
              <label class="filter-group-label" for="min-roce-input">Min. ROCE (%) <span class="fp-col-hint">+ col</span></label>
              <div class="filter-control-row">
                <input id="min-roce-input" type="number" class="filter-input" placeholder="Any" value="${escapeHtml(state.minRoce)}">
                <div class="filter-presets">
                  ${[15, 20, 30].map((v) => `<button type="button" class="fp-chip ${String(state.minRoce) === String(v) ? "is-active" : ""}" data-preset-field="minRoce" data-preset-val="${v}">${v}%+</button>`).join("")}
                </div>
              </div>
            </div>

            <div class="filter-group">
              <span class="filter-group-label">Min. reliability</span>
              <div class="filter-presets">
                ${[["", "Any"], ["70", "≥70"], ["80", "≥80"]].map(([v, lbl]) => `
                  <button type="button" class="fp-chip ${String(state.minReliability) === v ? "is-active" : ""}" data-preset-field="minReliability" data-preset-val="${v}">${lbl}</button>
                `).join("")}
              </div>
            </div>

            <div class="filter-group">
              <span class="filter-group-label">Min. Congrats Index</span>
              <div class="filter-presets">
                ${[["", "Any"], ["3", "≥3"], ["5", "≥5"], ["7", "≥7"]].map(([v, lbl]) => `
                  <button type="button" class="fp-chip ${String(state.minCongrats) === v ? "is-active" : ""}" data-preset-field="minCongrats" data-preset-val="${v}">${lbl}</button>
                `).join("")}
              </div>
            </div>

            <div class="filter-group">
              <label class="filter-group-label" for="sector-filter-select">Sector</label>
              <select id="sector-filter-select" class="filter-select" style="width:100%;">
                <option value="">All sectors</option>
                ${sectors.map((sec) => `<option value="${escapeHtml(sec)}" ${state.sectorFilter === sec ? "selected" : ""}>${escapeHtml(sec)}</option>`).join("")}
              </select>
            </div>
          </div>

          <div class="filter-panel-foot">
            <div class="filter-toggles-row">
              <button type="button" class="chip ${state.onlyBelowMed ? "is-active" : ""}" data-bool-filter="onlyBelowMed">Below median P/E (+ col)</button>
              <button type="button" class="chip ${state.onlyLowDebt ? "is-active" : ""}" data-bool-filter="onlyLowDebt">Debt / Eq ≤ 0.2 (+ col)</button>
              <button type="button" class="chip ${state.onlyZeroPledge ? "is-active" : ""}" data-bool-filter="onlyZeroPledge">0% pledge</button>
            </div>
            <div class="filter-foot-actions">
              <span class="mono" style="font-size:12px;color:var(--ink-secondary);">${items.length} matches</span>
              <button type="button" id="reset-filters-btn" class="btn btn-ghost btn-sm">Clear all</button>
              <button type="button" id="close-filters-btn" class="btn btn-primary btn-sm">Done</button>
            </div>
          </div>
        </section>
      ` : ""}

      ${!isTrack && !state.filtersOpen && activeTags.length > 0 ? `
        <div class="active-filter-bar" aria-label="Active filters">
          ${activeTags.map((t) => `
            <button type="button" class="active-filter-tag" data-remove-filter="${t.key}">
              <span>${escapeHtml(t.label)}</span>
              <span aria-hidden="true">×</span>
            </button>
          `).join("")}
          <button type="button" id="inline-clear-filters" class="btn btn-ghost btn-sm" style="padding:3px 8px;font-size:11.5px;">Clear all</button>
        </div>
      ` : ""}

      ${!isTrack ? `
        ${items.length === 0 ? `
          <div class="empty-state">
            <h2>No stocks match those filters</h2>
            <p>Relax a threshold to see more companies.</p>
            <button type="button" class="btn btn-primary" id="empty-reset-btn">Clear filters</button>
          </div>
        ` : `
          <div class="table-card screener-desktop-table">
            <div class="table-scroll">
              <table class="screener-table">
                <thead>
                  <tr>
                    ${renderSortTh("name", "Company", false)}
                    ${renderSortTh("guidance", "Rev. guide", true)}
                    ${show1yRetCol ? renderSortTh("ret1y", "1Y ret.", true, "Plain total return to FY27E (Mar 2027) using guided revenue and margins at today's P/E. Not annualized since FY27E is under 1 year away.") : ""}
                    ${renderSortTh("orderbook", "Order book", false)}
                    ${showScoresCols ? renderSortTh("momentum", "Momentum", true) : ""}
                    ${showScoresCols ? renderSortTh("quality", "Quality", true) : ""}
                    ${showScoresCols ? renderSortTh("value", "Value", true) : ""}
                    ${renderSortTh("reliability", "Reliability", true)}
                    ${renderSortTh("congrats", "Congrats", true, "Exact uncapped count of how many times analysts said 'congratulations' to management in the latest earnings call. 5+ signals an unusually strong quarter.")}
                    ${renderSortTh("pe", "TTM P/E", true)}
                    ${renderSortTh("fwd_pe", "Fwd P/E", true, "Forward P/E = today's share price divided by FY27E forecast EPS. Lower than TTM P/E shows how fast expected profit growth compresses valuation.")}
                    ${showMedianCol ? renderSortTh("median_pe", "Median P/E", true) : ""}
                    ${showRoeCol ? renderSortTh("roe", "ROE", true) : ""}
                    ${showRoceCol ? renderSortTh("roce", "ROCE", true) : ""}
                    ${showDebtCol ? renderSortTh("debt", "Debt / Eq", true) : ""}
                    ${renderSortTh("peg", "3Y PEG", true, "TTM P/E divided by 3-year forward revenue CAGR. Lower is cheaper relative to growth (<1.0× attractive, >2.0× rich).")}
                    <th>Details</th>
                    <th class="is-num">Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${items.map(({ stock, m, scores }) => {
                    const pillClass = getGuidancePillClass(stock.guidance.status);
                    const peCls = m.peVsMedianPct < 0 ? "pe-below" : "pe-above";
                    const peSpan = getPeSpanShort(stock.peHistory);
                    const peDiffTxt = m.peVsMedianPct < 0
                      ? `${Math.abs(m.peVsMedianPct).toFixed(0)}% below`
                      : `${m.peVsMedianPct.toFixed(0)}% above`;
                    const rel = stock.guidanceHistory.reliabilityScore;
                    const relCls = rel >= 80 ? "pill-raised" : rel >= 60 ? "pill-maintained" : "pill-warn";
                    const shortStatus = getGuidanceShortStatus(stock.guidance.status);
                    return `
                      <tr>
                        <td>
                          <a class="table-company-link" href="#stock/${stock.slug}">${escapeHtml(stock.name)}</a>
                          <span class="pill ${pillClass}" style="margin-top:4px;">${escapeHtml(shortStatus)}</span>
                        </td>
                        <td class="is-num">
                          <strong class="mono rev-guide-num">${escapeHtml(formatGuidanceMidpoint(stock))}</strong>
                        </td>
                        ${show1yRetCol ? `
                          <td class="is-num">
                            ${scores.fy27ReturnPct !== null
                              ? `<strong class="screener-ret-val ${scores.fy27ReturnPct >= 0 ? "cagr-up" : "cagr-down"}">${formatCagrDisplay(scores.fy27ReturnPct, false).text}</strong>`
                              : `<span class="ob-na">—</span>`}
                          </td>
                        ` : ""}
                        <td>
                          ${renderOrderBookCell(stock, m)}
                        </td>
                        ${showScoresCols ? `
                          <td class="is-num">
                            <span class="score-col-pill ${scores.momentum >= 70 ? "is-good" : scores.momentum >= 45 ? "is-mid" : "is-low"}">${scores.momentum}</span>
                          </td>
                          <td class="is-num">
                            <span class="score-col-pill ${scores.quality >= 70 ? "is-good" : scores.quality >= 45 ? "is-mid" : "is-low"}">${scores.quality}</span>
                          </td>
                          <td class="is-num">
                            <span class="score-col-pill ${scores.value >= 70 ? "is-good" : scores.value >= 45 ? "is-mid" : "is-low"}">${scores.value}</span>
                          </td>
                        ` : ""}
                        <td class="is-num">
                          <span class="pill ${relCls} mono">${rel}/100</span>
                        </td>
                        <td class="is-num">
                          ${(() => {
                            const ci = stock.concallIndex;
                            if (!ci || ci.congrats === undefined) return `<span class="ob-na">—</span>`;
                            const cg = ci.congrats;
                            const cgCls = cg >= 5 ? "is-good" : cg >= 2 ? "is-mid" : "is-low";
                            return `
                              <a class="concall-idx-link" href="#stock/${stock.slug}?concall=1" title="${cg} analyst congratulations on Q2 FY27 call">
                                <span class="score-col-pill ${cgCls}">${cg}</span>
                              </a>
                            `;
                          })()}
                        </td>
                        <td class="is-num">
                          <strong>${m.trailingPe.toFixed(1)}×</strong>
                        </td>
                        <td class="is-num">
                          ${scores.forwardPe !== null
                            ? `<strong class="fwd-pe-val ${scores.forwardPe < m.trailingPe ? "is-compress" : ""}">${scores.forwardPe.toFixed(1)}×</strong>`
                            : `<span class="ob-na">—</span>`}
                        </td>
                        ${showMedianCol ? `
                          <td class="is-num">
                            <span class="mono"><strong>${stock.peHistory.median.toFixed(1)}×</strong> <span class="pe-span-tag">(${escapeHtml(peSpan)})</span></span>
                            <span class="pe-context-sub ${peCls}">${peDiffTxt}</span>
                          </td>
                        ` : ""}
                        ${showRoeCol ? `<td class="is-num"><strong>${stock.fundamentals.roePct.toFixed(1)}%</strong></td>` : ""}
                        ${showRoceCol ? `<td class="is-num"><strong>${stock.fundamentals.rocePct.toFixed(1)}%</strong></td>` : ""}
                        ${showDebtCol ? `<td class="is-num"><strong>${stock.fundamentals.debtToEquity.toFixed(2)}</strong></td>` : ""}
                        <td class="is-num">
                          <strong>${scores.peg.toFixed(2)}×</strong>
                        </td>
                        <td class="details-col">
                          ${renderGuidanceDetails(stock)}
                        </td>
                        <td class="is-num">
                          <a class="btn btn-secondary btn-sm" href="#stock/${stock.slug}?forecast=1">${ICON_SLIDERS} Forecast</a>
                        </td>
                      </tr>
                    `;
                  }).join("")}
                </tbody>
              </table>
            </div>
          </div>

          <div class="screener-mobile-cards">
            ${items.map(({ stock, m, scores }) => {
              const pillClass = getGuidancePillClass(stock.guidance.status);
              const obTxt = stock.orderBook && stock.orderBook.hasOrderBook && m.orderBookCoverage !== null
                ? `${m.orderBookCoverage.toFixed(1)}× TTM sales`
                : "NA";
              const shortStatus = getGuidanceShortStatus(stock.guidance.status);
              return `
                <article class="screener-m-card">
                  <div class="screener-m-top">
                    <a class="table-company-link" href="#stock/${stock.slug}">${escapeHtml(stock.name)}</a>
                    <span class="pill ${pillClass}">${escapeHtml(shortStatus)}</span>
                  </div>
                  <div class="screener-m-metrics">
                    <div>
                      <span class="cell-stat-label">Rev. guide</span>
                      <span class="cell-stat-val">${escapeHtml(formatGuidanceMidpoint(stock))}</span>
                    </div>
                    ${show1yRetCol ? `
                      <div>
                        <span class="cell-stat-label">1Y ret. (FY27E)</span>
                        <span class="cell-stat-val ${scores.fy27ReturnPct !== null && scores.fy27ReturnPct >= 0 ? "cagr-up" : "cagr-down"}">${scores.fy27ReturnPct !== null ? formatCagrDisplay(scores.fy27ReturnPct, false).text : "—"}</span>
                      </div>
                    ` : `
                      <div>
                        <span class="cell-stat-label">Order book</span>
                        <span class="cell-stat-val">${escapeHtml(obTxt === "NA" ? "NA" : `${m.orderBookCoverage.toFixed(1)}× TTM`)}</span>
                      </div>
                    `}
                    <div>
                      <span class="cell-stat-label">TTM → Fwd P/E</span>
                      <span class="cell-stat-val">${m.trailingPe.toFixed(0)}× → ${scores.forwardPe !== null ? `${scores.forwardPe.toFixed(0)}×` : "—"}</span>
                    </div>
                    <div>
                      <span class="cell-stat-label">3Y PEG · Rel.</span>
                      <span class="cell-stat-val">${scores.peg.toFixed(2)} · ${stock.guidanceHistory.reliabilityScore}/100</span>
                    </div>
                  </div>
                  ${showScoresCols || (stock.concallIndex && stock.concallIndex.congrats !== undefined) ? `
                    <div class="mini-scores-strip">
                      ${showScoresCols ? `
                        ${renderMiniScorePill("M", scores.momentum)}
                        ${renderMiniScorePill("Q", scores.quality)}
                        ${renderMiniScorePill("V", scores.value)}
                      ` : ""}
                      ${stock.concallIndex && stock.concallIndex.congrats !== undefined ? `<a class="mscore-concall ${stock.concallIndex.congrats >= 5 ? "is-good" : stock.concallIndex.congrats >= 2 ? "is-mid" : "is-low"}" href="#stock/${stock.slug}?concall=1">Congrats ${stock.concallIndex.congrats}</a>` : ""}
                    </div>
                  ` : ""}
                  <div class="cell-actions">
                    <a class="btn btn-primary btn-sm" href="#stock/${stock.slug}?forecast=1">${ICON_SLIDERS} Forecast</a>
                    <a class="btn btn-secondary btn-sm" href="#stock/${stock.slug}">Brief</a>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        `}
      ` : renderTrackRecordTable()}
    `;
  }

  function renderTrackRecordTable() {
    return `
      <div class="table-card screener-desktop-table">
        <div class="table-scroll">
          <table class="screener-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>FY26 projected</th>
                <th>FY26 delivered</th>
                <th>Reliability</th>
                <th>Order book</th>
                <th>FY27 H1 progress</th>
                <th class="is-num">Source</th>
              </tr>
            </thead>
            <tbody>
              ${STOCKS.map((stock) => {
                const m = computeDerivedMetrics(stock);
                const tr = stock.trackRecord;
                const gh = stock.guidanceHistory;
                const pct = tr.fy27TargetMidCr
                  ? Math.min(100, roundTo((tr.h1ActualCr / tr.fy27TargetMidCr) * 100, 1))
                  : null;
                const relCls = gh.reliabilityScore >= 80 ? "pill-raised" : gh.reliabilityScore >= 60 ? "pill-maintained" : "pill-warn";
                return `
                  <tr>
                    <td>
                      <a class="table-company-link" href="#stock/${stock.slug}">${escapeHtml(stock.name)}</a>
                    </td>
                    <td style="max-width:200px;">${escapeHtml(tr.fy26Projected)}</td>
                    <td><strong>${escapeHtml(tr.fy26Delivered)}</strong></td>
                    <td><span class="pill ${relCls} mono">${gh.reliabilityScore}/100</span></td>
                    <td>${renderOrderBookCell(stock, m)}</td>
                    <td>
                      ${pct !== null ? `
                        <div class="progress-wrap">
                          <strong class="mono">₹${formatInr(tr.h1ActualCr)} Cr</strong>
                          <span class="table-company-sub"> / ${escapeHtml(tr.fy27TargetLabel)}</span>
                          <div class="progress-track" aria-hidden="true">
                            <div class="progress-fill ${pct >= 50 ? "is-ahead" : ""}" style="width:${pct}%"></div>
                          </div>
                          <span class="progress-caption">${pct.toFixed(1)}% in H1</span>
                        </div>
                      ` : `
                        <strong class="mono">₹${formatInr(tr.h1ActualCr)} Cr</strong>
                        <span class="table-company-sub" style="display:block;">${escapeHtml(tr.fy27TargetLabel)}</span>
                      `}
                    </td>
                    <td class="is-num">
                      <a class="ext-link" href="${escapeHtml(stock.sources.transcriptUrl)}" target="_blank" rel="noopener noreferrer" style="font-family:var(--font-sans);font-size:12px;">Transcript ${ICON_EXT}</a>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="screener-mobile-cards">
        ${STOCKS.map((stock) => {
          const tr = stock.trackRecord;
          const pct = tr.fy27TargetMidCr
            ? Math.min(100, roundTo((tr.h1ActualCr / tr.fy27TargetMidCr) * 100, 1))
            : null;
          const verdictClass = tr.fy26Verdict === "Beat"
            ? "pill-raised"
            : tr.fy26Verdict === "Met"
              ? "pill-maintained"
              : tr.fy26Verdict === "No guide"
                ? "pill-none"
                : "pill-warn";
          return `
            <article class="screener-m-card">
              <div class="screener-m-top">
                <div>
                  <a class="table-company-link" href="#stock/${stock.slug}">${escapeHtml(stock.name)}</a>
                  <span class="table-company-sub">${escapeHtml(stock.ticker)}</span>
                </div>
                <span class="pill ${verdictClass}">${escapeHtml(tr.fy26Verdict)}</span>
              </div>
              <div style="font-size:12.5px;">
                <div><span style="color:var(--ink-muted);">FY26 projected:</span> ${escapeHtml(tr.fy26Projected)}</div>
                <div><span style="color:var(--ink-muted);">FY26 delivered:</span> <strong>${escapeHtml(tr.fy26Delivered)}</strong></div>
              </div>
              ${pct !== null ? `
                <div>
                  <div style="font-size:12px;font-weight:600;" class="mono">H1 FY27: ₹${formatInr(tr.h1ActualCr)} Cr / ${escapeHtml(tr.fy27TargetLabel)} (${pct.toFixed(1)}%)</div>
                  <div class="progress-track"><div class="progress-fill ${pct >= 50 ? "is-ahead" : ""}" style="width:${pct}%"></div></div>
                </div>
              ` : `<div style="font-size:12px;color:var(--ink-secondary);">${escapeHtml(tr.h1Note)}</div>`}
              <div class="cell-actions">
                <a class="btn btn-secondary btn-sm" href="#stock/${stock.slug}">Open brief &amp; forecast</a>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function bindScreenerEvents() {
    document.querySelectorAll("[data-screener-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.screenerTab = btn.dataset.screenerTab;
        render();
      });
    });

    const toggle1yBtn = document.getElementById("toggle-screener-1yret");
    if (toggle1yBtn) {
      toggle1yBtn.addEventListener("click", () => {
        state.screenerShow1yReturn = !state.screenerShow1yReturn;
        render();
      });
    }
    const toggleScoresBtn = document.getElementById("toggle-screener-scores");
    if (toggleScoresBtn) {
      toggleScoresBtn.addEventListener("click", () => {
        state.screenerShowScores = !state.screenerShowScores;
        render();
      });
    }
    const toggleFiltersBtn = document.getElementById("toggle-filters-btn");
    if (toggleFiltersBtn) {
      toggleFiltersBtn.addEventListener("click", () => {
        state.filtersOpen = !state.filtersOpen;
        render();
      });
    }
    const closeFiltersBtn = document.getElementById("close-filters-btn");
    if (closeFiltersBtn) {
      closeFiltersBtn.addEventListener("click", () => {
        state.filtersOpen = false;
        render();
      });
    }

    document.querySelectorAll("[data-sort-col]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const col = btn.dataset.sortCol;
        if (state.screenerSortCol === col) {
          state.screenerSortDir = state.screenerSortDir === "asc" ? "desc" : "asc";
        } else {
          state.screenerSortCol = col;
          // Sensible defaults: A-Z for name, low-to-high for PE / Fwd PE / Median discount / PEG / Debt, high-to-low for growth/returns/OB/reliability/ROE/ROCE
          state.screenerSortDir = ["name", "pe", "fwd_pe", "median_pe", "peg", "debt"].includes(col) ? "asc" : "desc";
        }
        render();
      });
    });

    document.querySelectorAll("[data-preset-field]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const field = btn.dataset.presetField;
        const val = btn.dataset.presetVal;
        state[field] = String(state[field]) === val ? "" : val;
        render();
      });
    });

    document.querySelectorAll("[data-bool-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.boolFilter;
        state[key] = !state[key];
        render();
      });
    });

    document.querySelectorAll("[data-remove-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearSingleFilter(btn.dataset.removeFilter);
        render();
      });
    });

    const bindNumInput = (id, stateKey) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", () => {
        state[stateKey] = el.value;
        render();
        const ref = document.getElementById(id);
        if (ref) { ref.focus(); ref.setSelectionRange(ref.value.length, ref.value.length); }
      });
    };
    bindNumInput("min-growth-input", "minGrowth");
    bindNumInput("min-1y-return-input", "min1yReturn");
    bindNumInput("max-pe-input", "maxPe");
    bindNumInput("max-fwd-pe-input", "maxFwdPe");
    bindNumInput("max-peg-input", "maxPeg");
    bindNumInput("min-roe-input", "minRoe");
    bindNumInput("min-roce-input", "minRoce");

    const secSel = document.getElementById("sector-filter-select");
    if (secSel) {
      secSel.addEventListener("change", () => {
        state.sectorFilter = secSel.value;
        render();
      });
    }

    const resetAction = () => { resetAllFilters(); render(); };
    ["reset-filters-btn", "empty-reset-btn", "inline-clear-filters"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", resetAction);
    });
  }

  // ---------- 3. FACE-OFF COMPARE ARENA ----------
  function getComparePresetPairs() {
    return [
      { label: "HAL · BEL · Solar (Defence)", slugs: ["hindustan-aeronautics", "bharat-electronics", "solar-industries"] },
      { label: "Infosys vs TCS (IT Giants)", slugs: ["infosys", "tcs"] },
      { label: "L&T vs KEC (Infra EPC)", slugs: ["larsen-and-toubro", "kec-international"] },
      { label: "TD Power vs ZenTech", slugs: ["td-power-systems", "zen-technologies"] },
      { label: "EMS 3-Way (Syrma · Avalon · Kaynes)", slugs: ["syrma-sgs", "avalon-technologies", "kaynes-technology"] }
    ];
  }

  function evaluateCompareStock(stock) {
    const m = computeDerivedMetrics(stock);
    const scores = computeStockScores(stock, m);
    const fc4 = computeFourChecks(stock, m, scores);
    const model = createDefaultForecastModel(stock);

    if (state.compareHalfGrowth) {
      model.revRates.forEach((r) => { r.value = roundTo(r.defaultValue * 0.5, 1); });
    }
    if (state.compareMedianPe) {
      const med = stock.peHistory.median;
      model.exitPes = [med, med, med];
    }

    const fc = calculateForecast(stock, model);
    const fy29 = fc[2];
    const fy29Mult = stock.price > 0 && fy29.impliedPrice > 0 ? roundTo(fy29.impliedPrice / stock.price, 1) : 0;
    const rr = computeRiskReward(stock, createDefaultForecastModel(stock));

    const tr = stock.trackRecord;
    const donePct = tr && tr.fy27TargetMidCr && tr.h1ActualCr ? Math.round((tr.h1ActualCr / tr.fy27TargetMidCr) * 100) : null;
    const redCount = (stock.flags && stock.flags.red) ? stock.flags.red.length : 0;
    const congrats = stock.concallIndex?.congrats ?? 0;
    const pushback = stock.concallIndex?.skepticism?.score ?? 5;
    const peDiff = m.peVsMedianPct ?? 0;
    const peTag = peDiff <= -10 ? "Cheap" : peDiff >= 10 ? "Expensive" : "Fair";

    return {
      stock, m, scores, fc4, fy29, fy29Mult, rr,
      donePct, redCount, congrats, pushback, peDiff, peTag
    };
  }

  function findWinners(evals, getter, higherIsBetter = true) {
    const vals = evals.map(getter);
    const finite = vals.filter((v) => typeof v === "number" && Number.isFinite(v));
    if (finite.length < 2) return evals.map(() => false);
    const best = higherIsBetter ? Math.max(...finite) : Math.min(...finite);
    const allEqual = finite.every((v) => Math.abs(v - best) < 1e-6);
    if (allEqual) return evals.map(() => false);
    return vals.map((v) => typeof v === "number" && Number.isFinite(v) && Math.abs(v - best) < 1e-6);
  }

  const EXTRA_FACEOFF_METRICS = [
    {
      key: "momentum",
      label: "Momentum Score",
      getter: (e) => e.scores.momentum,
      higherIsBetter: true,
      render: (e) => `<span class="score-col-pill ${e.scores.momentum >= 70 ? "is-good" : e.scores.momentum >= 45 ? "is-mid" : "is-low"}">${e.scores.momentum}</span>`
    },
    {
      key: "quality",
      label: "Quality Score",
      getter: (e) => e.scores.quality,
      higherIsBetter: true,
      render: (e) => `<span class="score-col-pill ${e.scores.quality >= 70 ? "is-good" : e.scores.quality >= 45 ? "is-mid" : "is-low"}">${e.scores.quality}</span>`
    },
    {
      key: "value",
      label: "Value Score",
      getter: (e) => e.scores.value,
      higherIsBetter: true,
      render: (e) => `<span class="score-col-pill ${e.scores.value >= 70 ? "is-good" : e.scores.value >= 45 ? "is-mid" : "is-low"}">${e.scores.value}</span>`
    },
    {
      key: "peg",
      label: "3Y PEG",
      getter: (e) => e.scores.peg,
      higherIsBetter: false,
      render: (e) => `<strong class="fo-val">${e.scores.peg.toFixed(2)}×</strong>`
    },
    {
      key: "roe",
      label: "ROE",
      getter: (e) => e.stock.fundamentals.roePct,
      higherIsBetter: true,
      render: (e) => `<strong class="fo-val">${e.stock.fundamentals.roePct.toFixed(1)}%</strong>`
    },
    {
      key: "roce",
      label: "ROCE",
      getter: (e) => e.stock.fundamentals.rocePct,
      higherIsBetter: true,
      render: (e) => `<strong class="fo-val">${e.stock.fundamentals.rocePct.toFixed(1)}%</strong>`
    },
    {
      key: "debt",
      label: "Debt / Equity",
      getter: (e) => e.stock.fundamentals.debtToEquity,
      higherIsBetter: false,
      render: (e) => `<strong class="fo-val">${e.stock.fundamentals.debtToEquity.toFixed(2)}</strong>`
    },
    {
      key: "pushback",
      label: "Concall Pushback",
      getter: (e) => e.pushback,
      higherIsBetter: false,
      render: (e) => `<span class="skeptic-level-pill ${e.pushback <= 4 ? "is-low" : e.pushback <= 6 ? "is-mid" : "is-high"}">Pushback ${e.pushback}</span>`
    }
  ];

  function renderComparePage() {
    const slugs = (state.compareSlugs || []).filter((s) => Boolean(getStockBySlug(s)));
    const activeSlugs = slugs.length >= 2 ? slugs.slice(0, 3) : ["td-power-systems", "zen-technologies"];
    state.compareSlugs = activeSlugs;
    const evals = activeSlugs.map((sl) => evaluateCompareStock(getStockBySlug(sl)));

    const baseRows = [
      {
        label: "FY27 revenue guidance",
        winners: findWinners(evals, (e) => e.stock.guidance.sortGrowthPct ?? -1, true),
        render: (e) => {
          const g = e.stock.guidance.status === "none" ? "No guide" : formatGuidanceMidpoint(e.stock);
          return `<strong class="fo-big ${e.stock.guidance.status === "none" ? "" : "cagr-up"}">${escapeHtml(g)}</strong>`;
        }
      },
      {
        label: "3Y return forecast",
        winners: findWinners(evals, (e) => e.fy29.priceCagr, true),
        render: (e) => {
          const c = formatCagrDisplay(e.fy29.priceCagr);
          const cls = e.fy29.priceCagr >= 0 ? "cagr-up" : "cagr-down";
          return `<strong class="fo-big ${cls}">${c.text}</strong>`;
        }
      },
      {
        label: "FY27 target progress",
        winners: findWinners(evals, (e) => e.donePct ?? -1, true),
        render: (e) => {
          if (e.donePct === null) return `<strong class="fo-val" style="color:var(--ink-muted);">NA</strong>`;
          const tag = e.donePct >= 46 ? "On track" : "Catch-up";
          const cls = e.donePct >= 46 ? "is-easy" : "is-hard";
          return `<strong class="fo-val">${e.donePct}%</strong> <span class="h2-verdict-pill ${cls}">${tag}</span>`;
        }
      },
      {
        label: "Order book",
        winners: findWinners(evals, (e) => e.m.orderBookCoverage ?? -1, true),
        render: (e) => {
          if (!e.stock.orderBook?.hasOrderBook || e.m.orderBookCoverage === null) {
            return `<strong class="fo-val" style="color:var(--ink-muted);">NA</strong>`;
          }
          return `<strong class="fo-val">₹${formatInr(e.stock.orderBook.amountCr)} Cr</strong><span class="fo-sub">${e.m.orderBookCoverage.toFixed(1)}× TTM sales</span>`;
        }
      },
      {
        label: "Valuation (TTM P/E)",
        winners: findWinners(evals, (e) => e.peDiff, false),
        render: (e) => {
          const diffStr = e.peDiff <= 0 ? `${Math.abs(e.peDiff).toFixed(0)}% below med.` : `+${e.peDiff.toFixed(0)}% vs med.`;
          return `<strong class="fo-val">${e.m.trailingPe.toFixed(1)}×</strong><span class="fo-sub">${diffStr}</span>`;
        }
      },
      {
        label: "Reliability",
        winners: findWinners(evals, (e) => e.stock.guidanceHistory.reliabilityScore, true),
        render: (e) => {
          const rel = e.stock.guidanceHistory.reliabilityScore;
          const cls = rel >= 80 ? "pill-raised" : rel >= 60 ? "pill-maintained" : "pill-warn";
          return `<span class="pill ${cls}">${rel}/100</span>`;
        }
      },
      {
        label: "Congrats Index",
        winners: findWinners(evals, (e) => e.congrats, true),
        render: (e) => {
          const cgCls = e.congrats >= 5 ? "is-good" : e.congrats >= 2 ? "is-mid" : "is-low";
          return `<span class="score-col-pill ${cgCls}">${e.congrats}</span>`;
        }
      }
    ];

    const extraRows = (state.compareExtraMetrics || [])
      .map((k) => EXTRA_FACEOFF_METRICS.find((m) => m.key === k))
      .filter(Boolean)
      .map((m) => ({
        key: m.key,
        label: m.label,
        isExtra: true,
        winners: findWinners(evals, m.getter, m.higherIsBetter),
        render: m.render
      }));

    const rows = [...baseRows, ...extraRows];
    const winCounts = evals.map((_, i) => rows.reduce((acc, r) => acc + (r.winners[i] ? 1 : 0), 0));
    const maxWins = Math.max(...winCounts);
    const presets = getComparePresetPairs();

    return `
      <section class="faceoff-head">
        <h1 class="page-title" style="margin:0;">Face-Off</h1>
        <div class="fo-stress-bar" role="group" aria-label="Shared stress tests">
          <span class="fo-stress-lbl">Stress-test:</span>
          <button type="button" class="scenario-btn ${state.compareHalfGrowth ? "is-active" : ""}" id="fo-half-btn" aria-pressed="${state.compareHalfGrowth}">Half growth</button>
          <button type="button" class="scenario-btn ${state.compareMedianPe ? "is-active" : ""}" id="fo-medpe-btn" aria-pressed="${state.compareMedianPe}">Median P/E</button>
        </div>
      </section>

      <div class="fo-presets-row">
        ${presets.map((p) => {
          const isCur = p.slugs.join(",") === activeSlugs.join(",");
          return `<button type="button" class="chip ${isCur ? "is-active" : ""}" data-fo-preset="${p.slugs.join(",")}">${escapeHtml(p.label)}</button>`;
        }).join("")}
        ${activeSlugs.length < 3 ? `<button type="button" class="btn btn-secondary btn-sm" id="fo-add-slot">+ Add 3rd stock</button>` : ""}
      </div>

      <section class="fo-board-card">
        <div class="fo-scroll">
          <table class="fo-table cols-${evals.length}">
            <thead>
              <tr>
                <th class="fo-metric-col">Metric</th>
                ${evals.map((e, idx) => {
                  const isLead = winCounts[idx] === maxWins && winCounts.filter((w) => w === maxWins).length === 1;
                  const pct = rows.length > 0 ? Math.round((winCounts[idx] / rows.length) * 100) : 0;
                  return `
                    <th class="fo-stock-th ${isLead ? "is-leader" : ""}">
                      <div class="fo-picker-row">
                        <select class="fo-select" data-fo-slot="${idx}" aria-label="Choose stock ${idx + 1}">
                          ${STOCKS.map((st) => `<option value="${st.slug}" ${st.slug === e.stock.slug ? "selected" : ""}>${escapeHtml(st.name)}</option>`).join("")}
                        </select>
                        ${evals.length > 2 ? `<button type="button" class="fo-remove-btn" data-fo-remove="${idx}" title="Remove column">✕</button>` : ""}
                      </div>
                      <div class="fo-score-banner ${isLead ? "is-leader" : ""}">
                        <div class="fo-score-top">
                          <span class="fo-wins-big">${isLead ? "★ " : ""}${winCounts[idx]} <small>/ ${rows.length} wins</small></span>
                          <span class="fo-price-tag">₹${formatInr(e.stock.price, 0)}</span>
                        </div>
                        <div class="fo-win-bar"><div class="fo-win-fill ${isLead ? "is-leader" : ""}" style="width:${pct}%"></div></div>
                      </div>
                    </th>
                  `;
                }).join("")}
              </tr>
            </thead>
            <tbody>
              ${rows.map((r) => `
                <tr>
                  <td class="fo-metric-td">
                    <div class="fo-metric-label-row">
                      <strong>${r.label}</strong>
                      ${r.isExtra ? `<button type="button" class="fo-rm-metric" data-fo-metric="${r.key}" title="Remove ${r.label}">×</button>` : ""}
                    </div>
                  </td>
                  ${evals.map((e, idx) => `
                    <td class="fo-val-td ${r.winners[idx] ? "is-winner" : ""}">
                      ${r.winners[idx] ? `<span class="fo-win-dot" title="Winner">★</span>` : ""}
                      ${r.render(e)}
                    </td>
                  `).join("")}
                </tr>
              `).join("")}
              <tr class="fo-action-row">
                <td class="fo-metric-td"><strong>Next step</strong></td>
                ${evals.map((e) => `
                  <td class="fo-val-td">
                    <div style="display:flex;gap:7px;flex-wrap:wrap;">
                      <a class="btn btn-primary btn-sm" href="#stock/${e.stock.slug}?forecast=1">${ICON_SLIDERS} Forecast</a>
                      <a class="btn btn-secondary btn-sm" href="#stock/${e.stock.slug}">Full report</a>
                    </div>
                  </td>
                `).join("")}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div class="fo-add-metrics-bar" aria-label="Add extra comparison metrics">
        <span class="fo-stress-lbl">+ Add metrics:</span>
        ${EXTRA_FACEOFF_METRICS.map((m) => {
          const active = (state.compareExtraMetrics || []).includes(m.key);
          return `<button type="button" class="chip ${active ? "is-active" : ""}" data-fo-metric="${m.key}">${active ? "✓ " : "+ "}${m.label}</button>`;
        }).join("")}
      </div>
    `;
  }

  function bindCompareEvents() {
    const halfBtn = document.getElementById("fo-half-btn");
    if (halfBtn) {
      halfBtn.addEventListener("click", () => {
        state.compareHalfGrowth = !state.compareHalfGrowth;
        render();
      });
    }
    const medBtn = document.getElementById("fo-medpe-btn");
    if (medBtn) {
      medBtn.addEventListener("click", () => {
        state.compareMedianPe = !state.compareMedianPe;
        render();
      });
    }
    document.querySelectorAll("[data-fo-metric]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.foMetric;
        const cur = state.compareExtraMetrics || [];
        if (cur.includes(key)) {
          state.compareExtraMetrics = cur.filter((k) => k !== key);
        } else {
          state.compareExtraMetrics = [...cur, key];
        }
        render();
      });
    });
    document.querySelectorAll("[data-fo-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.compareSlugs = btn.dataset.foPreset.split(",");
        navigate(`#compare/${state.compareSlugs.join(",")}`);
      });
    });
    document.querySelectorAll("[data-fo-slot]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const idx = Number(sel.dataset.foSlot);
        const next = [...state.compareSlugs];
        next[idx] = sel.value;
        state.compareSlugs = next;
        navigate(`#compare/${next.join(",")}`);
      });
    });
    document.querySelectorAll("[data-fo-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.foRemove);
        const next = state.compareSlugs.filter((_, i) => i !== idx);
        state.compareSlugs = next;
        navigate(`#compare/${next.join(",")}`);
      });
    });
    const addSlot = document.getElementById("fo-add-slot");
    if (addSlot) {
      addSlot.addEventListener("click", () => {
        const pick = STOCKS.find((s) => !state.compareSlugs.includes(s.slug));
        if (pick) {
          state.compareSlugs = [...state.compareSlugs, pick.slug];
          navigate(`#compare/${state.compareSlugs.join(",")}`);
        }
      });
    }
  }

  // ---------- 4. MY THESIS (LIVING SAVED WATCHLIST) ----------
  function renderSavedPage() {
    const savedStocks = STOCKS.filter((s) => state.savedSlugs.includes(s.slug));
    if (savedStocks.length === 0) {
      return `
        <div class="empty-state">
          <h2>Your thesis list is empty</h2>
          <p>Save any stock — or click “Save to My Thesis” inside a P&amp;L Forecast — to track your return assumptions, buy triggers, and live thesis health here.</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <a class="btn btn-primary" href="#screener">Open Screener</a>
            <a class="btn btn-secondary" href="#compare">Try Face-Off</a>
          </div>
        </div>
      `;
    }

    const faceOffHref = savedStocks.length >= 2
      ? `#compare/${savedStocks.slice(0, 3).map((s) => s.slug).join(",")}`
      : "#compare";

    return `
      <section class="faceoff-head" style="margin-bottom:16px;">
        <div>
          <h1 class="page-title" style="margin-bottom:4px;">My Thesis</h1>
          <p class="page-subtitle" style="margin:0;">${savedStocks.length} ${savedStocks.length === 1 ? "stock" : "stocks"} with your saved forecast assumptions &amp; live health status.</p>
        </div>
        ${savedStocks.length >= 2 ? `<a class="btn btn-primary btn-sm" href="${faceOffHref}">Face-Off my saved stocks →</a>` : ""}
      </section>

      <div class="thesis-grid">
        ${savedStocks.map((stock) => {
          const m = computeDerivedMetrics(stock);
          const scores = computeStockScores(stock, m);
          const fc4 = computeFourChecks(stock, m, scores);
          const saved = state.thesisBySlug[stock.slug] || null;
          const redCount = (stock.flags && stock.flags.red) ? stock.flags.red.length : 0;
          const pushback = stock.concallIndex?.skepticism?.score ?? 5;

          const health = (fc4.passCount >= 3 && redCount <= 1 && pushback <= 5)
            ? { label: "Thesis intact", cls: "is-easy", dot: "●" }
            : (redCount >= 3 || pushback >= 7)
              ? { label: "Re-check thesis", cls: "is-hard", dot: "●" }
              : { label: "Watch closely", cls: "is-mid", dot: "●" };

          const expCagr = saved && saved.fy29Cagr !== null ? saved.fy29Cagr : scores.fy29Cagr;
          const expPrice = saved && saved.fy29Price ? saved.fy29Price : Math.round(scores.fy29Price);
          const revAssump = saved ? saved.revCagr : scores.rev3yCagr;
          const peAssump = saved ? saved.exitPe : m.trailingPe;
          const priceMove = saved && saved.savedPrice > 0
            ? roundTo(((stock.price - saved.savedPrice) / saved.savedPrice) * 100, 1)
            : null;
          const noteVal = saved ? (saved.note || "") : "";

          return `
            <article class="thesis-card">
              <div class="thesis-top">
                <div>
                  <a class="thesis-name" href="#stock/${stock.slug}">${escapeHtml(stock.name)}</a>
                  <span class="thesis-price">₹${formatInr(stock.price, 2)} · ${m.trailingPe.toFixed(1)}× P/E${priceMove !== null ? ` · <span class="${priceMove >= 0 ? "cagr-up" : "cagr-down"}">${priceMove >= 0 ? "+" : ""}${priceMove}% since saved</span>` : ""}</span>
                </div>
                <span class="h2-verdict-pill ${health.cls}">${health.dot} ${health.label}</span>
              </div>

              <div class="thesis-assump-strip">
                <div>
                  <span class="cell-stat-label">${saved ? "Your 3Y rev. growth" : "Default 3Y rev."}</span>
                  <strong class="thesis-metric">${revAssump}%/yr</strong>
                </div>
                <div>
                  <span class="cell-stat-label">${saved ? "Your exit P/E" : "Current P/E"}</span>
                  <strong class="thesis-metric">${peAssump}×</strong>
                </div>
                <div>
                  <span class="cell-stat-label">FY29 forecast</span>
                  <strong class="thesis-metric ${expCagr >= 0 ? "cagr-up" : "cagr-down"}">${expCagr !== null ? (expCagr >= 0 ? "+" : "") + expCagr.toFixed(0) + "%/yr" : "—"} (₹${formatInr(expPrice, 0)})</strong>
                </div>
                <div>
                  <span class="cell-stat-label">Quick check</span>
                  <strong class="thesis-metric">${fc4.passCount}/4 green</strong>
                </div>
              </div>

              <div class="thesis-note-wrap">
                <label class="thesis-note-lbl" for="thesis-note-${stock.slug}">My note / buy trigger</label>
                <input
                  id="thesis-note-${stock.slug}"
                  type="text"
                  class="thesis-note-input"
                  data-thesis-note="${stock.slug}"
                  value="${escapeHtml(noteVal)}"
                  placeholder="e.g. Buy if Q3 stays on pace or P/E dips near median…"
                >
              </div>

              <div class="thesis-foot">
                <div style="display:flex;gap:7px;flex-wrap:wrap;">
                  <a class="btn btn-primary btn-sm" href="#stock/${stock.slug}?forecast=1">${ICON_SLIDERS} Update forecast</a>
                  <a class="btn btn-secondary btn-sm" href="#compare/${stock.slug},${(stock.compareWith && stock.compareWith[0]) || "td-power-systems"}">Face-Off</a>
                </div>
                <button type="button" class="btn btn-ghost btn-sm" data-toggle-save="${stock.slug}">Remove</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function bindSavedEvents() {
    bindSaveButtons();
    document.querySelectorAll("[data-thesis-note]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const slug = inp.dataset.thesisNote;
        const prev = state.thesisBySlug[slug] || {};
        state.thesisBySlug[slug] = { ...prev, note: inp.value };
        persistThesisMap();
      });
    });
  }

  // ---------- 4. COMPANY DETAIL & VISUAL COCKPIT ----------
  function renderPriceChartSection(stock) {
    const rangeKey = state.priceRangeBySlug[stock.slug] || "1Y";
    const showDma = Boolean(state.showDmaBySlug[stock.slug]);
    const ph = stock.priceHistory1Y;
    const hasDma = typeof ph.dma50 === "number" || typeof ph.dma200 === "number";
    const chartData = renderInteractivePriceChartSvg(stock, rangeKey);
    const rocClass = chartData.isUp ? "cagr-up" : "cagr-down";
    return `
      <div class="price-chart-top">
        <div class="price-chart-readout">
          <span class="chart-hover-price" id="chart-hover-price">₹${formatInr(chartData.endPrice, 2)}</span>
          <span class="chart-hover-date" id="chart-hover-date">${formatShortDate(chartData.endDate)}</span>
          <span class="chart-period-roc ${rocClass}">${chartData.periodRoc >= 0 ? "+" : ""}${chartData.periodRoc.toFixed(1)}% (${rangeKey})</span>
        </div>
        <div class="price-chart-controls">
          ${hasDma ? `
            <button type="button" class="dma-toggle-btn ${showDma ? "is-active" : ""}" id="toggle-dma-btn" aria-pressed="${showDma}" title="Show or hide 50 DMA and 200 DMA lines">50/200 DMA</button>
          ` : ""}
          <div class="mini-toggle" role="group" aria-label="Price chart timeframe">
            ${["3M", "6M", "1Y"].map((tf) => `
              <button type="button" class="mini-toggle-btn ${rangeKey === tf ? "is-active" : ""}" data-price-range="${tf}">${tf}</button>
            `).join("")}
          </div>
          <button type="button" class="formula-link-btn" id="toggle-formula-btn" aria-expanded="${Boolean(state.showFormulaBySlug[stock.slug])}">How scores work →</button>
        </div>
      </div>
      <div class="price-svg-wrap" id="price-svg-wrap">${chartData.svg}</div>
      <div class="price-chart-foot">
        <span>52W Low ₹${formatInr(stock.fundamentals.low52W)}</span>
        ${hasDma && showDma ? `
          <span class="dma-legend">
            ${typeof ph.dma50 === "number" ? `<span class="dma-leg-item"><span class="dma-swatch is-50"></span>50 DMA ₹${formatInr(ph.dma50, 0)}</span>` : ""}
            ${typeof ph.dma200 === "number" ? `<span class="dma-leg-item"><span class="dma-swatch is-200"></span>200 DMA ₹${formatInr(ph.dma200, 0)}</span>` : ""}
          </span>
        ` : `
          <span>12M ${ph.roc12mPct >= 0 ? "+" : ""}${ph.roc12mPct.toFixed(0)}% · 6M ${ph.roc6mPct >= 0 ? "+" : ""}${ph.roc6mPct.toFixed(0)}%</span>
        `}
        <span>52W High ₹${formatInr(stock.fundamentals.high52W)}</span>
      </div>
    `;
  }

  function renderTargetProgress(stock) {
    const tr = stock.trackRecord;
    if (!tr || !tr.fy27TargetMidCr || !tr.h1ActualCr) return "";
    const targetCr = tr.fy27TargetMidCr;
    const doneCr = tr.h1ActualCr;
    const leftCr = Math.max(0, targetCr - doneCr);
    const donePct = clamp(roundTo((doneCr / targetCr) * 100, 0), 0, 100);
    const leftPct = Math.max(0, 100 - donePct);

    // Quarter-aware: works seamlessly for Q1 (1), H1 (2), or 9M (3)
    const quartersDone = tr.quartersDone || 2;
    const periodTag = quartersDone === 1 ? "Q1" : quartersDone === 2 ? "H1" : "9M";
    const expectedPct = quartersDone * 25;
    const gap = donePct - expectedPct;

    let status, comment;
    if (gap >= 2) {
      status = { label: "Ahead of pace", cls: "is-easy" };
      comment = `Ahead of pace to reach ₹${formatInr(targetCr)} Cr`;
    } else if (gap >= -4) {
      status = { label: "On track", cls: "is-easy" };
      comment = `Right on track to reach ₹${formatInr(targetCr)} Cr`;
    } else if (gap >= -8) {
      status = { label: "Slightly behind", cls: "is-mid" };
      comment = `Needs a slightly stronger finish to hit ₹${formatInr(targetCr)} Cr`;
    } else {
      status = { label: "Catch-up needed", cls: "is-hard" };
      comment = `Needs a much stronger ${quartersDone === 2 ? "H2" : "finish"} to hit ₹${formatInr(targetCr)} Cr`;
    }

    return `
      <div class="target-prog-box" aria-label="FY27 target progress">
        <div class="tp-top-row">
          <div class="tp-title-wrap">
            <span class="tp-title">FY27 target progress</span>
            <span class="h2-verdict-pill ${status.cls}">${status.label}</span>
          </div>
          <span class="tp-figures"><strong>₹${formatInr(Math.round(doneCr))} Cr</strong> / ₹${formatInr(targetCr)} Cr</span>
        </div>
        <div class="tp-bar-track" role="img" aria-label="${donePct}% done in ${periodTag}, ${leftPct}% remaining">
          <div class="tp-bar-fill ${status.cls}" style="width:${donePct}%"></div>
          <div class="tp-bar-tick" style="left:${expectedPct}%" title="${expectedPct}% expected after ${periodTag}"></div>
        </div>
        <div class="tp-foot-row">
          <span class="tp-split"><strong>${donePct}% done</strong> (${periodTag}) · <strong>${leftPct}% left</strong> (₹${formatInr(Math.round(leftCr))} Cr)</span>
          <span class="tp-comment">${comment}</span>
        </div>
      </div>
    `;
  }

  function renderDeliveryMatrix(stock) {
    const gh = stock.guidanceHistory;
    const relCls = gh.reliabilityScore >= 80 ? "is-high" : gh.reliabilityScore >= 60 ? "is-mid" : "is-low";
    return `
      <section class="matrix-card" aria-label="Past guidance versus actual delivery table">
        <div class="matrix-head">
          <div>
            <h2 class="section-title" style="font-size:18px;">Past guidance vs. delivery</h2>
          </div>
          <div class="reliability-badge" title="Computed from multi-year & quarterly guidance beats vs misses">
            <span>Reliability</span>
            <span class="reliability-score ${relCls}">${gh.reliabilityScore}/100 · ${escapeHtml(gh.reliabilityLabel)}</span>
          </div>
        </div>

        <div class="delivery-matrix-wrap">
          <table class="delivery-matrix">
            <thead>
              <tr>
                <th>Metric</th>
                ${gh.periods.map((p) => `<th>${escapeHtml(p.period)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Guided</td>
                ${gh.periods.map((p) => `<td class="dm-guided">${escapeHtml(p.guided)}</td>`).join("")}
              </tr>
              <tr>
                <td>Actual</td>
                ${gh.periods.map((p) => `<td class="dm-actual">${escapeHtml(p.actual)}</td>`).join("")}
              </tr>
              <tr>
                <td>Result</td>
                ${gh.periods.map((p) => {
                  if (p.status === "progress") {
                    const w = Math.min(100, p.progressPct || 0);
                    return `
                      <td>
                        <div class="dm-prog-wrap">
                          <span class="dm-pill dm-beat">${escapeHtml(p.delta)}</span>
                          <div class="dm-prog-track"><div class="dm-prog-fill" style="width:${w}%"></div></div>
                        </div>
                      </td>
                    `;
                  }
                  const cls = p.status === "beat" ? "dm-beat"
                    : p.status === "met" ? "dm-met"
                      : p.status === "mixed" ? "dm-mixed"
                        : p.status === "miss" ? "dm-miss" : "dm-none";
                  return `<td><span class="dm-pill ${cls}">${escapeHtml(p.delta)}</span></td>`;
                }).join("")}
              </tr>
            </tbody>
          </table>
        </div>
        ${renderTargetProgress(stock)}
      </section>
    `;
  }

  function renderConcallTakeaways(stock) {
    const ci = stock.concallIndex;
    if (!ci || !ci.takeaways) return "";
    const cols = [
      { key: "pos", label: "Positive", items: ci.takeaways.positive || [] },
      { key: "neg", label: "Negative", items: ci.takeaways.negative || [] },
      { key: "neu", label: "Neutral", items: ci.takeaways.neutral || [] }
    ].filter((c) => c.items.length > 0);
    if (cols.length === 0) return "";

    return `
      <section id="concall-section" class="panel-card concall-card" aria-label="Latest earnings call takeaways">
        <div class="concall-head">
          <div class="concall-head-left">
            <h2 class="section-title" style="font-size:18px;">Latest earnings call</h2>
            <span class="concall-quarter-tag">${escapeHtml(stock.guidance.callLabel)}</span>
          </div>
          <div class="concall-head-right">
            ${ci.congrats !== undefined ? `
              <span class="concall-badge-wrap">
                <span class="concall-count-badge ${ci.congrats >= 5 ? "is-high" : ci.congrats >= 2 ? "is-mid" : "is-low"}">Congrats Index: ${ci.congrats}</span>
                <span class="th-info-wrap" tabindex="0" role="button" aria-label="About Congrats Index">
                  <span class="th-info-btn" aria-hidden="true">i</span>
                  <span class="th-tooltip" role="tooltip">
                    <span class="th-tt-title">Congrats Index</span>
                    <span class="th-tt-body">Exact uncapped count of how many times analysts said 'congratulations' to management in the latest earnings call. 5+ signals a strong quarter.</span>
                  </span>
                </span>
              </span>
            ` : ""}
            ${stock.sources.transcriptUrl ? `<a class="ext-link" href="${escapeHtml(stock.sources.transcriptUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:12px;">Transcript ${ICON_EXT}</a>` : ""}
            ${stock.sources.pptUrl ? `<a class="ext-link" href="${escapeHtml(stock.sources.pptUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:12px;">PPT ${ICON_EXT}</a>` : ""}
          </div>
        </div>

        <div class="concall-cols-grid cols-${cols.length}">
          ${cols.map((col) => `
            <div class="cc-col cc-col-${col.key}">
              <div class="cc-col-head cc-th-${col.key}"><span class="cc-dot cc-dot-${col.key}" aria-hidden="true"></span>${col.label}</div>
              <ul class="cc-col-list">
                ${col.items.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderSkepticismRadar(stock) {
    const sk = stock.concallIndex && stock.concallIndex.skepticism;
    if (!sk || !Array.isArray(sk.items) || sk.items.length === 0) return "";
    const lvlCls = sk.score <= 4 ? "is-low" : sk.score <= 6 ? "is-mid" : "is-high";

    return `
      <section id="skepticism-section" class="panel-card skeptic-card" aria-label="Skepticism from the concall">
        <div class="skeptic-head">
          <div class="skeptic-head-left">
            <h2 class="section-title" style="font-size:18px;">Skepticism from the concall</h2>
            <span class="skeptic-level-pill ${lvlCls}" title="Analyst pushback intensity on the latest earnings call (out of 10)">Pushback ${sk.score}</span>
          </div>
        </div>

        <div class="skeptic-grid">
          ${sk.items.map((it) => {
            const stCls = it.status === "ok" ? "is-ok" : it.status === "watch" ? "is-watch" : "is-risk";
            const stIcon = it.status === "ok" ? "✓" : it.status === "watch" ? "⏳" : "⚠";
            return `
              <article class="skeptic-item ${stCls}">
                <div class="skeptic-item-top">
                  <span class="skeptic-topic">${escapeHtml(it.topic)}</span>
                  <span class="skeptic-verdict ${stCls}">${stIcon} ${escapeHtml(it.verdict)}</span>
                </div>
                <div class="skeptic-qa">
                  <div class="skeptic-row is-q">
                    <span class="qa-badge is-q">Doubt</span>
                    <p class="skeptic-q">${escapeHtml(it.pushback)}</p>
                  </div>
                  <div class="skeptic-row is-a">
                    <span class="qa-badge is-a">Reply</span>
                    <p class="skeptic-a">${escapeHtml(it.defence)}</p>
                  </div>
                </div>
              </article>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function renderStockPage(stock) {
    const m = computeDerivedMetrics(stock);
    const scores = computeStockScores(stock, m);
    const activeFc = calculateForecast(stock, getForecastModel(stock));
    const fy27Col = activeFc[0];
    const fy27Mult = stock.price > 0 && fy27Col.impliedPrice > 0 ? roundTo(fy27Col.impliedPrice / stock.price, 1) : null;
    const isSaved = state.savedSlugs.includes(stock.slug);
    const isForecastOpen = Boolean(state.forecastOpenBySlug[stock.slug]);
    const showFormula = Boolean(state.showFormulaBySlug[stock.slug]);
    const pillClass = getGuidancePillClass(stock.guidance.status);

    const ind = stock.industryBenchmark;
    const peVsIndPct = roundTo(((m.trailingPe - ind.industryPe) / ind.industryPe) * 100, 0);
    const peVsIndCls = peVsIndPct <= 0 ? "pe-below" : "pe-above";
    const peVsIndText = peVsIndPct <= 0 ? `${Math.abs(peVsIndPct)}% below industry` : `+${peVsIndPct}% vs industry`;

    const f = stock.fundamentals;
    const promDeltaStr = f.promoter1YChange === 0
      ? "flat YoY"
      : `${f.promoter1YChange > 0 ? "+" : ""}${f.promoter1YChange.toFixed(1)} pp YoY`;

    const compareStocks = (stock.compareWith || []).map((slug) => getStockBySlug(slug)).filter(Boolean);

    return `
      <div class="breadcrumb-bar">
        <a class="back-link" href="#screener">${ICON_BACK} Screener</a>
        <button
          type="button"
          class="btn btn-secondary btn-sm btn-save ${isSaved ? "is-saved" : ""}"
          data-toggle-save="${stock.slug}"
          aria-pressed="${isSaved}"
        >${isSaved ? ICON_BOOKMARK_FILL : ICON_BOOKMARK} ${isSaved ? "Saved" : "Save"}</button>
      </div>

      <!-- 1. Stock Header + Price + P/E + 5Y P/E Range -->
      <header class="stock-hero">
        <div>
          <div class="stock-title-row">
            <h1 class="stock-name">${escapeHtml(stock.name)}</h1>
            <span class="stock-ticker-tag">NSE: ${escapeHtml(stock.ticker)}</span>
            <span class="pill ${pillClass}">${escapeHtml(stock.guidance.statusLabel)}</span>
          </div>
          <p class="stock-oneliner">${escapeHtml(stock.oneLiner)}</p>
        </div>

        <div class="quote-panel">
          <div class="quote-top-row">
            <div>
              <span class="quote-val">₹${formatInr(stock.price, 2)}</span>
              <span class="quote-label">Market Cap ₹${formatInr(stock.marketCapCr)} Cr</span>
            </div>
            <div style="text-align:right;">
              <span class="quote-val">${m.trailingPe.toFixed(1)}×</span>
              <span class="quote-label">TTM P/E</span>
            </div>
          </div>
          ${renderPeGauge(stock, m)}
        </div>
      </header>

      <!-- 2. Colorful Visual Forward Snapshot Strip -->
      <section class="guidance-strip" aria-label="Guidance, order book, forecast return, and industry benchmarks">
        <div class="guide-tile tile-guide">
          <span class="guide-tile-label">Revenue guidance</span>
          <span class="guide-tile-val val-guide">${escapeHtml(stock.guidance.status === "none" ? "NA" : formatGuidanceMidpoint(stock))}</span>
          <div class="guide-kv-list">
            ${(stock.guidance.lines || []).map((ln) => `
              <div class="guide-kv-row">
                <span class="guide-kv-k">${escapeHtml(ln.label)}:</span>
                <span class="guide-kv-v">${escapeHtml(ln.value)}</span>
              </div>
            `).join("")}
          </div>
        </div>
        <div class="guide-tile tile-ob">
          <span class="guide-tile-label">Order book</span>
          ${stock.orderBook && stock.orderBook.hasOrderBook ? `
            <span class="guide-tile-val val-ob">₹${formatInr(stock.orderBook.amountCr)} Cr</span>
            <span class="guide-tile-sub is-strong">${m.orderBookCoverage ? m.orderBookCoverage.toFixed(2) + "× TTM sales" : ""}</span>
          ` : `
            <span class="guide-tile-val val-na">NA</span>
          `}
        </div>
        <div class="guide-tile tile-return">
          <span class="guide-tile-label">1Y return forecast</span>
          <span class="guide-tile-val ${fy27Col.priceCagr >= 0 ? "val-up" : "val-down"}" id="top-fy27-return">${fy27Col.priceCagr !== null ? formatCagrDisplay(fy27Col.priceCagr, fy27Col.isAnnualized).text : "—"} <span class="val-unit">${fy27Col.isAnnualized ? "/yr" : "total"}</span></span>
          <span class="guide-tile-sub is-strong" id="top-fy27-mult">${fy27Mult !== null ? `${fy27Mult.toFixed(1)}× by FY27 (₹${formatInr(fy27Col.impliedPrice, 0)})` : ""}</span>
        </div>
        <div class="guide-tile tile-ind-g">
          <span class="guide-tile-label">Industry rev. CAGR (3–5Y)</span>
          <span class="guide-tile-val val-ind-g">${escapeHtml(ind.industryGrowthCagr)}</span>
          <span class="guide-tile-sub">${escapeHtml(ind.name)}</span>
        </div>
        <div class="guide-tile tile-ind-pe">
          <span class="guide-tile-label">Industry P/E</span>
          <span class="guide-tile-val val-ind-pe">${ind.industryPe.toFixed(1)}×</span>
          <span class="guide-tile-sub ${peVsIndCls}" style="font-weight:600;">${peVsIndText}</span>
        </div>
        <div class="guide-links-bar">
          <div class="guide-links-group">
            <a class="ext-link" href="${escapeHtml(stock.sources.transcriptUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(stock.guidance.callLabel)} ${ICON_EXT}</a>
            <a class="ext-link" href="${escapeHtml(stock.sources.pptUrl)}" target="_blank" rel="noopener noreferrer">PPT ${ICON_EXT}</a>
            <a class="ext-link" href="${escapeHtml(stock.sources.irUrl)}" target="_blank" rel="noopener noreferrer">IR ${ICON_EXT}</a>
          </div>
        </div>
      </section>

      <!-- 3. Compact Cockpit: Price Chart + 3 Score Rings on Top | Green & Red Flags -->
      <section class="cockpit-grid" aria-label="Scores, stock price chart, and governance flags">
        <div class="chart-scores-box">
          <div class="scores-bar" aria-label="Momentum Score, Quality Score, and Value Score out of 100">
            ${renderScoreRing("Momentum Score", scores.momentum, [
              { k: "12M Return", v: `${scores.roc12m >= 0 ? "+" : ""}${scores.roc12m.toFixed(1)}%` },
              { k: "6M Return", v: `${scores.roc6m >= 0 ? "+" : ""}${scores.roc6m.toFixed(1)}%` },
              { k: "Avg 12M & 6M ROC", v: `${scores.avgRoc >= 0 ? "+" : ""}${scores.avgRoc}%` }
            ])}
            ${renderScoreRing("Quality Score", scores.quality, [
              { k: "ROCE", v: `${f.rocePct}%` },
              { k: "ROE", v: `${f.roePct}%` },
              { k: "Debt / Equity", v: `${f.debtToEquity}` },
              { k: "EBITDA Margin", v: `${m.fy26EbitdaMargin}%` }
            ])}
            ${renderScoreRing("Value Score", scores.value, [
              { k: "TTM P/E", v: `${m.trailingPe.toFixed(1)}×` },
              { k: "3Y Rev. CAGR", v: `${scores.rev3yCagr}%` },
              { k: "Peter Lynch PEG", v: `${scores.peg}×` }
            ])}
          </div>
          ${showFormula ? `
            <div class="score-formula-bar">
              <div><strong>Momentum Score (${scores.momentum}):</strong> Avg of 12M (${scores.roc12m >= 0 ? "+" : ""}${scores.roc12m.toFixed(1)}%) &amp; 6M (${scores.roc6m >= 0 ? "+" : ""}${scores.roc6m.toFixed(1)}%) returns = ${scores.avgRoc}% → 50 + 0.55×AvgROC.</div>
              <div><strong>Quality Score (${scores.quality}):</strong> ROCE (${f.rocePct}%, 35 pts) + ROE (${f.roePct}%, 25 pts) + Low Debt/Eq (${f.debtToEquity}, 20 pts) + EBITDA Margin (${m.fy26EbitdaMargin}%, 20 pts).</div>
              <div><strong>Value Score (${scores.value}):</strong> Peter Lynch PEG = TTM P/E (${m.trailingPe.toFixed(1)}×) ÷ 3Y Growth CAGR (${scores.rev3yCagr}%) = ${scores.peg}× → 118 − 33×PEG.</div>
            </div>
          ` : ""}
          <div class="price-chart-body" id="price-chart-body">
            ${renderPriceChartSection(stock)}
          </div>
        </div>

        <div class="flags-box" aria-label="Green flags and red flags">
          <div class="flags-split">
            <div class="flag-col">
              <div class="flag-col-head is-green">
                <span>Green flags</span>
                <span class="mono">${stock.flags.green.length}</span>
              </div>
              <div class="flag-items">
                ${stock.flags.green.map((fl) => `
                  <div class="flag-item">
                    <span class="flag-icon is-green">${ICON_CHECK}</span>
                    <div>
                      <span class="flag-tag">${escapeHtml(fl.tag)}</span>
                      <span class="flag-detail">${escapeHtml(fl.detail)}</span>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="flag-col">
              <div class="flag-col-head is-red">
                <span>Red flags</span>
                <span class="mono">${stock.flags.red.length}</span>
              </div>
              <div class="flag-items">
                ${stock.flags.red.map((fl) => `
                  <div class="flag-item">
                    <span class="flag-icon is-red">${ICON_ALERT}</span>
                    <div>
                      <span class="flag-tag">${escapeHtml(fl.tag)}</span>
                      <span class="flag-detail">${escapeHtml(fl.detail)}</span>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Past Guidance vs Delivery Visual Matrix Table + Reliability Score -->
      ${renderDeliveryMatrix(stock)}

      <!-- 5. Profit & Loss + Interactive Forecast Studio -->
      <section id="pl-section" class="panel-card" aria-label="Profit and loss statement and forecast">
        <div class="pl-header">
          <div style="display:flex;align-items:baseline;gap:10px;">
            <h2 class="pl-title">Profit &amp; loss</h2>
            <span class="mono" style="font-size:12px;color:var(--ink-muted);">₹ Cr</span>
          </div>
          <div class="pl-header-actions">
            <a class="pl-source-link ext-link" href="${escapeHtml(stock.sources.resultsUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(stock.sources.resultsLabel)} ${ICON_EXT}</a>
            <button
              type="button"
              id="toggle-forecast-btn"
              class="btn ${isForecastOpen ? "btn-secondary" : "btn-primary"}"
              aria-expanded="${isForecastOpen}"
            >${ICON_SLIDERS} ${isForecastOpen ? "Hide forecast" : "Forecast"}</button>
          </div>
        </div>

        <div id="pl-dynamic-region">
          ${renderPlAndForecastRegion(stock, isForecastOpen)}
        </div>
      </section>

      <!-- 6. Latest Earnings Call Takeaways (Positive / Negative / Neutral) -->
      ${renderConcallTakeaways(stock)}

      <!-- 7. Skepticism from the Concall (Actionable Pushback Radar) -->
      ${renderSkepticismRadar(stock)}

      <!-- 8. What to Try Next -->
      <section class="panel-card" style="margin-bottom:0;" aria-label="Compare next">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <h2 class="section-title" style="font-size:17px;">Compare next</h2>
          ${compareStocks.length > 0 ? `<a class="btn btn-secondary btn-sm" href="#compare/${stock.slug},${compareStocks.map((p) => p.slug).join(",")}">Open in Face-Off →</a>` : ""}
        </div>
        <div class="next-grid">
          ${compareStocks.map((peer) => {
            const pm = computeDerivedMetrics(peer);
            const ps = computeStockScores(peer, pm);
            const peerGuide = peer.guidance.status === "none"
              ? `5Y CAGR ${pm.histCagr.cagrPct.toFixed(1)}%`
              : `${peer.guidance.statusLabel} ${peer.guidance.revenueDisplay}`;
            return `
              <a class="compare-card" href="#stock/${peer.slug}">
                <div class="compare-top">
                  <span class="compare-name">${escapeHtml(peer.name)}</span>
                  <span class="pill ${getGuidancePillClass(peer.guidance.status)}">${escapeHtml(peer.guidance.statusLabel)}</span>
                </div>
                <span class="compare-why mono">${escapeHtml(peerGuide)} · P/E ${pm.trailingPe.toFixed(1)}× · PEG ${ps.peg} · Rel ${peer.guidanceHistory.reliabilityScore}/100</span>
              </a>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function basisLabelShort(basis) {
    if (basis === "guided") return "Guided";
    if (basis === "history") return "5Y CAGR";
    if (basis === "edited") return "Your edit";
    return "Carried";
  }

  function renderPlAndForecastRegion(stock, isForecastOpen) {
    const m = computeDerivedMetrics(stock);
    const fy = stock.pl.fy26;
    const h1Old = stock.pl.h1fy26;
    const h1New = stock.pl.h1fy27;

    const yoyPct = (a, b) => {
      if (!b || b === 0) return "—";
      const d = ((a - b) / Math.abs(b)) * 100;
      const cls = d >= 0 ? "yoy-up" : "yoy-down";
      return `<span class="${cls}">${d >= 0 ? "+" : ""}${d.toFixed(1)}%</span>`;
    };
    const yoyPp = (a, b) => {
      const d = a - b;
      const cls = d >= 0 ? "yoy-up" : "yoy-down";
      return `<span class="${cls}">${d >= 0 ? "+" : ""}${d.toFixed(1)}%</span>`;
    };

    const fyEbitdaM = (fy.ebitda / fy.revenue) * 100;
    const h1OldEbitdaM = (h1Old.ebitda / h1Old.revenue) * 100;
    const h1NewEbitdaM = (h1New.ebitda / h1New.revenue) * 100;

    const fyNetM = (fy.netProfit / fy.revenue) * 100;
    const h1OldNetM = (h1Old.netProfit / h1Old.revenue) * 100;
    const h1NewNetM = (h1New.netProfit / h1New.revenue) * 100;

    const model = isForecastOpen ? getForecastModel(stock) : null;
    const fc = isForecastOpen ? calculateForecast(stock, model) : null;
    const isUnguided = stock.guidance.status === "none";

    const legendItems = [
      !isUnguided ? `<li><span class="legend-swatch swatch-guided"></span>Management guidance</li>` : "",
      isUnguided ? `<li><span class="legend-swatch swatch-history"></span>5-year historical CAGR</li>` : "",
      `<li><span class="legend-swatch swatch-carried"></span>Carried forward</li>`,
      `<li><span class="legend-swatch swatch-edited"></span>Your edit</li>`
    ].filter(Boolean).join("");

    const cagrCallout = isForecastOpen && isUnguided ? `
      <div class="cagr-callout" aria-label="Historical revenue CAGR calculation">
        <div class="cagr-callout-head">No formal revenue guidance — starting with ${m.histCagr.years}-year audited revenue CAGR (${m.histCagr.cagrPct.toFixed(2)}%)</div>
        <div class="cagr-formula">
          Calculated as (FY26 ₹${formatInr(m.histCagr.end.sales)} Cr ÷ ${m.histCagr.start.fy} ₹${formatInr(m.histCagr.start.sales)} Cr)<sup>1/${m.histCagr.years}</sup> − 1 = <strong class="mono">${m.histCagr.cagrPct.toFixed(2)}%</strong> ·
          <a class="ext-link" href="${escapeHtml(stock.sources.annualReportUrl)}" target="_blank" rel="noopener noreferrer">FY26 annual report ${ICON_EXT}</a>
        </div>
        <div class="cagr-years-strip">
          ${stock.annualSalesHistory.map((pt) => `<span class="cagr-year-pill">${pt.fy}: ₹${formatInr(pt.sales)} Cr</span>`).join("")}
        </div>
      </div>
    ` : "";

    const peSpanShort = getPeSpanShort(stock.peHistory);
    const colCount = isForecastOpen ? 7 : 5;
    const sliderMin = Math.max(5, Math.floor(Math.min(stock.peHistory.low, m.trailingPe) * 0.8));
    const sliderMax = Math.ceil(Math.max(stock.peHistory.high, m.trailingPe) * 1.05);
    const sliderVal = isForecastOpen ? roundTo(model.exitPes[2], 1) : m.trailingPe;

    return `
      ${isForecastOpen ? `
        <div class="forecast-bar">
          <ul class="basis-legend" aria-label="Assumption source legend">${legendItems}</ul>
          <div class="margin-switch-wrap">
            <span class="margin-switch-label">Edit margin</span>
            <div class="segmented" role="group" aria-label="Choose margin row to edit">
              <button type="button" class="seg-btn ${model.marginMode === "ebitda" ? "is-active" : ""}" data-margin-mode="ebitda" aria-pressed="${model.marginMode === "ebitda"}">EBITDA margin</button>
              <button type="button" class="seg-btn ${model.marginMode === "net" ? "is-active" : ""}" data-margin-mode="net" aria-pressed="${model.marginMode === "net"}">Net profit margin</button>
            </div>
          </div>
        </div>
        ${cagrCallout}
        <p class="mobile-h1-hint">Showing FY26 actual + 3 forecast years on mobile. Tap “Hide forecast” to view H1 YoY.</p>
      ` : ""}

      <div class="pl-table-wrap">
        <table class="pl-table ${isForecastOpen ? "is-forecast" : ""}">
          <thead>
            <tr>
              <th>Metric</th>
              <th class="col-fy26">FY26</th>
              <th class="col-h1">H1 FY26</th>
              <th class="col-h1">H1 FY27</th>
              ${!isForecastOpen ? `<th class="col-yoy">YoY</th>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <th class="col-fc ${idx === 0 ? "col-fc-first" : ""}">
                  <span class="fc-col-year">${col.year}</span>
                  <span class="fc-col-basis" data-basis="${col.revBasis}" data-col-basis-label="${idx}">${basisLabelShort(col.revBasis)}</span>
                </th>
              `).join("") : ""}
            </tr>
          </thead>
          <tbody>
            <tr class="row-strong">
              <td>Revenue</td>
              <td class="col-fy26">${formatInr(fy.revenue)}</td>
              <td class="col-h1">${formatInr(h1Old.revenue)}</td>
              <td class="col-h1">${formatInr(h1New.revenue)}</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPct(h1New.revenue, h1Old.revenue)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}">
                  <div class="rev-stack">
                    <span class="rev-val" data-fc-cell="revenue-${idx}">${formatInr(Math.round(col.revenue))}</span>
                    <label class="rate-pill" data-basis="${col.revBasis}" data-rate-pill="rev-${idx}" title="Edit ${col.year} revenue growth %">
                      <span class="sr-only">${col.year} revenue growth percent</span>
                      <input type="number" step="0.5" min="-60" max="300" value="${roundTo(model.revRates[idx].value, 2)}" data-edit-type="rev" data-edit-idx="${idx}">
                      <span class="rate-unit">%</span>
                    </label>
                  </div>
                </td>
              `).join("") : ""}
            </tr>

            <tr class="row-sub">
              <td>Operating costs</td>
              <td class="col-fy26">${formatInr(fy.opCosts)}</td>
              <td class="col-h1">${formatInr(h1Old.opCosts)}</td>
              <td class="col-h1">${formatInr(h1New.opCosts)}</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPct(h1New.opCosts, h1Old.opCosts)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}" data-fc-cell="opCosts-${idx}">${formatInr(Math.round(col.opCosts))}</td>
              `).join("") : ""}
            </tr>

            <tr>
              <td>EBITDA margin</td>
              <td class="col-fy26">${fyEbitdaM.toFixed(2)}%</td>
              <td class="col-h1">${h1OldEbitdaM.toFixed(2)}%</td>
              <td class="col-h1">${h1NewEbitdaM.toFixed(2)}%</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPp(h1NewEbitdaM, h1OldEbitdaM)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}">
                  ${model.marginMode === "ebitda" ? `
                    <label class="rate-pill" data-basis="${col.ebitdaBasis}" data-rate-pill="ebitda-${idx}" title="Edit ${col.year} EBITDA margin %">
                      <span class="sr-only">${col.year} EBITDA margin percent</span>
                      <input type="number" step="0.25" min="-20" max="80" value="${roundTo(model.ebitdaMargins[idx].value, 2)}" data-edit-type="ebitda" data-edit-idx="${idx}">
                      <span class="rate-unit">%</span>
                    </label>
                  ` : `<span data-fc-cell="ebitdaMargin-${idx}">${col.ebitdaMarginPct.toFixed(2)}%</span>`}
                </td>
              `).join("") : ""}
            </tr>

            <tr class="row-strong">
              <td>EBITDA</td>
              <td class="col-fy26">${formatInr(fy.ebitda)}</td>
              <td class="col-h1">${formatInr(h1Old.ebitda)}</td>
              <td class="col-h1">${formatInr(h1New.ebitda)}</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPct(h1New.ebitda, h1Old.ebitda)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}" data-fc-cell="ebitda-${idx}">${formatInr(Math.round(col.ebitda))}</td>
              `).join("") : ""}
            </tr>

            <tr class="row-sub">
              <td>Depreciation &amp; amort.</td>
              <td class="col-fy26">${formatInr(fy.da)}</td>
              <td class="col-h1">${formatInr(h1Old.da)}</td>
              <td class="col-h1">${formatInr(h1New.da)}</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPct(h1New.da, h1Old.da)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}" data-fc-cell="da-${idx}">${formatInr(Math.round(col.da))}</td>
              `).join("") : ""}
            </tr>

            <tr class="row-strong">
              <td>Operating profit (EBIT)</td>
              <td class="col-fy26">${formatInr(fy.ebit)}</td>
              <td class="col-h1">${formatInr(h1Old.ebit)}</td>
              <td class="col-h1">${formatInr(h1New.ebit)}</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPct(h1New.ebit, h1Old.ebit)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}" data-fc-cell="ebit-${idx}">${formatInr(Math.round(col.ebit))}</td>
              `).join("") : ""}
            </tr>

            <tr class="row-sub">
              <td>Finance costs</td>
              <td class="col-fy26">${formatInr(fy.finance)}</td>
              <td class="col-h1">${formatInr(h1Old.finance)}</td>
              <td class="col-h1">${formatInr(h1New.finance)}</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPct(h1New.finance, h1Old.finance)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}" data-fc-cell="finance-${idx}">${formatInr(Math.round(col.finance))}</td>
              `).join("") : ""}
            </tr>

            <tr class="row-sub">
              <td>Other income</td>
              <td class="col-fy26">${formatInr(fy.otherIncome)}</td>
              <td class="col-h1">${formatInr(h1Old.otherIncome)}</td>
              <td class="col-h1">${formatInr(h1New.otherIncome)}</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPct(h1New.otherIncome, h1Old.otherIncome)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}" data-fc-cell="otherIncome-${idx}">${formatInr(Math.round(col.otherIncome))}</td>
              `).join("") : ""}
            </tr>

            ${(fy.oneOffs !== 0 || h1New.oneOffs !== 0) ? `
              <tr class="row-sub">
                <td>One-offs &amp; exceptional</td>
                <td class="col-fy26">${formatInr(fy.oneOffs)}</td>
                <td class="col-h1">${formatInr(h1Old.oneOffs)}</td>
                <td class="col-h1">${formatInr(h1New.oneOffs)}</td>
                ${!isForecastOpen ? `<td class="col-yoy">—</td>` : ""}
                ${isForecastOpen ? fc.map((col, idx) => `<td class="col-fc ${idx === 0 ? "col-fc-first" : ""}">0</td>`).join("") : ""}
              </tr>
            ` : ""}

            <tr class="row-strong">
              <td>Profit before tax</td>
              <td class="col-fy26">${formatInr(fy.pbt)}</td>
              <td class="col-h1">${formatInr(h1Old.pbt)}</td>
              <td class="col-h1">${formatInr(h1New.pbt)}</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPct(h1New.pbt, h1Old.pbt)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}" data-fc-cell="pbt-${idx}">${formatInr(Math.round(col.pbt))}</td>
              `).join("") : ""}
            </tr>

            <tr class="row-sub">
              <td>Tax</td>
              <td class="col-fy26">${formatInr(fy.tax)}</td>
              <td class="col-h1">${formatInr(h1Old.tax)}</td>
              <td class="col-h1">${formatInr(h1New.tax)}</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPct(h1New.tax, h1Old.tax)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}" data-fc-cell="tax-${idx}">${formatInr(Math.round(col.tax))}</td>
              `).join("") : ""}
            </tr>

            <tr>
              <td>Net profit margin</td>
              <td class="col-fy26">${fyNetM.toFixed(2)}%</td>
              <td class="col-h1">${h1OldNetM.toFixed(2)}%</td>
              <td class="col-h1">${h1NewNetM.toFixed(2)}%</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPp(h1NewNetM, h1OldNetM)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}">
                  ${model.marginMode === "net" ? `
                    <label class="rate-pill" data-basis="${col.netBasis}" data-rate-pill="net-${idx}" title="Edit ${col.year} Net profit margin %">
                      <span class="sr-only">${col.year} net profit margin percent</span>
                      <input type="number" step="0.25" min="-20" max="60" value="${roundTo(model.netMargins[idx].value, 2)}" data-edit-type="net" data-edit-idx="${idx}">
                      <span class="rate-unit">%</span>
                    </label>
                  ` : `<span data-fc-cell="netMargin-${idx}">${col.netMarginPct.toFixed(2)}%</span>`}
                </td>
              `).join("") : ""}
            </tr>

            <tr class="row-strong">
              <td>Net profit</td>
              <td class="col-fy26">${formatInr(fy.netProfit)}</td>
              <td class="col-h1">${formatInr(h1Old.netProfit)}</td>
              <td class="col-h1">${formatInr(h1New.netProfit)}</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPct(h1New.netProfit, h1Old.netProfit)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}" data-fc-cell="netProfit-${idx}">${formatInr(Math.round(col.netProfit))}</td>
              `).join("") : ""}
            </tr>

            <tr>
              <td>EPS (₹)</td>
              <td class="col-fy26">${fy.eps.toFixed(2)}</td>
              <td class="col-h1">${h1Old.eps.toFixed(2)}</td>
              <td class="col-h1">${h1New.eps.toFixed(2)}</td>
              ${!isForecastOpen ? `<td class="col-yoy">${yoyPct(h1New.eps, h1Old.eps)}</td>` : ""}
              ${isForecastOpen ? fc.map((col, idx) => `
                <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}" data-fc-cell="eps-${idx}">${col.eps.toFixed(2)}</td>
              `).join("") : ""}
            </tr>

            ${isForecastOpen ? `
              <tr class="row-valuation-sep">
                <td><strong>Exit P/E</strong></td>
                <td class="col-fy26">${m.trailingPe.toFixed(1)}×</td>
                <td class="col-h1">—</td>
                <td class="col-h1">—</td>
                ${fc.map((col, idx) => `
                  <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}">
                    <label class="pe-input-wrap" title="Edit ${col.year} Exit P/E multiple">
                      <span class="sr-only">${col.year} exit P/E multiple</span>
                      <input type="number" step="0.5" min="1" max="600" value="${roundTo(model.exitPes[idx], 1)}" data-edit-pe="${idx}">
                      <span class="rate-unit">×</span>
                    </label>
                  </td>
                `).join("")}
              </tr>

              <tr class="pe-presets-row">
                <td colspan="${colCount}">
                  <div class="pe-controls-stack">
                    <div class="pe-slider-row">
                      <label class="pe-slider-label" for="pe-range-slider">Slide Exit P/E</label>
                      <input
                        id="pe-range-slider"
                        type="range"
                        class="pe-slider"
                        min="${sliderMin}"
                        max="${sliderMax}"
                        step="0.5"
                        value="${sliderVal}"
                      >
                      <label class="pe-slider-edit" title="Click or double-click to type Exit P/E">
                        <span class="sr-only">Type Exit P/E multiple</span>
                        <input
                          id="pe-slider-input"
                          class="pe-slider-input"
                          type="number"
                          step="0.5"
                          min="1"
                          max="600"
                          value="${sliderVal.toFixed(1)}"
                        >
                        <span class="pe-slider-x">×</span>
                      </label>
                    </div>
                    <div class="pe-presets-inner">
                      <div class="pe-preset-group" role="group" aria-label="Exit P/E shortcuts">
                        <button type="button" class="pe-preset-btn ${model.activePePreset === "current" ? "is-active" : ""}" data-pe-preset="current" data-pe-val="${m.trailingPe}">Current ${m.trailingPe.toFixed(1)}×</button>
                        <button type="button" class="pe-preset-btn ${model.activePePreset === "median" ? "is-active" : ""}" data-pe-preset="median" data-pe-val="${stock.peHistory.median}">${peSpanShort} median ${stock.peHistory.median.toFixed(1)}×</button>
                        <button type="button" class="pe-preset-btn ${model.activePePreset === "low" ? "is-active" : ""}" data-pe-preset="low" data-pe-val="${stock.peHistory.low}">${peSpanShort} low ${stock.peHistory.low.toFixed(1)}×</button>
                        <button type="button" class="pe-preset-btn ${model.activePePreset === "high" ? "is-active" : ""}" data-pe-preset="high" data-pe-val="${stock.peHistory.high}">${peSpanShort} high ${stock.peHistory.high.toFixed(1)}×</button>
                      </div>
                      <a class="pe-history-link ext-link" href="${escapeHtml(stock.peHistory.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(stock.peHistory.spanLabel)} · Screener ${ICON_EXT}</a>
                    </div>
                  </div>
                </td>
              </tr>

              <tr class="row-implied">
                <td>Forecast price (₹)</td>
                <td class="col-fy26">₹${formatInr(stock.price, 0)}</td>
                <td class="col-h1">—</td>
                <td class="col-h1">—</td>
                ${fc.map((col, idx) => {
                  const mult = stock.price > 0 && col.impliedPrice > 0 ? roundTo(col.impliedPrice / stock.price, 1) : null;
                  return `
                    <td class="col-fc ${idx === 0 ? "col-fc-first" : ""}">
                      <span class="payoff-price" data-fc-cell="impliedPrice-${idx}">₹${formatInr(col.impliedPrice, 0)}</span>
                      ${mult !== null ? `<span class="payoff-mult" data-fc-mult="${idx}">${mult.toFixed(1)}×</span>` : ""}
                    </td>
                  `;
                }).join("")}
              </tr>

              <tr class="row-cagr">
                <td>Forecast return</td>
                <td class="col-fy26">—</td>
                <td class="col-h1">—</td>
                <td class="col-h1">—</td>
                ${fc.map((col, idx) => {
                  const cls = col.priceCagr === null ? "" : col.priceCagr >= 0 ? "is-up" : "is-down";
                  const c = formatCagrDisplay(col.priceCagr, col.isAnnualized);
                  const unitTxt = col.priceCagr !== null ? (col.isAnnualized ? "/yr" : "total") : "";
                  return `<td class="col-fc ${idx === 0 ? "col-fc-first" : ""}"><span class="payoff-cagr-pill ${cls}" data-fc-cell="cagr-${idx}" ${c.title ? `title="${escapeHtml(c.title)}"` : ""}>${c.text}</span>${unitTxt ? `<span class="payoff-ret-unit ${col.isAnnualized ? "" : "is-total"}" data-fc-unit="${idx}">${unitTxt}</span>` : ""}</td>`;
                }).join("")}
              </tr>
            ` : ""}
          </tbody>
        </table>
      </div>

      ${isForecastOpen ? `
        <div class="scenario-strip">
          <span class="scenario-label">Stress-test:</span>
          <button type="button" class="scenario-btn ${model.activeScenarios?.halveGrowth ? "is-active" : ""}" data-scenario="fade-half" aria-pressed="${Boolean(model.activeScenarios?.halveGrowth)}">Half growth</button>
        </div>

        ${renderRiskRewardBar(stock, model)}

        <div class="forecast-footer">
          <details class="method-details" style="margin-top:0;">
            <summary>How this forecast is calculated</summary>
            <div class="method-body">
              <p>Historical EBITDA excludes other income and one-offs. Forecast D&amp;A keeps its FY26 share of sales (${(m.daShare * 100).toFixed(2)}%); Finance costs (₹${formatInr(fy.finance)} Cr) and Other income (₹${formatInr(fy.otherIncome)} Cr) are held at FY26 levels; tax rate stays at ${(m.fy26TaxRate * 100).toFixed(2)}%.</p>
              <p>EPS uses ${stock.sharesCr} Cr diluted shares${stock.ownerShareRatio < 1 ? ` and ${(stock.ownerShareRatio * 100).toFixed(1)}% owner share of consolidated PAT` : ""}. Forecast price = Forecast EPS × Exit P/E. Forecast return measures from ${escapeHtml(activeSnapshotLabel)} to 31 March of each forecast year — shown as plain total return when under 1 year away (FY27E) and annualized yearly return (CAGR) for multi-year horizons (FY28E–FY29E).</p>
              <div class="method-links">
                <a class="ext-link" href="${escapeHtml(stock.sources.transcriptUrl)}" target="_blank" rel="noopener noreferrer">Q2 FY27 transcript ${ICON_EXT}</a>
                <a class="ext-link" href="${escapeHtml(stock.sources.resultsUrl)}" target="_blank" rel="noopener noreferrer">Q2 FY27 results ${ICON_EXT}</a>
                <a class="ext-link" href="${escapeHtml(stock.sources.annualReportUrl)}" target="_blank" rel="noopener noreferrer">FY26 annual report ${ICON_EXT}</a>
                <a class="ext-link" href="${escapeHtml(stock.sources.screenerUrl)}" target="_blank" rel="noopener noreferrer">Screener.in ${ICON_EXT}</a>
              </div>
            </div>
          </details>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="save-thesis-btn" class="btn btn-primary btn-sm">${ICON_BOOKMARK} Save to My Thesis</button>
            <button type="button" id="reset-forecast-btn" class="btn btn-secondary btn-sm">Reset forecast</button>
          </div>
        </div>
      ` : ""}
    `;
  }

  function updateForecastCellsInPlace(stock) {
    const model = getForecastModel(stock);
    const fc = calculateForecast(stock, model);

    const chartSlot = document.getElementById("trajectory-chart-slot");
    if (chartSlot) {
      chartSlot.innerHTML = renderRevenueCurveSvg(stock, fc, "pl-" + stock.slug);
    }

    fc.forEach((col, idx) => {
      const setTxt = (key, val) => {
        const el = document.querySelector(`[data-fc-cell="${key}-${idx}"]`);
        if (el) el.textContent = val;
      };

      setTxt("revenue", formatInr(Math.round(col.revenue)));
      setTxt("opCosts", formatInr(Math.round(col.opCosts)));
      setTxt("ebitda", formatInr(Math.round(col.ebitda)));
      setTxt("da", formatInr(Math.round(col.da)));
      setTxt("ebit", formatInr(Math.round(col.ebit)));
      setTxt("finance", formatInr(Math.round(col.finance)));
      setTxt("otherIncome", formatInr(Math.round(col.otherIncome)));
      setTxt("pbt", formatInr(Math.round(col.pbt)));
      setTxt("tax", formatInr(Math.round(col.tax)));
      setTxt("netProfit", formatInr(Math.round(col.netProfit)));
      setTxt("eps", col.eps.toFixed(2));
      setTxt("impliedPrice", `₹${formatInr(col.impliedPrice, 0)}`);

      const multEl = document.querySelector(`[data-fc-mult="${idx}"]`);
      if (multEl && stock.price > 0) {
        multEl.textContent = `${roundTo(col.impliedPrice / stock.price, 1).toFixed(1)}×`;
      }

      if (model.marginMode === "net") setTxt("ebitdaMargin", `${col.ebitdaMarginPct.toFixed(2)}%`);
      else setTxt("netMargin", `${col.netMarginPct.toFixed(2)}%`);

      const c = formatCagrDisplay(col.priceCagr, col.isAnnualized);
      const cagrEl = document.querySelector(`[data-fc-cell="cagr-${idx}"]`);
      if (cagrEl) {
        cagrEl.textContent = c.text;
        if (c.title) cagrEl.title = c.title; else cagrEl.removeAttribute("title");
        cagrEl.classList.remove("is-up", "is-down");
        if (col.priceCagr !== null) cagrEl.classList.add(col.priceCagr >= 0 ? "is-up" : "is-down");
      }
      const unitEl = document.querySelector(`[data-fc-unit="${idx}"]`);
      if (unitEl) {
        unitEl.textContent = col.priceCagr !== null ? (col.isAnnualized ? "/yr" : "total") : "";
        unitEl.classList.toggle("is-total", !col.isAnnualized);
      }

      if (idx === 0) {
        const topRet = document.getElementById("top-fy27-return");
        if (topRet) {
          topRet.innerHTML = `${c.text} <span class="val-unit">${col.isAnnualized ? "/yr" : "total"}</span>`;
          topRet.classList.remove("val-up", "val-down");
          topRet.classList.add(col.priceCagr >= 0 ? "val-up" : "val-down");
        }
        const topMult = document.getElementById("top-fy27-mult");
        if (topMult && stock.price > 0) {
          topMult.textContent = `${roundTo(col.impliedPrice / stock.price, 1).toFixed(1)}× by FY27 (₹${formatInr(col.impliedPrice, 0)})`;
        }
      }

      const colBasisEl = document.querySelector(`[data-col-basis-label="${idx}"]`);
      if (colBasisEl) {
        colBasisEl.dataset.basis = col.revBasis;
        colBasisEl.textContent = basisLabelShort(col.revBasis);
      }

      const revPill = document.querySelector(`[data-rate-pill="rev-${idx}"]`);
      if (revPill) {
        revPill.dataset.basis = col.revBasis;
        const inp = revPill.querySelector("input");
        if (inp && document.activeElement !== inp) inp.value = roundTo(model.revRates[idx].value, 2);
      }

      const mType = model.marginMode === "ebitda" ? "ebitda" : "net";
      const mArr = mType === "ebitda" ? model.ebitdaMargins : model.netMargins;
      const mPill = document.querySelector(`[data-rate-pill="${mType}-${idx}"]`);
      if (mPill) {
        mPill.dataset.basis = mArr[idx].basis;
        const inp = mPill.querySelector("input");
        if (inp && document.activeElement !== inp) inp.value = roundTo(mArr[idx].value, 2);
      }
    });

    // Live-sync Bear vs Base Risk-Reward bar
    const rrBox = document.getElementById("rr-box");
    if (rrBox) {
      const rr = computeRiskReward(stock, model);
      const downMag = Math.max(0, -rr.bearRetPct);
      const upMag = Math.max(0, rr.baseRetPct);
      const maxScale = Math.max(60, downMag, upMag);
      const bdg = document.getElementById("rr-badge");
      if (bdg) { bdg.textContent = rr.badge.label; bdg.className = `h2-verdict-pill ${rr.badge.cls}`; }
      const bearVal = document.getElementById("rr-bear-val");
      if (bearVal) {
        bearVal.textContent = `₹${formatInr(rr.bearPrice, 0)} (${rr.bearRetPct >= 0 ? "+" : ""}${rr.bearRetPct}%)`;
        bearVal.className = `rr-side-val ${rr.bearRetPct >= 0 ? "is-up" : "is-down"}`;
      }
      const bearBar = document.getElementById("rr-bear-bar");
      if (bearBar) {
        bearBar.style.width = `${rr.bearRetPct >= 0 ? clamp((rr.bearRetPct / maxScale) * 100, 6, 100) : clamp((downMag / maxScale) * 100, downMag > 0 ? 6 : 0, 100)}%`;
        bearBar.className = `rr-meter-fill ${rr.bearRetPct >= 0 ? "is-up" : "is-down"}`;
      }
      const baseVal = document.getElementById("rr-base-val");
      if (baseVal) {
        baseVal.textContent = `₹${formatInr(rr.basePrice, 0)} (${rr.baseRetPct >= 0 ? "+" : ""}${rr.baseRetPct}%)`;
        baseVal.className = `rr-side-val ${rr.baseRetPct >= 0 ? "is-up" : "is-down"}`;
      }
      const baseBar = document.getElementById("rr-base-bar");
      if (baseBar) {
        baseBar.style.width = `${clamp((upMag / maxScale) * 100, upMag > 0 ? 6 : 0, 100)}%`;
        baseBar.className = `rr-meter-fill ${rr.baseRetPct >= 0 ? "is-up" : "is-down"}`;
      }
    }
  }

  function rerenderPlRegion(stock) {
    const region = document.getElementById("pl-dynamic-region");
    const toggleBtn = document.getElementById("toggle-forecast-btn");
    const isOpen = Boolean(state.forecastOpenBySlug[stock.slug]);
    if (toggleBtn) {
      toggleBtn.innerHTML = `${ICON_SLIDERS} ${isOpen ? "Hide forecast" : "Forecast"}`;
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.classList.toggle("btn-primary", !isOpen);
      toggleBtn.classList.toggle("btn-secondary", isOpen);
    }
    if (region) {
      region.innerHTML = renderPlAndForecastRegion(stock, isOpen);
      bindPlRegionEvents(stock);
      updateForecastCellsInPlace(stock);
    }
  }

  function bindPriceChartEvents(stock) {
    const rangeKey = state.priceRangeBySlug[stock.slug] || "1Y";
    const chartData = renderInteractivePriceChartSvg(stock, rangeKey);
    const svg = document.getElementById("stock-price-svg");
    const crosshair = document.getElementById("chart-crosshair");
    const dot = document.getElementById("chart-dot");
    const priceEl = document.getElementById("chart-hover-price");
    const dateEl = document.getElementById("chart-hover-date");

    if (svg && chartData.coords.length > 0) {
      const updateHover = (clientX) => {
        const rect = svg.getBoundingClientRect();
        const relX = ((clientX - rect.left) / Math.max(1, rect.width)) * 480;
        let nearest = chartData.coords[0];
        let bestDist = Infinity;
        for (const c of chartData.coords) {
          const d = Math.abs(c.x - relX);
          if (d < bestDist) { bestDist = d; nearest = c; }
        }
        if (crosshair) {
          crosshair.setAttribute("x1", nearest.x.toFixed(1));
          crosshair.setAttribute("x2", nearest.x.toFixed(1));
          crosshair.setAttribute("opacity", "1");
        }
        if (dot) {
          dot.setAttribute("cx", nearest.x.toFixed(1));
          dot.setAttribute("cy", nearest.y.toFixed(1));
        }
        if (priceEl) priceEl.textContent = `₹${formatInr(nearest.price, 2)}`;
        if (dateEl) dateEl.textContent = formatShortDate(nearest.date);
      };

      const resetHover = () => {
        const last = chartData.coords[chartData.coords.length - 1];
        if (crosshair) crosshair.setAttribute("opacity", "0");
        if (dot) {
          dot.setAttribute("cx", last.x.toFixed(1));
          dot.setAttribute("cy", last.y.toFixed(1));
        }
        if (priceEl) priceEl.textContent = `₹${formatInr(last.price, 2)}`;
        if (dateEl) dateEl.textContent = formatShortDate(last.date);
      };

      svg.addEventListener("mousemove", (e) => updateHover(e.clientX));
      svg.addEventListener("touchmove", (e) => {
        if (e.touches && e.touches[0]) updateHover(e.touches[0].clientX);
      }, { passive: true });
      svg.addEventListener("mouseleave", resetHover);
      svg.addEventListener("touchend", resetHover);
    }

    document.querySelectorAll("[data-price-range]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.priceRangeBySlug[stock.slug] = btn.dataset.priceRange;
        const body = document.getElementById("price-chart-body");
        if (body) {
          body.innerHTML = renderPriceChartSection(stock);
          bindPriceChartEvents(stock);
        }
      });
    });

    const dmaBtn = document.getElementById("toggle-dma-btn");
    if (dmaBtn) {
      dmaBtn.addEventListener("click", () => {
        const cur = Boolean(state.showDmaBySlug[stock.slug]);
        state.showDmaBySlug[stock.slug] = !cur;
        const body = document.getElementById("price-chart-body");
        if (body) {
          body.innerHTML = renderPriceChartSection(stock);
          bindPriceChartEvents(stock);
        }
      });
    }

    const fBtn = document.getElementById("toggle-formula-btn");
    if (fBtn) {
      fBtn.addEventListener("click", () => {
        state.showFormulaBySlug[stock.slug] = !state.showFormulaBySlug[stock.slug];
        render();
      });
    }
  }

  function bindWhatsPricedInEvents(stock) {
    const cagrInp = document.getElementById("wpi-cagr");
    const peInp = document.getElementById("wpi-pe");
    const marginInp = document.getElementById("wpi-margin");
    const rm = getReverseModel(stock);

    const wireNum = (el, key) => {
      if (!el) return;
      el.addEventListener("focus", () => { try { el.select(); } catch {} });
      el.addEventListener("input", () => {
        const v = parseFloat(el.value);
        if (!Number.isFinite(v)) return;
        rm[key] = v;
        updateWhatsPricedInDOM(stock);
      });
    };
    wireNum(cagrInp, "targetCagr");
    wireNum(peInp, "exitPe");
    wireNum(marginInp, "marginPct");

    document.querySelectorAll("[data-wpi-pe]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = parseFloat(btn.dataset.wpiPe);
        if (!Number.isFinite(v) || v <= 0) return;
        rm.exitPe = v;
        if (peInp) peInp.value = roundTo(v, 1);
        updateWhatsPricedInDOM(stock);
      });
    });
  }

  function bindStockEvents(stock) {
    bindSaveButtons();
    bindPriceChartEvents(stock);
    const toggleBtn = document.getElementById("toggle-forecast-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        state.forecastOpenBySlug[stock.slug] = !state.forecastOpenBySlug[stock.slug];
        rerenderPlRegion(stock);
      });
    }
    bindPlRegionEvents(stock);
  }

  function bindPlRegionEvents(stock) {
    const region = document.getElementById("pl-dynamic-region");
    if (!region) return;

    region.querySelectorAll("[data-margin-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchMarginMode(stock, btn.dataset.marginMode);
        rerenderPlRegion(stock);
      });
    });

    region.querySelectorAll("[data-edit-type]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const val = parseFloat(inp.value);
        if (!Number.isFinite(val)) return;
        handleRateEdit(stock, inp.dataset.editType, Number(inp.dataset.editIdx), val);
        if (inp.dataset.editType === "rev") {
          const halfBtn = region.querySelector('[data-scenario="fade-half"]');
          if (halfBtn) {
            halfBtn.classList.remove("is-active");
            halfBtn.setAttribute("aria-pressed", "false");
          }
        }
        updateForecastCellsInPlace(stock);
      });
    });

    const syncPeSlider = (val) => {
      const slider = document.getElementById("pe-range-slider");
      const sliderInp = document.getElementById("pe-slider-input");
      if (slider) slider.value = roundTo(val, 1);
      if (sliderInp && document.activeElement !== sliderInp) sliderInp.value = roundTo(val, 1).toFixed(1);
    };

    const syncMedianScenarioBtn = (isActive) => {
      const medBtn = region.querySelector('[data-scenario="median-pe"]');
      if (medBtn) {
        medBtn.classList.toggle("is-active", isActive);
        medBtn.setAttribute("aria-pressed", String(isActive));
      }
    };

    region.querySelectorAll("[data-edit-pe]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const val = parseFloat(inp.value);
        if (!Number.isFinite(val) || val <= 0) return;
        const model = getForecastModel(stock);
        model.exitPes[Number(inp.dataset.editPe)] = val;
        model.activePePreset = "custom";
        if (model.activeScenarios) model.activeScenarios.medianPe = false;
        region.querySelectorAll("[data-pe-preset]").forEach((b) => b.classList.remove("is-active"));
        syncMedianScenarioBtn(false);
        syncPeSlider(val);
        updateForecastCellsInPlace(stock);
      });
    });

    const peSlider = document.getElementById("pe-range-slider");
    if (peSlider) {
      peSlider.addEventListener("input", () => {
        const val = parseFloat(peSlider.value);
        if (!Number.isFinite(val) || val <= 0) return;
        const model = getForecastModel(stock);
        model.exitPes = [val, val, val];
        model.activePePreset = "custom";
        if (model.activeScenarios) model.activeScenarios.medianPe = false;
        region.querySelectorAll("[data-edit-pe]").forEach((inp) => { inp.value = roundTo(val, 1); });
        region.querySelectorAll("[data-pe-preset]").forEach((b) => b.classList.remove("is-active"));
        syncMedianScenarioBtn(false);
        const sliderInp = document.getElementById("pe-slider-input");
        if (sliderInp) sliderInp.value = roundTo(val, 1).toFixed(1);
        updateForecastCellsInPlace(stock);
      });
    }

    const peSliderInp = document.getElementById("pe-slider-input");
    if (peSliderInp) {
      const selectAll = () => { try { peSliderInp.select(); } catch {} };
      peSliderInp.addEventListener("focus", selectAll);
      peSliderInp.addEventListener("dblclick", selectAll);
      peSliderInp.addEventListener("input", () => {
        const val = parseFloat(peSliderInp.value);
        if (!Number.isFinite(val) || val <= 0) return;
        const model = getForecastModel(stock);
        model.exitPes = [val, val, val];
        model.activePePreset = "custom";
        if (model.activeScenarios) model.activeScenarios.medianPe = false;
        region.querySelectorAll("[data-edit-pe]").forEach((inp) => { inp.value = roundTo(val, 1); });
        region.querySelectorAll("[data-pe-preset]").forEach((b) => b.classList.remove("is-active"));
        syncMedianScenarioBtn(false);
        if (peSlider) peSlider.value = roundTo(val, 1);
        updateForecastCellsInPlace(stock);
      });
    }

    region.querySelectorAll("[data-pe-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const peVal = parseFloat(btn.dataset.peVal);
        const model = getForecastModel(stock);
        model.exitPes = [peVal, peVal, peVal];
        model.activePePreset = btn.dataset.pePreset;
        const isMed = btn.dataset.pePreset === "median";
        if (model.activeScenarios) model.activeScenarios.medianPe = isMed;
        region.querySelectorAll("[data-edit-pe]").forEach((inp) => { inp.value = roundTo(peVal, 1); });
        region.querySelectorAll("[data-pe-preset]").forEach((b) => b.classList.toggle("is-active", b === btn));
        syncMedianScenarioBtn(isMed);
        syncPeSlider(peVal);
        updateForecastCellsInPlace(stock);
      });
    });

    region.querySelectorAll("[data-scenario]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleScenario(stock, btn.dataset.scenario);
        rerenderPlRegion(stock);
      });
    });

    const saveThesisBtn = document.getElementById("save-thesis-btn");
    if (saveThesisBtn) {
      saveThesisBtn.addEventListener("click", () => {
        saveStockThesisFromForecast(stock);
      });
    }

    const resetBtn = document.getElementById("reset-forecast-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.forecastModelBySlug[stock.slug] = createDefaultForecastModel(stock);
        rerenderPlRegion(stock);
        showToast("Forecast reset to sourced defaults");
      });
    }
  }

  function bindSaveButtons() {
    document.querySelectorAll("[data-toggle-save]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const slug = btn.dataset.toggleSave;
        const stock = getStockBySlug(slug);
        const idx = state.savedSlugs.indexOf(slug);
        if (idx >= 0) {
          state.savedSlugs.splice(idx, 1);
          showToast(stock ? `Removed ${stock.name}` : "Removed");
        } else {
          state.savedSlugs.push(slug);
          showToast(stock ? `Saved ${stock.name}` : "Saved");
        }
        persistSaved();
        render();
      });
    });
  }

  // ==================== GLOBAL SEARCH ====================
  function initSearch() {
    const input = document.getElementById("global-search");
    const dropdown = document.getElementById("search-results");
    if (!input || !dropdown) return;

    function renderDropdown(query) {
      const q = query.trim().toLowerCase();
      const matches = STOCKS.filter((s) => {
        if (!q) return true;
        return (
          s.name.toLowerCase().includes(q) ||
          s.ticker.toLowerCase().includes(q) ||
          s.sector.toLowerCase().includes(q) ||
          s.oneLiner.toLowerCase().includes(q) ||
          s.guidance.statusLabel.toLowerCase().includes(q)
        );
      }).slice(0, 6);

      if (matches.length === 0) {
        dropdown.innerHTML = `<div class="search-empty">No matching company in this pilot. Try “MTAR”, “TD Power”, “data center”, or “no guide”.</div>`;
      } else {
        dropdown.innerHTML = matches.map((s) => {
          const m = computeDerivedMetrics(s);
          return `
            <button type="button" class="search-item" role="option" data-search-slug="${s.slug}">
              <span>
                <span class="search-item-title">${escapeHtml(s.name)}</span>
                <span class="search-item-sub">${escapeHtml(s.ticker)} · ${escapeHtml(s.sector)}</span>
              </span>
              <span class="pill ${getGuidancePillClass(s.guidance.status)}">
                ${escapeHtml(s.guidance.status === "none" ? `${m.trailingPe.toFixed(1)}× P/E` : s.guidance.revenueDisplay)}
              </span>
            </button>
          `;
        }).join("");

        dropdown.querySelectorAll("[data-search-slug]").forEach((btn) => {
          btn.addEventListener("click", () => {
            dropdown.hidden = true;
            input.setAttribute("aria-expanded", "false");
            input.value = "";
            navigate(`#stock/${btn.dataset.searchSlug}`);
          });
        });
      }

      dropdown.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }

    input.addEventListener("focus", () => renderDropdown(input.value));
    input.addEventListener("input", () => renderDropdown(input.value));
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        dropdown.hidden = true; input.setAttribute("aria-expanded", "false"); input.blur();
      } else if (e.key === "Enter") {
        const first = dropdown.querySelector("[data-search-slug]");
        if (first) { e.preventDefault(); first.click(); }
      }
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) {
        dropdown.hidden = true; input.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
        e.preventDefault(); input.focus();
      }
    });
  }

  async function hydrateLiveMarket() {
    try {
      const cacheBust = Math.floor(Date.now() / 900000);
      const resp = await fetch(`./live_market.json?t=${cacheBust}`, { cache: "no-store" });
      if (!resp.ok) return;
      const data = await resp.json();
      if (!data || typeof data !== "object" || !data.stocks) return;

      let changed = false;
      if (data.snapshotDate) activeSnapshotDate = data.snapshotDate;
      if (data.snapshotDateLabel) activeSnapshotLabel = data.snapshotDateLabel;

      STOCKS.forEach((stock) => {
        const live = data.stocks[stock.slug];
        if (!live) return;
        if (typeof live.price === "number" && Number.isFinite(live.price) && live.price > 0) {
          stock.price = live.price;
          changed = true;
        }
        if (live.priceDate) stock.priceDate = live.priceDate;
        if (typeof live.marketCapCr === "number" && Number.isFinite(live.marketCapCr) && live.marketCapCr > 0) {
          stock.marketCapCr = live.marketCapCr;
        }
        if (live.priceHistory1Y && Array.isArray(live.priceHistory1Y.points) && live.priceHistory1Y.points.length > 2) {
          stock.priceHistory1Y = live.priceHistory1Y;
        }
        if (live.fundamentals && typeof live.fundamentals === "object") {
          Object.entries(live.fundamentals).forEach(([k, v]) => {
            if (typeof v === "number" && Number.isFinite(v)) {
              stock.fundamentals[k] = v;
            }
          });
        }
        if (live.peHistory && typeof live.peHistory === "object" && stock.peHistory) {
          if (typeof live.peHistory.median === "number" && Number.isFinite(live.peHistory.median)) {
            stock.peHistory.median = live.peHistory.median;
          }
          if (typeof live.peHistory.low === "number" && Number.isFinite(live.peHistory.low)) {
            stock.peHistory.low = live.peHistory.low;
            if (live.peHistory.lowDate) stock.peHistory.lowDate = live.peHistory.lowDate;
          }
          if (typeof live.peHistory.high === "number" && Number.isFinite(live.peHistory.high)) {
            stock.peHistory.high = live.peHistory.high;
            if (live.peHistory.highDate) stock.peHistory.highDate = live.peHistory.highDate;
          }
        }
        if (typeof live.concallCount === "number" && Number.isFinite(live.concallCount) && live.concallCount > 0 && stock.concallIndex) {
          stock.concallIndex.count = live.concallCount;
        }
        // Keep untouched "current" preset exit P/E models synced to fresh trailing P/E
        const mod = state.forecastModelBySlug[stock.slug];
        if (mod && mod.activePePreset === "current") {
          const freshM = computeDerivedMetrics(stock);
          mod.exitPes = [freshM.trailingPe, freshM.trailingPe, freshM.trailingPe];
        }
      });

      const syncTextEl = document.getElementById("live-sync-text");
      if (syncTextEl) {
        syncTextEl.textContent = `Synced ${formatShortSnapshot(activeSnapshotDate)}`;
      }
      const syncPillEl = document.getElementById("live-sync-pill");
      if (syncPillEl) {
        syncPillEl.classList.add("is-live");
        syncPillEl.title = `Auto-synced via ${data.provider || "NSE EOD"} at ${data.updatedAt || activeSnapshotDate}`;
      }
      const footerSnap = document.getElementById("footer-snapshot-label");
      if (footerSnap) {
        footerSnap.textContent = `Synced ${activeSnapshotLabel}`;
      }

      const activeTag = document.activeElement && document.activeElement.tagName;
      if (changed && !["INPUT", "TEXTAREA", "SELECT"].includes(activeTag)) {
        const rt = parseRoute();
        renderTickerTape(rt.view === "stock" ? rt.slug : null, true);
        render();
      }
    } catch {
      // Silent fallback to static data.js values (e.g. file:// offline mode)
    }
  }

  window.addEventListener("hashchange", render);
  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initSearch();
    render();
    hydrateLiveMarket();
  });
})();
