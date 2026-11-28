export function percentOff(price, reference) {
  return Math.round((reference - price) / reference * 100);
}

export function discount(deal) {
  return percentOff(deal.price, deal.was);
}
