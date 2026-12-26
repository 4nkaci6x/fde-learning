// Kestrel Freight: price of one shipment, in cents.
// weightText is text, because it comes straight from the nightly file.
export function shippingCents(weightText) {
  const kg = Number(weightText);
  if (kg <= 50) return 1200;
  if (kg <= 500) return 4500;
  return 18000;
}
