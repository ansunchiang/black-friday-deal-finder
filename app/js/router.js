const keys = ['q', 'category', 'store', 'min', 'verdict', 'sort'];

export function readRoute() {
  const [path, query] = location.hash.slice(1).split('?');
  const id = path.match(/^\/deal\/([a-z0-9-]+)$/)?.[1];
  const view = id ? 'deal' : path === '/how-we-check' ? 'checks' : 'finder';
  return { view, id, params: new URLSearchParams(query) };
}

export function routeQuery(filters) {
  const params = new URLSearchParams();
  for (const key of keys) {
    if (filters[key]) params.set(key, filters[key]);
  }
  return params.size ? `?${params}` : '';
}

export function dealPath(id, filters) {
  return `#/deal/${id}${routeQuery(filters)}`;
}
