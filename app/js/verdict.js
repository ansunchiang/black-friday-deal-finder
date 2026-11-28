export const verdictRules = {
  'Record low': 'The price matches or beats the lowest observation in the cited history. The evidence gives the store and scope.',
  'Good price': 'The price is at least 10% below the cited recent average or a repeat sale price.',
  'Routine sale': 'The price is within 5% of a recurring sale, or within 5% of the recent average when that is the only history available.',
  'Inflated list': 'The advertised reference is at least 20% above the tracked recent average. The displayed discount uses that recent average.',
  'Unverified': 'We read the offer price. The available history does not establish how unusual it is.',
};

export const verdictLabels = Object.keys(verdictRules);

export function dealVerdict(deal) {
  const { floor, typical, usualSale, listed } = deal.verdict;
  const recent = typical ?? (deal.wasKind === '90-day average' ? deal.was : null);
  if (floor != null && deal.price <= floor) return 'Record low';
  if (listed != null && recent != null && listed >= recent * 1.2) return 'Inflated list';
  const sale = usualSale ?? recent;
  if (sale != null && Math.abs(deal.price - sale) <= sale * .05) return 'Routine sale';
  if (recent != null && deal.price <= recent * .9) return 'Good price';
  return 'Unverified';
}

export function verdictClass(verdict) {
  return verdict.toLowerCase().replaceAll(' ', '-');
}
