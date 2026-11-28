import { discount } from './discount.js';
import { dealVerdict } from './verdict.js';

export const minimums = ['10', '20', '30', '40', '50', '60'];
export const sortLabels = {
  best: 'Best verdict', discount: 'Biggest discount', price: 'Lowest price', recent: 'Newest check',
};
const verdictRank = new Map([
  ['Record low', 0], ['Good price', 1], ['Routine sale', 2], ['Unverified', 3], ['Inflated list', 4],
]);
const searchCategories = {
  'Floor care': 'vacuum vacuum cleaner mop',
  Audio: 'sound speaker headphones earbuds',
  TVs: 'television',
  Laptops: 'notebook computer',
};

function rankDeal(deal) {
  return verdictRank.get(dealVerdict(deal));
}

const orderBy = {
  best: (first, second) => rankDeal(first) - rankDeal(second) || discount(second) - discount(first),
  discount: (first, second) => discount(second) - discount(first),
  price: (first, second) => first.price - second.price,
  recent: (first, second) => second.checked.localeCompare(first.checked),
};

export function filterOptions(deals, field) {
  return Array.from(new Set(deals.map((deal) => deal[field]))).sort();
}

export function readFilters(params, categories, stores, verdicts) {
  const select = (key, options) => options.includes(params.get(key)) ? params.get(key) : '';
  return {
    q: (params.get('q') ?? '').slice(0, 120),
    category: select('category', categories),
    store: select('store', stores),
    min: select('min', minimums),
    verdict: select('verdict', verdicts),
    sort: select('sort', Object.keys(sortLabels)),
  };
}

export function matchingDeals(deals, filters) {
  const words = filters.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const order = orderBy[filters.sort || 'best'];
  return deals.filter((deal) => {
    const terms = `${deal.title} ${deal.store} ${deal.category} ${deal.note} ${searchCategories[deal.category] ?? ''}`.toLowerCase();
    return words.every((word) => terms.includes(word))
      && (!filters.category || filters.category === deal.category)
      && (!filters.store || filters.store === deal.store)
      && (!filters.min || discount(deal) >= Number(filters.min))
      && (!filters.verdict || dealVerdict(deal) === filters.verdict);
  }).sort((first, second) => order(first, second) || first.id.localeCompare(second.id));
}
