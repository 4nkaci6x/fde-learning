import fs from 'node:fs';
import path from 'node:path';

const entries = fs.readdirSync(folder, { recursive: true }); // everything in the folder, and in folders inside it
path.join(folder, entry); // glues a folder and a file name together
entry.endsWith('.js'); // true for JavaScript files

const folder = process.argv[2]; // first word after the script's name
const name = process.argv[3]; // second word
const text = fs.readFileSync(file, 'utf8'); // the whole file as text
const lines = text.split('\n'); // cut into a list, one item per line

function searchFile(entry) {
  let lineNumber = 0;
  for (const line of lines) {
    lineNumber++;
    if (line.includes(name)) {
      console.log(`${file}:${lineNumber}: ${line.trim()}`);
    }
  }
}
