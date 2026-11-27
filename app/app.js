// America by the Numbers — application shell and hash router.
// The sidebar, header note and footer live here; each page's HTML comes from
// views.js. The only interactive controls are on the States page (search and
// the population sort), wired after every render.

import { overviewView, populationView, economyView, statesView, societyView } from './views.js';

const NAV = [
  { hash: '#/', label: 'Overview' },
  { hash: '#/population', label: 'Population' },
  { hash: '#/economy', label: 'Economy' },
  { hash: '#/states', label: 'States' },
  { hash: '#/society', label: 'Society' },
];

// UI state for the states table, kept across re-renders.
const statesUI = { query: '', sortDir: 'desc' };

function currentRoute() {
  const hash = window.location.hash || '#/';
  const known = NAV.map((n) => n.hash);
  return known.includes(hash) ? hash : '#/';
}

function shell(route, pageHtml) {
  const links = NAV.map(
    (n) => `<a href="${n.hash}" class="nav-link${n.hash === route ? ' active' : ''}">${n.label}</a>`,
  ).join('');
  return `
  <div class="layout">
    <aside class="sidebar">
      <div class="brand">
        <p class="brand-mark">US</p>
        <div>
          <p class="brand-name">America by the Numbers</p>
          <p class="brand-sub">United States National Statistics</p>
        </div>
      </div>
      <nav class="nav">${links}</nav>
      <p class="sidebar-note">Data as of November 2026.<br/>Official statistics of the United States,
      compiled from the federal statistical agencies.</p>
    </aside>
    <div class="content-wrap">
      <header class="topbar">
        <p class="topbar-title">America by the Numbers</p>
        <p class="topbar-note">Data as of November 2026</p>
      </header>
      <main class="content">${pageHtml}</main>
      <footer class="footer">
        <p>America by the Numbers — an independent presentation of published United States statistics.
        Figures: U.S. Census Bureau &middot; Bureau of Economic Analysis &middot; Bureau of Labor Statistics
        &middot; CDC / NCHS &middot; U.S. Department of the Treasury.</p>
      </footer>
    </div>
  </div>`;
}

function pageFor(route) {
  switch (route) {
    case '#/population':
      return populationView();
    case '#/economy':
      return economyView();
    case '#/states':
      return statesView(statesUI);
    case '#/society':
      return societyView();
    default:
      return overviewView();
  }
}

// After the states page renders, wire the search box and the sort header.
// Re-rendering on each keystroke would drop focus, so focus and caret are
// restored to the search box when it was the element being used.
function wireStatesPage(route) {
  if (route !== '#/states') return;
  const input = document.getElementById('state-search');
  const sortBtn = document.getElementById('sort-pop');
  if (input) {
    input.addEventListener('input', () => {
      const caret = input.selectionStart;
      statesUI.query = input.value;
      render(true);
      const fresh = document.getElementById('state-search');
      if (fresh) {
        fresh.focus();
        try {
          fresh.setSelectionRange(caret, caret);
        } catch (err) {
          /* search inputs in some browsers reject caret control; focus is enough */
        }
      }
    });
  }
  if (sortBtn) {
    sortBtn.addEventListener('click', () => {
      statesUI.sortDir = statesUI.sortDir === 'desc' ? 'asc' : 'desc';
      render(true);
      const freshSort = document.getElementById('sort-pop');
      if (freshSort) freshSort.focus();
    });
  }
}

function render(keepScroll) {
  const route = currentRoute();
  const app = document.getElementById('app');
  app.innerHTML = shell(route, pageFor(route));
  wireStatesPage(route);
  if (!keepScroll) window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => render(false));
render(false);
