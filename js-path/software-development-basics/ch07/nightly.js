// nightly.js: Kestrel's nightly shipment summary. Ticket JS-1.7.
// Usage: node nightly.js shipments.csv

import fs from 'node:fs';

const text = fs.readFileSync(process.argv[2], 'utf8');
const lines = text.trim().split(/\r?\n/).slice(1); // slice(1) drops the header line

let totalCents = 0;
let heaviest = null;
let count = 0;
let skipped = 0;

for (const line of lines) {
  const parts = line.split(',');
  if (parts.length !== 4) {
    skipped++;
    continue;
  }
  const [id, city, rawWeight, rawCharge] = parts.map(part => part.trim());
  const weightKg = Number(rawWeight);
  const chargeCents = Number(rawCharge);

  if (
    !id ||
    !city ||
    rawWeight === '' ||
    rawCharge === '' ||
    Number.isNaN(weightKg) ||
    Number.isNaN(chargeCents)
  ) {
    skipped++;
    continue;
  }

  console.log(`${id} to ${city.toUpperCase()}`);

  totalCents += chargeCents;
  if (heaviest === null || weightKg > heaviest.weightKg) {
    heaviest = { id, weightKg };
  }
  count++;
}

console.log(`Shipments: ${count}`);
console.log(`Total: $${(totalCents / 100).toFixed(2)}`);
if (heaviest === null) {
  console.log('Heaviest: none');
} else {
  console.log(`Heaviest: ${heaviest.id} (${heaviest.weightKg} kg)`);
}
console.log(`Skipped ${skipped}`);
