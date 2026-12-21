# Software Development Basics, chapter 2: Your first program, in the browser

Date: Dec 20, 2026 · Ticket JS-1.2 at Juniper, "Tonight's line, on a screen"
Builds: `waitlist.html`, `ERRORS.md`, `bill.html`

## What happened

Sofia wanted something on the host stand tablet the same night. I built a
page that shows tonight's waitlist, broke it on purpose three ways to learn
the error messages, and worked out a table's bill in dollars and in cents.

## Key ideas

- **The console** (Ctrl+Shift+J, Cmd+Option+J on the Mac) runs JavaScript at
  once, and shows a script's logs and errors. It's for me; **the page** is for
  Sofia and the hosts (`document.body.append`).
- **`+` adds numbers but joins text**, reading left to right. Once one side
  is a string, every `+` after it joins:
  ```javascript
  "Guests waiting: " + 4 + 2 + 3 + 2     // "Guests waiting: 4232"
  "Guests waiting: " + (4 + 2 + 3 + 2)   // "Guests waiting: 11"
  ```
- **Commas in `console.log`** print separate values side by side, so nothing
  gets joined: `console.log('Total in cents:', 2 * 1450 + 3 * 325)`.
- **JavaScript has one kind of number, like C's double.** `0.1 + 0.2` is
  `0.30000000000000004`, so money stays in whole cents. Whole numbers are
  exact up to about 9 quadrillion (`Number.MAX_SAFE_INTEGER`).
- **No compile step:** the browser runs the script directly, so mistakes show
  up as errors in the console. Blank or half-drawn page? Open the console.
- **Save, then reload** the page (Ctrl+R / Cmd+R) to see changes.

## Errors, kind by kind

| Kind | What it means | What still ran |
| --- | --- | --- |
| SyntaxError | The browser can't read the script (missing quote or bracket) | Nothing |
| ReferenceError | A name it doesn't know (`consol`), found while running | Every line before the bad one |

Read every message as **kind, problem, place** (`waitlist.html:10:37` is line 10,
character 37).

## What went wrong and how I handled it

| Problem | Cause | Fix | Lesson |
| --- | --- | --- | --- |
| Error 3 in ERRORS.md had error 2's message | Copied instead of rerunning | Broke it again: `missing ) after argument list` | Rerun, don't assume (the `bill == -1` lesson again) |
| Error notes mixed up problem and result | Wrote "the browser stopped" as the problem | Kind, problem, place, what ran, fix for each | One structure for every error |

## FDE angle

At a customer, "the page is blank" usually means a SyntaxError, and "the page
is half there" a ReferenceError partway through. The console tells you which in
seconds. And never let a demo show `$10.5`, or worse, a wrong total.
