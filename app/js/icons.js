const paths = {
  search: '<circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/>',
  tune: '<path d="M2 4h12M2 8h12M2 12h12M6 2v4m4 0v4m-5 0v4"/>',
  out: '<path d="M4 12 12 4M5 4h7v7"/>',
  back: '<path d="M12 8H3m4-4L3 8l4 4"/>',
  clock: '<circle cx="8" cy="8" r="5.7"/><path d="M8 4.5V8l2.5 1.5"/>',
  Audio: '<path d="M2.5 9V8a5.5 5.5 0 0 1 11 0v1M2.5 8.5h3v5h-3zm8 0h3v5h-3z"/>',
  TVs: '<rect x="1.5" y="2.5" width="13" height="8.5" rx="1"/><path d="M5 14h6m-3-3v3"/>',
  Gaming: '<path d="M5 5h6c2.7 0 4.2 6 2.6 7-.9.6-2.4-1.6-3.3-1.6H5.7c-.9 0-2.4 2.2-3.3 1.6C.8 11 2.3 5 5 5Z"/><path d="M4.5 6.5v3M3 8h3m4.5 0h.1m1.4 1h.1"/>',
  Kitchen: '<path d="M2.5 7.5h11v3A2.5 2.5 0 0 1 11 13H5a2.5 2.5 0 0 1-2.5-2.5v-3ZM1 7.5h14M5 5h6m-3-2v2"/>',
  Computing: '<rect x="2.5" y="2.5" width="11" height="11" rx="1"/><path d="M6 6h4v4H6zm1-5v1.5m3-1.5v1.5M7 13.5V15m3-1.5V15M1 6h1.5M1 10h1.5m11-4H15m-1.5 4H15"/>',
  Laptops: '<path d="M3 3h10v7H3zM3 10l-2 3h14l-2-3"/>',
  Cameras: '<path d="M2 5h3l1-2h4l1 2h3v8H2z"/><circle cx="8" cy="9" r="2.5"/>',
  Fitness: '<path d="M2 8h12M3 5v6m2-7v8m6-8v8m2-7v6"/>',
  'Smart home': '<path d="m1.5 7 6.5-5 6.5 5M3 6v7h10V6M6 10l2-2 2 2"/>',
  'Floor care': '<path d="M9 2 5 10m1-1 5 3v2H2v-2L6 9Z"/>',
  'Personal care': '<path d="M6 2h4v4l2 3v5H4V9l2-3zM4 10h8"/>',
  Phones: '<rect x="4" y="1.5" width="8" height="13" rx="1.5"/><path d="M7 12h2"/>',
  Tools: '<path d="m3 13 5.5-5.5M7 5.5l2-3 1.5 2L13 3l1 1-1.5 2.5L11 8l-2.5-.5L3 13z"/>',
};

export function icon(name) {
  return `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">${paths[name] ?? ''}</svg>`;
}
