// log-report.js: counts the requests in a saved server log.
// Usage: node log-report.js sample.log

import fs from 'node:fs';

// Takes one line of the log, such as "GET /api/menu".
// Returns the key to count it under, or null if the line isn't a request.
function parseLine(line) {
  const words = line.trim().split(/\s+/);
  const method = words[0];
  const path = words[1];
  if (path === undefined) {
    return null;
  }
  if (!path.startsWith('/')) {
    return null;
  }
  if (['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
    return `${method} ${path}`;
  } else {
    return null;
  }
}
// Takes all the lines. Returns the counts and how many lines were skipped.
function countRequests(lines) {
  const counts = new Map(); // key: "GET /api/menu", value: how many times
  let skipped = 0;

  for (const line of lines) {
    if (line.trim() === '') {
      continue;
    } else {
      const counted = parseLine(line);
      if (counted === null) {
        skipped++;
      } else {
        counts.set(counted, (counts.get(counted) ?? 0) + 1);
      }
    }
  }
  return { counts, skipped };
}

// Prints the report, most frequent first.
function printReport(counts, skipped) {
  // turn the Map into an array of [key, count] pairs
  const countsArray = [...counts];
  // sort the array by count, biggest first
  countsArray.sort((a, b) => b[1] - a[1]);
  for (const item of countsArray) {
    console.log(`${item[0]} ${item[1]}`);
  }
  console.log(`Skipped ${skipped} unreadable lines`);
}

const file = process.argv[2];
if (file === undefined) {
  console.error('Usage: node log-report.js <log file>');
  process.exit(1);
}

if (!fs.existsSync(file)) {
  console.error(`The file ${file} does not exist!`);
  process.exit(1);
}

const text = fs.readFileSync(file, 'utf8');
const lines = text.split(/\r?\n/); // works for Windows and Mac line endings

const { counts, skipped } = countRequests(lines);
printReport(counts, skipped);
