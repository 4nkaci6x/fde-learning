# Software Development Basics, chapter 3: The building blocks of every program

Date: Dec 21, 2026 · Ticket JS-1.3 at Juniper, "Who gets the next table?"
Builds: `waitlist.js`, `next-party.js`, `split-check.js` (run with `node`)

## What happened

Sofia wanted the host stand to answer two questions: who's waiting, and who
gets the table that just opened. I kept tonight's waitlist as an array of
objects, printed and counted it in one loop, wrote a function that finds the
first waiting party that fits a table, and split a check in cents with JSON
output for the till.

## Key ideas

- **Arrays of objects** are how real data looks: one object per party, one
  property per fact (`name`, `size`, `minutesWaiting`, `status`).
- **`for...of`** visits each item. Counting inside the same loop avoids a
  second pass.
- **Template literals** (backticks and `${}`) build output without the `+`
  join trap.
- **Functions**: write it once, use it everywhere (`plural`, `formatDollars`).
  `return` inside a loop ends the whole function at the first match; `return
  null` after the loop means "nothing found", like `NULL` from C's `find_party`.
- **Objects are passed by reference.** `nextPartyFor` returns the party object
  itself, so `party.status = 'seated'` changes it inside the array.
- **`const` pins the name, not the contents**: changing a property is fine,
  reassigning the variable is a TypeError (like C's `int *const p`).
- **Destructuring**: `const { size, status } = party;` pulls properties into
  variables. **Shorthand**: `{ guests }` means `{ guests: guests }`.
- **Shadowing**: a parameter with the same name as an outer variable hides it
  inside the function. Fine when you pass the same thing in.
- **No integer division in JavaScript**: `Math.floor(total / guests)` for the
  even share, `total % guests` for the leftover cents. `Math.round` for the tip.
- **Units in names**: `subtotalCents`, `tipCents`, `totalCents`.
- **`JSON.stringify(obj)`** is one line for programs;
  **`JSON.stringify(obj, null, 2)`** is spread out for people.

## What went wrong and how I handled it

| Problem | Cause | Fix | Lesson |
| --- | --- | --- | --- |
| Summary line hard to read | Two ternaries inside one template literal | Pulled them into `plural()` | If a line needs thinking, it needs a function |
| "no one fits" never printed | No test case reached the `null` branch | Called `announce(2)` again after seating | Test every branch, not only the happy one |
| 8-top check went missing | Replaced `announce(8)` instead of adding a call | Put it back as a fourth call | Don't drop a checklist item to test another |
| Comments said 3 guests, code used 4 | Changed the data, not the examples | Updated the comments | Stale comments mislead future you |
| JSON had no `guests` | Only copied the money fields | Added `guests` | Send enough to check the math |

## Commands

```bash
cd js-path/software-development-basics/ch03
node waitlist.js
node next-party.js
node split-check.js
```

## FDE angle: questions for Sofia (don't decide them in code)

1. "First waiting party that fits" gave an 8-top to a party of 6. Should big
   tables wait for big parties (best fit)?
2. Who pays the leftover cents in a split: the first guest, the house, or a
   rounding rule?

## Parked

- Modules (`import`/`export`) so `plural` and `formatDollars` live in one file.
