import { checkRange, escapeHTML as safe } from './format.js';
import { icon } from './icons.js';
import { routeQuery } from './router.js';
import { verdictClass, verdictRules } from './verdict.js';

export function renderMethod(summary, filters) {
  return `<div class="wrap detail method">
    <a class="back-link" href="${safe(`#/${routeQuery(filters)}`)}">${icon('back')} Back to deals</a>
    <h1 id="view-title" tabindex="-1">How we check</h1>
    <p class="method-intro">Each offer links to the product and the page where we read the US price. Check the timestamp for that offer and confirm stock and final price at the store.</p>
    <div class="detail-grid">
      <section class="receipt-panel">
        <h2>Reading the prices</h2>
        <p>Snapshot checked ${checkRange(summary.first, summary.last)}. This catalog is saved locally and prices can change.</p>
        <p>Percent off is the difference between the offer and its labeled reference, divided by that reference and rounded. A retailer’s regular price, comparable value or estimate is its own reference. A 90-day average or a repeat sale price comes from the history named in the detail.</p>
        <p>Store comparisons use identical models and configurations where we found them. The best price compares listed amounts before tax, shipping or any gift cards.</p>
      </section>
      <section class="receipt-panel">
        <h2>Price verdicts</h2>
        <dl class="rules">${Object.entries(verdictRules).map(([label, rule]) => `
          <div><dt><span class="verdict ${verdictClass(label)}">${label}</span></dt><dd>${rule}</dd></div>`
        ).join('')}</dl>
      </section>
    </div>
  </div>`;
}
