import { minimums, sortLabels } from './filters.js';
import { escapeHTML as safe } from './format.js';
import { icon } from './icons.js';

function optionsFor(values) {
  return values.map((value) => [value, value]);
}

function control(name, label, items, selected) {
  const options = items.map(([value, text]) => (
    `<option value="${safe(value)}"${value === selected ? ' selected' : ''}>${safe(text)}</option>`
  )).join('');
  return `<label>${label}<select name="${name}">${options}</select></label>`;
}

export function renderControls(filters, categories, stores, verdicts) {
  return `<form id="filters" class="filters" aria-label="Deal filters" role="search">
    <label class="search-field" for="query">Search deals
      <span class="search-input">${icon('search')}<input type="search" name="q" id="query" value="${safe(filters.q)}" maxlength="120" placeholder="Product or store"></span>
    </label>
    <button type="button" class="filter-toggle" id="filter-toggle" aria-controls="filter-fields" aria-expanded="false">${icon('tune')} Filters <span id="active-count"></span></button>
    <div id="filter-fields" class="filter-fields">
      ${control('category', 'Category', [['', 'All categories'], ...optionsFor(categories)], filters.category)}
      ${control('store', 'Store', [['', 'All stores'], ...optionsFor(stores)], filters.store)}
      ${control('min', 'Min. discount', [['', 'Any discount'], ...minimums.map((n) => [n, `${n}%+`])], filters.min)}
      ${control('verdict', 'Price verdict', [['', 'All verdicts'], ...optionsFor(verdicts)], filters.verdict)}
      ${control('sort', 'Sort by', Object.entries(sortLabels), filters.sort || 'best')}
    </div>
  </form>`;
}
