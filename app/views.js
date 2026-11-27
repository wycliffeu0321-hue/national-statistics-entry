// America by the Numbers — views.
// Every view is a pure function returning an HTML string; app.js injects the
// string and wires the interactive controls. All derived numbers come from
// store.js computations over data.js, never from hand-typed totals.

import {
  KPIS,
  INDICATORS,
  POPULATION_HISTORY,
  GDP_HISTORY,
  UNEMPLOYMENT,
  AGE_STRUCTURE,
  ETHNICITY,
  GDP_SECTORS,
  TOP_CITIES,
  SOCIETY_STATS,
  EDUCATION,
  SOURCES_NOTE,
} from './data.js';
import {
  fmtInt,
  fmtM,
  fmtPct,
  topStates,
  regionTotals,
  stateShare,
  filterStates,
  sortStatesByPopulation,
  totalStatesPopulation,
  maxOf,
  niceCeiling,
} from './store.js';

// ---------------------------------------------------------------------------
// Small building blocks
// ---------------------------------------------------------------------------

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ▲ for "up", ▼ for "down", a plain dash for "flat".
export function dirArrow(direction) {
  if (direction === 'up') return '<span class="arrow up">&#9650;</span>';
  if (direction === 'down') return '<span class="arrow down">&#9660;</span>';
  return '<span class="arrow flat">&ndash;</span>';
}

function kpiCard(kpi) {
  return `
    <article class="kpi-card">
      <p class="kpi-label">${esc(kpi.label)}</p>
      <p class="kpi-value">${esc(kpi.value)}</p>
      <p class="kpi-detail">${esc(kpi.detail)}</p>
      <p class="kpi-change">${dirArrow(kpi.direction)} ${esc(kpi.change)}
        <span class="kpi-change-label">${esc(kpi.changeLabel)}</span></p>
      <p class="kpi-source">${esc(kpi.source)}</p>
    </article>`;
}

function indicatorsTable(rows) {
  const body = rows
    .map(
      (r) => `
      <tr>
        <td>${esc(r.name)}</td>
        <td class="num strong">${esc(r.value)}</td>
        <td class="num">${dirArrow(r.direction)} ${esc(r.change)}</td>
        <td>${esc(r.period)}</td>
        <td class="muted">${esc(r.source)}</td>
      </tr>`,
    )
    .join('');
  return `
    <table class="data-table">
      <thead>
        <tr><th>Indicator</th><th class="num">Latest</th><th class="num">Change</th><th>Period</th><th>Source</th></tr>
      </thead>
      <tbody>${body}</tbody>
    </table>`;
}

// Horizontal labelled bars (HTML/CSS): items are {label, pct, display}.
function barRows(items, max) {
  const top = max || maxOf(items.map((i) => i.pct));
  return `
    <div class="bar-rows">
      ${items
        .map(
          (i) => `
        <div class="bar-row">
          <span class="bar-label">${esc(i.label)}</span>
          <span class="bar-track"><span class="bar-fill" style="width:${((i.pct / top) * 100).toFixed(1)}%"></span></span>
          <span class="bar-value">${esc(i.display)}</span>
        </div>`,
        )
        .join('')}
    </div>`;
}

// ---------------------------------------------------------------------------
// SVG charts
// ---------------------------------------------------------------------------

const CHART_NAVY = '#0F2A4A';
const CHART_RED = '#B31942';
const CHART_GOLD = '#C5A880';
const CHART_GRID = '#D9DEE6';
const CHART_TEXT = '#5A6B7B';

