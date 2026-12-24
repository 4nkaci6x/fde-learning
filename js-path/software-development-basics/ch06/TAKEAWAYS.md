# Chapter 6: Reading code you didn't write

Ticket JS-1.6 at Juniper.

## The main points

- Reading code has a method: **map the files, find the start, follow one path, search for names, test with a small change.**
- The file names and the first comment in each file make a quick map.
- `package.json` says where the program starts.
- `import` lines show which files use which. `export` lets other files use a function.
- Every function has one place where it's **defined** and any number of places where it's **called**.
- Before I change a function, I look for everything that calls it.
- The code is the truth. A comment can be out of date.
- A `console.log` shows the data at one point. Remove it afterwards.

## What the lesson added

**Follow the trail backwards, from what someone saw to the line that caused it.**

1. What exactly did they see?
2. Search for those words.
3. Which function are they in?
4. Who calls that function, and with what?
5. Where does the path start?

**When there's no message to search for,** start from what the person did: which button, and what code runs when it's clicked?

Read a file and go through it line by line:

```javascript
import fs from 'node:fs';

const text = fs.readFileSync(file, 'utf8');
const lines = text.split('\n');
```

Take words from the command line:

```javascript
// node find-name.js orders.js checkOrder
const file = process.argv[2];   // orders.js
const name = process.argv[3];   // checkOrder
```

## On the job

You will almost never understand a whole customer system. You don't need to. Find the one path that matters today, and understand that path well.
