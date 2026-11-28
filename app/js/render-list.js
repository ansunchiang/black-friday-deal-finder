import { discount } from './discount.js';
import { checkRange, checkTime, escapeHTML as safe, money, shortBasis, timeOfDay } from './format.js';
import { icon } from './icons.js';
import { dealPath } from './router.js';
import { dealVerdict, verdictClass } from './verdict.js';

export function renderFinder(controls, summary) {
  return `<section class="masthead">
    <div class="wrap masthead-inner">
      <div>
        <p class="season">US DEAL FINDER <span>·</span> NOV 2026</p>
        <h1 id="view-title" tabindex="-1">Black Friday <span>&amp; Cyber Monday</span></h1>
      </div>
      <aside class="snapshot" aria-label="Deal snapshot">
        <strong><span class="snapshot-dot"></span> Last checked</strong>
        <span>${checkRange(summary.first, summary.last)}</span>
        <span>${summary.stores} stores · ${summary.categories} categories</span>
      </aside>
    </div>
  </section>
  <section class="wrap finder" aria-labelledby="view-title">
    ${controls}
    <div class="results-bar">
      <p id="deal-count" role="status" aria-live="polite"></p>
      <p id="active-filters" aria-label="Active filters"></p>
      <button data-reset id="reset-filters" class="reset-filters" type="button" hidden>Clear filters</button>
    </div>
    <div id="deal-grid" class="deal-grid" aria-label="Matching deals"></div>
  </section>`;
}

function dealCard(deal, filters) {
  const verdict = dealVerdict(deal);
  const detail = safe(dealPath(deal.id, filters));
  return `<article class="deal-card ${verdictClass(verdict)}" data-deal="${deal.id}">
    <div class="card-top">
      <span class="card-store">${icon(deal.category)} ${safe(deal.store)}</span>
      <span class="verdict ${verdictClass(verdict)}">${verdict}</span>
    </div>
    <h2><a href="${detail}">${safe(deal.title)}</a></h2>
    <div class="card-prices">
      <strong class="price">${money(deal.price)}</strong>
      <span class="reference" title="${safe(deal.wasKind)}"><span>${shortBasis[deal.wasKind]}</span> ${money(deal.was)}</span>
      <span class="saving">${discount(deal)}% off</span>
    </div>
    <div class="card-foot">
      <span class="card-evidence">
        <time datetime="${deal.checked}" title="Checked ${checkTime(deal.checked)}" aria-label="Checked ${checkTime(deal.checked)}">${icon('clock')} ${timeOfDay(deal.checked)}</time>
        <span class="card-source" title="${safe(deal.source.name)}">· ${safe(deal.source.outlet ?? 'Store page')}</span>
      </span>
      <a class="shop-link" href="${safe(deal.url)}" target="_blank" rel="noopener" aria-label="Shop ${safe(deal.title)} at ${safe(deal.store)}">Shop ${icon('out')}</a>
    </div>
  </article>`;
}

export function renderDeals(deals, filters) {
  if (!deals.length) {
    return `<div class="empty-state">
      <h2>No deals match</h2>
      <p>Try another product name or widen your filters.</p>
      <button data-reset type="button" class="primary-link">Clear filters</button>
    </div>`;
  }
  return deals.map((deal) => dealCard(deal, filters)).join('');
}
