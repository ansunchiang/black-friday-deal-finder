export function compareStores(catalog, selected) {
  if (!selected.productKey) return [];
  return catalog.filter((deal) => deal.productKey === selected.productKey)
    .sort((first, second) => first.price - second.price || first.store.localeCompare(second.store));
}
