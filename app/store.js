// America by the Numbers — formatting helpers and computations.
// Everything on the site that is a derived number (state totals, regional
// totals, rankings, chart scales) is computed here from app/data.js, so the
// pages can never disagree with the underlying figures.

import { STATES, REGIONS } from './data.js';

// ---------------------------------------------------------------------------
// Number formatting
// ---------------------------------------------------------------------------

// 340110988 -> "340,110,988"
export function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// A population held in millions -> "39.43 million" / "340.1 million".
export function fmtM(millions, digits = 2) {
  return `${millions.toFixed(digits)} million`;
}

// A population held in millions -> an exact-looking resident count, used only
// where the table is labelled as millions-derived (states page footer).
export function fmtMillionsExact(millions) {
  return fmtInt(millions * 1e6);
}

// 29.76 -> "$29.76 trillion"
export function fmtT(trillions, digits = 2) {
  return `$${trillions.toFixed(digits)} trillion`;
}

// 0.98 -> "+0.98%", -0.1 -> "-0.1%", 2.9 -> "2.9%"
export function fmtPct(value, digits = 1, signed = false) {
  const sign = signed && value > 0 ? '+' : '';
  return `${sign}${value.toFixed(digits)}%`;
}

// ---------------------------------------------------------------------------
// Computations over the state table
// ---------------------------------------------------------------------------

// Sum of the fifty state estimates, in millions.
export function totalStatesPopulation(states = STATES) {
  return states.reduce((sum, s) => sum + s.pop, 0);
}

// The n most populous states, largest first.
export function topStates(n, states = STATES) {
  return [...states].sort((a, b) => b.pop - a.pop).slice(0, n);
}

// States sorted by population; dir is "desc" (largest first) or "asc".
export function sortStatesByPopulation(states, dir = 'desc') {
  const sorted = [...states].sort((a, b) => a.pop - b.pop);
  return dir === 'desc' ? sorted.reverse() : sorted;
}

// Per-region totals: [{ region, states: count, pop: millions, share: pct }].
export function regionTotals(states = STATES) {
  const total = totalStatesPopulation(states);
  return REGIONS.map((region) => {
    const inRegion = states.filter((s) => s.region === region);
    const pop = inRegion.reduce((sum, s) => sum + s.pop, 0);
    return {
      region,
      count: inRegion.length,
      pop,
      share: total > 0 ? (pop / total) * 100 : 0,
    };
  });
}

// A state's share of the fifty-state total, in percent.
export function stateShare(state, states = STATES) {
  const total = totalStatesPopulation(states);
  return total > 0 ? (state.pop / total) * 100 : 0;
}

// Rank of a state by population (1 = largest), by name lookup.
export function stateRank(name, states = STATES) {
  const sorted = [...states].sort((a, b) => b.pop - a.pop);
  const idx = sorted.findIndex((s) => s.name === name);
  return idx === -1 ? null : idx + 1;
}

// Filter the state table by a search string (name, capital, abbreviation).
export function filterStates(query, states = STATES) {
  const q = query.trim().toLowerCase();
  if (!q) return [...states];
  return states.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.capital.toLowerCase().includes(q) ||
      s.abbr.toLowerCase() === q,
  );
}

// ---------------------------------------------------------------------------
// Chart scaling helpers
// ---------------------------------------------------------------------------

// Largest value in a list of numbers (0 for an empty list).
export function maxOf(values) {
  return values.reduce((m, v) => (v > m ? v : m), 0);
}

// Smallest value in a list of numbers (Infinity-safe for our data sizes).
export function minOf(values) {
  return values.reduce((m, v) => (v < m ? v : m), values.length ? values[0] : 0);
}

// A "nice" axis ceiling: round a maximum up to 1/2/2.5/4/5/10 x 10^k so chart
// scales land on round numbers (e.g. 340.1 -> 400, 8.1 -> 10, 29.76 -> 40).
export function niceCeiling(value) {
  if (value <= 0) return 1;
  const power = Math.pow(10, Math.floor(Math.log10(value)));
  const scaled = value / power;
  const steps = [1, 2, 2.5, 4, 5, 10];
  for (const step of steps) {
    if (scaled <= step) return step * power;
  }
  return 10 * power;
}
