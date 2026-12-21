// split-check.js: split a Juniper check between guests, in cents

const order = [
  { item: 'Burger', priceCents: 1450, qty: 2 },
  { item: 'Iced tea', priceCents: 325, qty: 3 },
  { item: 'Fries', priceCents: 710, qty: 1 }
];
const guests = 3;
const tipPercent = 18;

// Turns cents into a dollar string: 4585 -> "$45.85"
function formatDollars(cents) {
  //divide by 100, then .toFixed(2), with a $ in front (template literal)
  return `$${(cents / 100).toFixed(2)}`;
}
function plural(count, one, many) {
  return count === 1 ? one : many;
}
// subtotalCents. Loop over the order and add priceCents * qty
// (let, starting at 0, like waitingGuests in Build 1).
let subtotalCents = 0;
for (const item of order) {
  const { priceCents, qty } = item;
  subtotalCents += priceCents * qty;
}
// tip. subtotalCents * tipPercent / 100 is usually NOT a whole number,
// so wrap it in Math.round(...) to get whole cents.
const tipCents = Math.round((subtotalCents * tipPercent) / 100);
// totalCents = subtotalCents + tipCents
const totalCents = subtotalCents + tipCents;
// each guest's share. JavaScript has no integer division:
// Math.floor(...) drops the decimal, like C's int division.
const eachCents = Math.floor(totalCents / guests);
// leftoverCents = what's left after everyone pays the same.
// % works just like in C.
const leftoverCents = totalCents % guests;

console.log(`Subtotal: ${formatDollars(subtotalCents)}`);
console.log(`Tip (${tipPercent}%): ${formatDollars(tipCents)}`);
console.log(`Total: ${formatDollars(totalCents)}`);
console.log(`Each of ${guests} pays: ${formatDollars(eachCents)}`);
console.log(
  `Leftover: ${leftoverCents} ${plural(leftoverCents, 'cent', 'cents')}`
);
// put the numbers (all in cents) in one object, and print it with
// JSON.stringify(result). Try JSON.stringify(result, null, 2)
// to see it spread over lines.
const result = {
  guests,
  subtotalCents,
  tipCents,
  totalCents,
  eachCents,
  leftoverCents
};
console.log(JSON.stringify(result));
console.log(JSON.stringify(result, null, 2));

console.log('Adds up:', eachCents * guests + leftoverCents === totalCents);
