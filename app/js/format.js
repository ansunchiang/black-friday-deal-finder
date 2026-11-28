const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});
const minute = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const calendarDay = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC', month: 'short', day: 'numeric',
});

export function escapeHTML(raw) {
  return String(raw).replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);
}

export function money(amount) {
  const value = dollars.format(amount);
  return Number.isInteger(amount) || !/\.\d$/.test(value) ? value : value + '0';
}

export function checkTime(iso) {
  const timestamp = new Date(iso);
  return `${calendarDay.format(timestamp)} · ${timeOfDay(iso)}`;
}

export function timeOfDay(iso) {
  return `${minute.format(new Date(iso))} UTC`;
}

export function checkRange(first, last) {
  const start = new Date(first);
  const end = new Date(last);
  if (calendarDay.format(start) !== calendarDay.format(end)) return `${checkTime(first)} – ${checkTime(last)}`;
  return `${calendarDay.format(end)} · ${minute.format(start)}–${minute.format(end)} UTC`;
}

export const shortBasis = {
  '90-day average': '90d avg',
  'prior sale': 'Prior sale',
  'estimated value': 'Est. value',
  'comparable value': 'Comp. value',
  'regular price': 'Reg.',
  'was price': 'Was',
};
