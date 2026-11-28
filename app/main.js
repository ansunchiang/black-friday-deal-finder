import { deals } from './js/deals-data.js';
import { filterOptions, matchingDeals, readFilters } from './js/filters.js';
import { renderControls } from './js/render-controls.js';
import { renderDeals, renderFinder } from './js/render-list.js';
import { readRoute, routeQuery } from './js/router.js';
import { verdictLabels } from './js/verdict.js';

const content = document.querySelector('#content');
const finderNav = document.querySelector('#finder-nav');
const checksNav = document.querySelector('#checks-nav');
const categories = filterOptions(deals, 'category');
const stores = filterOptions(deals, 'store');
const checks = deals.map((deal) => deal.checked).sort();
const summary = { first: checks[0], last: checks.at(-1), stores: stores.length, categories: categories.length };
const brand = 'Drop Ledger';
let navigation = 0;

function linkToCurrentFilters(filters) {
  const query = routeQuery(filters);
  finderNav.href = `#/${query}`;
  checksNav.href = `#/how-we-check${query}`;
}

function showResults(form, filters) {
  const matches = matchingDeals(deals, filters);
  const refinements = [filters.category, filters.store, filters.min && `${filters.min}%+`, filters.verdict].filter(Boolean);
  const active = [...refinements, filters.q.trim() && `“${filters.q.trim()}”`].filter(Boolean);
  content.querySelector('#deal-count').textContent = `${matches.length} of ${deals.length} deals`;
  content.querySelector('#active-filters').textContent = active.join(' · ');
  content.querySelector('#reset-filters').hidden = !active.length && (!filters.sort || filters.sort === 'best');
  content.querySelector('#active-count').textContent = refinements.length || '';
  for (const select of form.querySelectorAll('select')) {
    select.classList.toggle('chosen', Boolean(select.value) && select.value !== 'best');
  }
  content.querySelector('#deal-grid').innerHTML = renderDeals(matches, filters);
}

function mountFinder(filters) {
  const controls = renderControls(filters, categories, stores, verdictLabels);
  content.innerHTML = renderFinder(controls, summary);
  const form = content.querySelector('#filters');
  const toggle = content.querySelector('#filter-toggle');

  function updateResults() {
    const values = new URLSearchParams(new FormData(form));
    const current = readFilters(values, categories, stores, verdictLabels);
    if (current.sort === 'best') current.sort = '';
    history.replaceState(null, '', `#/${routeQuery(current)}`);
    linkToCurrentFilters(current);
    showResults(form, current);
  }

  form.addEventListener('submit', (event) => event.preventDefault());
  form.querySelector('input').addEventListener('input', updateResults);
  form.addEventListener('change', (event) => {
    if (event.target instanceof HTMLSelectElement) updateResults();
  });
  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
  });
  content.querySelector('.finder').addEventListener('click', (event) => {
    if (!event.target.closest('[data-reset]')) return;
    for (const field of form.elements) {
      if (field.name) field.value = field.name === 'sort' ? 'best' : '';
    }
    updateResults();
    form.querySelector('input').focus();
  });
  showResults(form, filters);
}

async function navigate(moveFocus) {
  const revision = ++navigation;
  const { view, id, params } = readRoute();
  const filters = readFilters(params, categories, stores, verdictLabels);
  window.__shotReady = false;

  if (view === 'deal') {
    const { renderDetail } = await import('./js/render-detail.js');
    if (revision !== navigation) return;
    const deal = deals.find((offer) => offer.id === id);
    content.innerHTML = renderDetail(deal, deals, filters);
    document.title = `${deal?.title ?? 'Deal unavailable'} — ${brand}`;
  } else if (view === 'checks') {
    const { renderMethod } = await import('./js/render-method.js');
    if (revision !== navigation) return;
    content.innerHTML = renderMethod(summary, filters);
    document.title = `How we check — ${brand}`;
  } else {
    mountFinder(filters);
    document.title = `${brand} — Black Friday & Cyber Monday`;
  }

  linkToCurrentFilters(filters);
  for (const [link, current] of [[finderNav, view === 'finder'], [checksNav, view === 'checks']]) {
    if (current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
  if (moveFocus) content.querySelector('#view-title')?.focus({ preventScroll: true });
  window.__shotReady = true;
}

document.querySelector('.skip').addEventListener('click', (event) => {
  event.preventDefault();
  content.focus();
});
window.addEventListener('hashchange', () => navigate(true));
navigate(false);
