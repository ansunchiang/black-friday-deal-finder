import { compareStores } from './compare.js';
import { discount } from './discount.js';
import { checkTime, escapeHTML as safe, money } from './format.js';
import { icon } from './icons.js';
import { dealPath, routeQuery } from './router.js';
import { dealVerdict, verdictClass, verdictRules } from './verdict.js';

function externalLink(url, label, classes = '', accessibleLabel = label) {
  return `<a class="${classes}" href="${safe(url)}" target="_blank" rel="noopener" aria-label="${safe(accessibleLabel)}">${safe(label)} ${icon('out')}</a>`;
}

function sourceLine(source, label) {
  return `<li><span>${label}</span>${externalLink(source.url, source.name)}</li>`;
}

function renderComparison(offers, selected, filters) {
  if (offers.length < 2) return '';
  const best = offers[0].price;
  const tied = offers.filter((offer) => offer.price === best).length > 1;
  return `<section class="receipt-panel compare-panel" aria-labelledby="compare">
    <p class="section-label">SAME MODEL</p>
    <h2 id="compare">Compare ${offers.length} stores</h2>
    <p>Best shelf price ${money(best)}. Taxes, shipping and gift cards are separate.</p>
    <ul class="comparison-list">
      ${offers.map((offer) => `<li>
        <div class="compare-store">
          <a href="${safe(dealPath(offer.id, filters))}"${offer.id === selected.id ? ' aria-current="page"' : ''}>${safe(offer.store)}</a>
          <time datetime="${offer.checked}">${checkTime(offer.checked)}</time>
          ${offer.promo ? `<span class="compare-promo">${safe(offer.promo)}</span>` : ''}
        </div>
        <div class="compare-price">
          <strong>${money(offer.price)}</strong>
          ${offer.price === best ? `<span class="verdict record-low">${tied ? 'Tied best' : 'Best price'}</span>` : `<span class="price-gap">+${money(offer.price - best)}</span>`}
        </div>
        ${externalLink(offer.url, 'Shop', 'shop-link', `Shop at ${offer.store}`)}
      </li>`).join('')}
    </ul>
  </section>`;
}

export function renderDetail(deal, catalog, filters) {
  const home = safe(`#/${routeQuery(filters)}`);
  const back = `<a class="back-link" href="${home}">${icon('back')} Back to deals</a>`;
  if (!deal) return `<div class="wrap detail">${back}<h1 id="view-title" tabindex="-1">Deal unavailable</h1><p>This link has no matching deal in the saved catalog.</p></div>`;
  const verdict = dealVerdict(deal);
  const offers = compareStores(catalog, deal);
  return `<div class="wrap detail">
    ${back}
    <div class="deal-hero">
      <div class="deal-intro">
        <p class="section-label">${icon(deal.category)} ${safe(deal.category)} <span>·</span> ${safe(deal.store)}</p>
        <h1 id="view-title" tabindex="-1">${safe(deal.title)}</h1>
        <p class="detail-check">${icon('clock')} Checked <time datetime="${deal.checked}">${checkTime(deal.checked)}</time></p>
        ${deal.note ? `<p class="condition">${safe(deal.note)}</p>` : ''}
      </div>
      <aside class="price-ticket" aria-label="Offer price">
        <div class="ticket-top"><span>OFFER PRICE</span><span class="saving">${discount(deal)}% off</span></div>
        <strong class="ticket-price">${money(deal.price)}</strong>
        <p>${money(deal.was)} <span>${safe(deal.wasKind)}</span></p>
        ${externalLink(deal.url, `Shop at ${deal.store}`, 'primary-link')}
      </aside>
    </div>
    <div class="detail-grid${offers.length < 2 ? ' single' : ''}">
      <section class="receipt-panel" aria-labelledby="evidence">
        <p class="section-label">PRICE EVIDENCE</p>
        <h2 id="evidence">What we read</h2>
        <p>${safe(deal.evidence)}</p>
        <div class="verdict-box">
          <span class="verdict ${verdictClass(verdict)}">${verdict}</span>
          <p>${verdictRules[verdict]}</p>
        </div>
        <ul class="source-list">
          ${sourceLine(deal.source, 'Price source')}
          ${deal.historySource ? sourceLine(deal.historySource, 'Price history') : ''}
        </ul>
      </section>
      ${renderComparison(offers, deal, filters)}
    </div>
  </div>`;
}
