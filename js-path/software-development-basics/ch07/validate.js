// validate.js: checks a shipment file and reports every bad line. Ticket JS-1.7.
// Usage: node validate.js shipments-tuesday.csv

import fs from 'node:fs';

// Checks one line. Returns a shipment object, or throws an Error saying what's wrong.
function parseShipment(line) {
  const parts = line.split(',').map(part => part.trim());

  if (parts.length !== 4) {
    throw new Error('missing fields');
  }

  const [id, city, rawWeight, rawCharge] = parts;
  const weightKg = Number(rawWeight);
  if (rawWeight === '' || !Number.isInteger(weightKg) || weightKg <= 0) {
    throw new Error(`bad weight "${rawWeight}"`);
  }

  const chargeCents = Number(rawCharge);
  if (rawCharge === '' || !Number.isInteger(chargeCents) || chargeCents < 0) {
    throw new Error(`bad charge "${rawCharge}"`);
  }

  return { id, city, weightKg, chargeCents };
}

const file = process.argv[2];
if (file === undefined) {
  console.error('Usage: node validate.js <shipment file>');
  process.exit(1);
}
const lines = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/);

let accepted = 0;
let rejected = 0;
let totalCents = 0;

// i starts at 1 to skip the header, which is lines[0]
for (let i = 1; i < lines.length; i++) {
  try {
    const data = parseShipment(lines[i]);
    accepted++;
    totalCents += data.chargeCents;
  } catch (error) {
    rejected++;
    console.error(`Line ${i + 1}: ${error.message}`);
  }
}

console.log(`Accepted ${accepted}, rejected ${rejected}`);
console.log(`Total: $${(totalCents / 100).toFixed(2)}`);

if (rejected > 0) {
  process.exitCode = 1;
}
