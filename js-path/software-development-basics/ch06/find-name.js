import fs from 'node:fs';
import path from 'node:path';

const folder = process.argv[2]; // first word after the script's name
const name = process.argv[3]; // second word
const entries = fs.readdirSync(folder, { recursive: true }); // everything in the folder, and in folders inside it

let matches = 0;

function searchFile(entry) {
  const text = fs.readFileSync(path.join(folder, entry), 'utf8');
  const lines = text.split('\n'); // cut into a list, one item per line
  let lineNumber = 0;
  for (const line of lines) {
    lineNumber++;
    if (line.includes(name)) {
      let mark = '';
      if (line.includes(`function ${name}(`)) {
        mark = '  <-- defined here';
      }
      console.log(`${entry}:${lineNumber}: ${line.trim()}${mark}`);
      matches++;
    }
  }
}

for (const entry of entries) {
  if (entry.endsWith('.js') && !entry.includes('node_modules')) {
    searchFile(entry);
  }
}

if (matches === 0) {
  console.log(`Not found: ${name}`);
  process.exitCode = 1;
}