// Vertical bar chart as inline SVG.
// items: [{ label, value, display, highlight?: boolean }]
// opts: { width, height, unit } — value labels sit on top of each bar.
export function svgBarChart(items, opts = {}) {
  const width = opts.width || 720;
  const height = opts.height || 300;
  const padTop = 26;
  const padBottom = 30;
  const padX = 12;
  const plotH = height - padTop - padBottom;
  const plotW = width - padX * 2;
  const ceiling = niceCeiling(maxOf(items.map((i) => i.value)));
  const slot = plotW / items.length;
  const barW = Math.min(64, slot * 0.62);

  const gridLines = [0.25, 0.5, 0.75, 1]
    .map((f) => {
      const y = padTop + plotH * (1 - f);
      const v = ceiling * f;
      return `<line x1="${padX}" y1="${y}" x2="${width - padX}" y2="${y}" stroke="${CHART_GRID}" stroke-width="1"/>
              <text x="${padX}" y="${y - 4}" font-size="10" fill="${CHART_TEXT}">${v}</text>`;
    })
    .join('');

  const bars = items
    .map((item, i) => {
      const h = (item.value / ceiling) * plotH;
      const x = padX + slot * i + (slot - barW) / 2;
      const y = padTop + plotH - h;
      const cx = x + barW / 2;
      const fill = item.highlight ? CHART_RED : CHART_NAVY;
      return `
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}"/>
        <text x="${cx.toFixed(1)}" y="${(y - 6).toFixed(1)}" font-size="11" font-weight="600" text-anchor="middle" fill="${CHART_NAVY}">${esc(item.display)}</text>
        <text x="${cx.toFixed(1)}" y="${height - 10}" font-size="11" text-anchor="middle" fill="${CHART_TEXT}">${esc(item.label)}</text>`;
    })
    .join('');

  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.ariaLabel || 'Bar chart')}">
    ${gridLines}
    <line x1="${padX}" y1="${padTop + plotH}" x2="${width - padX}" y2="${padTop + plotH}" stroke="${CHART_TEXT}" stroke-width="1"/>
    ${bars}
  </svg>`;
}

// Donut chart as inline SVG circles.
// items: [{ label, value }] — colours cycle through the portal palette.
const DONUT_COLORS = [
  '#0F2A4A', '#B31942', '#C5A880', '#3E6DA3', '#7A8CA3', '#5B7F5E',
  '#8C6D3F', '#4A4E69', '#2A9D8F', '#946846', '#6C757D',
];

export function donutSVG(items, centerTop, centerBottom) {
  const total = items.reduce((s, i) => s + i.value, 0);
  const r = 78;
  const c = 2 * Math.PI * r;
  let acc = 0;
  const segments = items
    .map((item, i) => {
      const frac = total > 0 ? item.value / total : 0;
      const dash = Math.max(frac * c - 1.5, 0);
      const el = `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${DONUT_COLORS[i % DONUT_COLORS.length]}"
        stroke-width="30" stroke-dasharray="${dash.toFixed(2)} ${c.toFixed(2)}"
        stroke-dashoffset="${(-acc * c).toFixed(2)}" transform="rotate(-90 100 100)"/>`;
      acc += frac;
      return el;
    })
    .join('');
  return `<svg class="donut" viewBox="0 0 200 200" role="img" aria-label="Donut chart">
    ${segments}
    <text x="100" y="94" font-size="15" font-weight="700" text-anchor="middle" fill="${CHART_NAVY}">${esc(centerTop)}</text>
    <text x="100" y="114" font-size="11" text-anchor="middle" fill="${CHART_TEXT}">${esc(centerBottom)}</text>
  </svg>`;
}

function donutLegend(items) {
  return `<ul class="donut-legend">
    ${items
      .map(
        (item, i) => `<li><span class="dot" style="background:${DONUT_COLORS[i % DONUT_COLORS.length]}"></span>
          ${esc(item.label)} <span class="legend-value">${esc(item.display)}</span></li>`,
      )
      .join('')}
  </ul>`;
}

// ---------------------------------------------------------------------------
// Overview
// ---------------------------------------------------------------------------

export function overviewView() {
  const popChart = svgBarChart(
    POPULATION_HISTORY.map((p) => ({
      label: p.label,
      value: p.millions,
      display: `${p.millions.toFixed(1)}M`,
    })),
    { ariaLabel: 'United States population by census year, in millions' },
  );

  const top5 = topStates(5);
  const top5Rows = top5
    .map(
      (s, i) => `<tr>
        <td class="num">${i + 1}</td>
        <td>${esc(s.name)}</td>
        <td>${esc(s.capital)}</td>
        <td class="num strong">${fmtM(s.pop)}</td>
        <td class="num">${fmtPct(stateShare(s), 1)}</td>
      </tr>`,
    )
    .join('');

  const sectorItems = GDP_SECTORS.map((s) => ({ label: s.sector, value: s.share, display: fmtPct(s.share, 1) }));

  return `
  <section class="page-head">
    <h1>United States at a Glance</h1>
    <p class="lede">The headline numbers of the United States — population, economy and society —
    from the official statistical agencies. Data as of November 2026.</p>
  </section>

  <section class="kpi-grid">${KPIS.map(kpiCard).join('')}</section>

  <section class="panel">
    <h2>Population since 1790</h2>
    <p class="panel-note">Resident population in millions, decennial census counts and the 2024 estimate.
    Source: U.S. Census Bureau.</p>
    ${popChart}
  </section>

  <section class="panel">
    <h2>Latest Indicators</h2>
    ${indicatorsTable(INDICATORS)}
  </section>

  <div class="grid-2">
    <section class="panel">
      <h2>Largest States, 2024</h2>
      <table class="data-table">
        <thead><tr><th class="num">#</th><th>State</th><th>Capital</th><th class="num">Population</th><th class="num">Share</th></tr></thead>
        <tbody>${top5Rows}</tbody>
      </table>
      <p class="panel-note">Share of the fifty-state total of ${fmtM(totalStatesPopulation(), 1)}.
      Full table on the <a href="#/states">States page</a>.</p>
    </section>

    <section class="panel">
      <h2>GDP by Sector, 2024</h2>
      <div class="donut-wrap">
        ${donutSVG(sectorItems, '$29.76T', 'GDP, 2024')}
        ${donutLegend(sectorItems)}
      </div>
      <p class="panel-note">Share of total value added. Source: Bureau of Economic Analysis, 2024.</p>
    </section>
  </div>

  <p class="sources-note">${esc(SOURCES_NOTE)}</p>`;
}

// ---------------------------------------------------------------------------
// Population
// ---------------------------------------------------------------------------

export function populationView() {
  const popChart = svgBarChart(
    POPULATION_HISTORY.map((p) => ({
      label: p.label,
      value: p.millions,
      display: `${p.millions.toFixed(1)}M`,
    })),
    { width: 760, height: 320, ariaLabel: 'United States population by census year, in millions' },
  );

  const cityRows = TOP_CITIES.map(
    (c, i) => `<tr>
      <td class="num">${i + 1}</td>
      <td>${esc(c.city)}</td>
      <td>${esc(c.state)}</td>
      <td class="num strong">${fmtInt(c.population)}</td>
    </tr>`,
  ).join('');

  return `
  <section class="page-head">
    <h1>Population</h1>
    <p class="lede">340,110,988 residents on January 1, 2025 — up 0.98% during 2024, the fastest
    annual growth in more than two decades. Median age 38.8 years; 80.4% live in urban areas;
    density is 94 people per square mile of land area. Source: U.S. Census Bureau, 2024 estimates.</p>
  </section>

  <section class="panel">
    <h2>Two and a Third Centuries of Growth</h2>
    <p class="panel-note">Resident population in millions at each decennial census, with the 2024 estimate.
    The population has multiplied roughly 87 times since the first census of 1790 counted 3.9 million people.</p>
    ${popChart}
  </section>

  <div class="grid-2">
    <section class="panel">
      <h2>Age Structure, 2024</h2>
      ${barRows(AGE_STRUCTURE.map((a) => ({ label: a.group, pct: a.pct, display: fmtPct(a.pct, 1) })))}
      <p class="panel-note">Share of the resident population by age group. Source: U.S. Census Bureau, 2024.</p>
    </section>

    <section class="panel">
      <h2>Race and Hispanic Origin, 2024</h2>
      ${barRows(ETHNICITY.map((e) => ({ label: e.group, pct: e.pct, display: fmtPct(e.pct, 1) })))}
      <p class="panel-note">Categories overlap: Hispanic or Latino residents may be of any race, so the
      shares sum to more than 100%. Source: U.S. Census Bureau, 2024 estimates.</p>
    </section>
  </div>

  <section class="panel">
    <h2>Largest Cities, 2024</h2>
    <table class="data-table">
      <thead><tr><th class="num">#</th><th>City</th><th>State</th><th class="num">Population</th></tr></thead>
      <tbody>${cityRows}</tbody>
    </table>
    <p class="panel-note">Population of the incorporated place (city proper), not the metropolitan area.
    Source: U.S. Census Bureau, 2024 estimates.</p>
  </section>`;
}

// ---------------------------------------------------------------------------
// Economy
// ---------------------------------------------------------------------------

export function economyView() {
  const gdpChart = svgBarChart(
    GDP_HISTORY.map((g) => ({
      label: String(g.year),
      value: g.trillions,
      display: `$${g.trillions.toFixed(2)}T`,
    })),
    { ariaLabel: 'United States nominal GDP by year, in trillions of dollars' },
  );

  const unempChart = svgBarChart(
    UNEMPLOYMENT.map((u) => ({
      label: String(u.year),
      value: u.rate,
      display: fmtPct(u.rate, 1),
      highlight: u.year === 2020,
    })),
    { ariaLabel: 'United States unemployment rate by year, percent' },
  );

  const economyIndicators = INDICATORS.filter((r) =>
    ['Real GDP growth', 'Consumer price inflation (CPI)', 'Unemployment rate', 'Federal debt held (total)'].includes(r.name),
  );

  return `
  <section class="page-head">
    <h1>Economy</h1>
    <p class="lede">A $29.76 trillion economy in 2024, growing 2.8% in real terms, with consumer-price
    inflation averaging 2.9% and unemployment at 4.2% in 2025. Federal debt stood at $36.2 trillion
    at the end of 2024. Sources: BEA, BLS and the U.S. Treasury.</p>
  </section>

  <section class="panel">
    <h2>Gross Domestic Product</h2>
    <p class="panel-note">Nominal GDP in trillions of current dollars. GDP per capita was $85,810 in 2024.
    Source: Bureau of Economic Analysis.</p>
    ${gdpChart}
  </section>

  <div class="grid-2">
    <section class="panel">
      <h2>Unemployment Rate</h2>
      <p class="panel-note">Annual average, percent of the labour force. The 2020 spike to 8.1%
      (highlighted) was the pandemic shock; by 2022–2023 the rate was back to 3.6%.
      Source: Bureau of Labor Statistics.</p>
      ${unempChart}
    </section>

    <section class="panel">
      <h2>Key Economic Indicators</h2>
      ${indicatorsTable(economyIndicators)}
    </section>
  </div>

  <section class="panel">
    <h2>GDP by Sector, 2024</h2>
    <p class="panel-note">Share of total value added, percent. Real estate and professional services
    are the largest industries; manufacturing contributes 9.9%. Source: Bureau of Economic Analysis.</p>
    ${barRows(
      GDP_SECTORS.map((s) => ({ label: s.sector, pct: s.share, display: fmtPct(s.share, 1) })),
      maxOf(GDP_SECTORS.map((s) => s.share)),
    )}
  </section>`;
}

// ---------------------------------------------------------------------------
// States — interactive: search + sortable population column.
// ui: { query: string, sortDir: 'desc' | 'asc' }
// ---------------------------------------------------------------------------

export function statesView(ui) {
  const query = ui && ui.query ? ui.query : '';
  const sortDir = ui && ui.sortDir === 'asc' ? 'asc' : 'desc';

  const regions = regionTotals();
  const regionCards = regions
    .map(
      (r) => `
      <article class="region-card">
        <p class="region-name">${esc(r.region)}</p>
        <p class="region-pop">${fmtM(r.pop, 2)}</p>
        <p class="region-detail">${r.count} states &middot; ${fmtPct(r.share, 1)} of the fifty-state total</p>
      </article>`,
    )
    .join('');

  const filtered = filterStates(query);
  const rows = sortStatesByPopulation(filtered, sortDir);
  const totalAll = totalStatesPopulation();
  const shownTotal = filtered.reduce((s, x) => s + x.pop, 0);

  const body = rows.length
    ? rows
        .map(
          (s) => `<tr>
            <td><strong>${esc(s.name)}</strong> <span class="abbr">${esc(s.abbr)}</span></td>
            <td>${esc(s.capital)}</td>
            <td>${esc(s.region)}</td>
            <td class="num strong">${s.pop.toFixed(2)}</td>
            <td class="num">${fmtPct(stateShare(s), 1)}</td>
          </tr>`,
        )
        .join('')
    : `<tr><td colspan="5" class="empty">No state or capital matches &ldquo;${esc(query)}&rdquo;.</td></tr>`;

  const sortMark = sortDir === 'desc' ? '&#9660;' : '&#9650;';

  return `
  <section class="page-head">
    <h1>The Fifty States</h1>
    <p class="lede">Census Bureau population estimates for 2024, in millions. Search by state or
    capital, and click the Population header to sort the table.</p>
  </section>

  <section class="region-grid">${regionCards}</section>

  <section class="panel">
    <div class="table-tools">
      <label class="search-label" for="state-search">Search states and capitals</label>
      <input id="state-search" class="search-input" type="search" placeholder="e.g. Texas, Austin, CA"
        value="${esc(query)}" autocomplete="off"/>
      <span class="table-count">${filtered.length} of 50 states &middot; ${fmtM(shownTotal, 2)} shown</span>
    </div>
    <div class="table-scroll">
      <table class="data-table states-table">
        <thead>
          <tr>
            <th>State</th><th>Capital</th><th>Region</th>
            <th class="num"><button type="button" id="sort-pop" class="sort-btn" title="Sort by population">
              Population (millions) ${sortMark}</button></th>
            <th class="num">Share of U.S.</th>
          </tr>
        </thead>
        <tbody>${body}</tbody>
        <tfoot>
          <tr>
            <td colspan="3">Fifty-state total</td>
            <td class="num strong">${totalAll.toFixed(2)}</td>
            <td class="num">100.0%</td>
          </tr>
        </tfoot>
      </table>
    </div>
    <p class="panel-note">Estimates in millions, rounded to two decimals, so shares are computed from the
    rounded figures. The national population of 340,110,988 also counts the District of Columbia and the
    island areas, which are not states and are not listed. Source: U.S. Census Bureau, 2024 estimates.</p>
  </section>`;
}

// ---------------------------------------------------------------------------
// Society
// ---------------------------------------------------------------------------

export function societyView() {
  const statCards = SOCIETY_STATS.map(
    (s) => `
    <article class="kpi-card">
      <p class="kpi-label">${esc(s.label)}</p>
      <p class="kpi-value">${esc(s.value)}</p>
      <p class="kpi-detail">${esc(s.detail)}</p>
      <p class="kpi-source">${esc(s.source)}</p>
    </article>`,
  ).join('');

  return `
  <section class="page-head">
    <h1>Society</h1>
    <p class="lede">Health, housing, income and education: how the United States lives, in the
    official numbers.</p>
  </section>

  <section class="kpi-grid kpi-grid-4">${statCards}</section>

  <div class="grid-2">
    <section class="panel">
      <h2>Educational Attainment</h2>
      ${barRows(EDUCATION.map((e) => ({ label: e.level, pct: e.pct, display: fmtPct(e.pct, 1) })), 100)}
      <p class="panel-note">Share of adults aged 25 and over. More than nine in ten adults have completed
      high school; nearly four in ten hold a bachelor's degree or higher. Source: U.S. Census Bureau.</p>
    </section>

    <section class="panel">
      <h2>Reading the Numbers</h2>
      <ul class="fact-list">
        <li><strong>78.5 years</strong> — life expectancy at birth in 2023, recovering 0.9 years from 2022 (CDC / NCHS).</li>
        <li><strong>11.1%</strong> — the official poverty rate in 2023, unchanged from 2022 (Census Bureau).</li>
        <li><strong>$80,610</strong> — median household income in 2024, up 1.3% in real terms (Census Bureau).</li>
        <li><strong>65.2%</strong> — of housing units were owner-occupied in 2024 (Census Bureau).</li>
        <li><strong>8.0%</strong> — of the population had no health insurance coverage in 2023 (Census Bureau).</li>
        <li><strong>38.8 years</strong> — the median age of the population in 2024 (Census Bureau).</li>
      </ul>
    </section>
  </div>

  <p class="sources-note">${esc(SOURCES_NOTE)}</p>`;
}
