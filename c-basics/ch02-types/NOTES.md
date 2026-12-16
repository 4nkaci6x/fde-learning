# C Basics, chapter 2: Types, variables and operators

Date: Dec 13, 2026 · Build: `split.c` (split a bill between people)

## What happened

I built `split.c`, which reads a bill in cents and a number of people, then
prints what each person pays and the cents left over. It took several review
rounds to get every path right.

## Key ideas

- **A variable is a labelled box of bytes.** The type decides the box's size and
  how the bytes are read. `sizeof` tells you the size.
- **Integer division drops the fraction.** `7 / 2` is `3`; `7 % 2` is the
  remainder `1`. `-7 / 2` is `-3` (it rounds toward zero).
- **When the conversion happens matters.** `(double)(7 / 2)` is `3.00` (divides
  first), `(double)7 / 2` is `3.50` (converts first).
- **Money goes in whole cents, in an `int`.** `double` can't store most decimals
  exactly: `0.1 + 0.2 == 0.3` is false. Print cents with
  `printf("$%d.%02d", cents / 100, cents % 100);`
- **`long` is 4 bytes on Windows, 8 on Linux and macOS.** When size matters,
  use `int32_t` / `int64_t` from `<stdint.h>`.
- **Comparisons give 1 or 0.** `10 > 3 > 1` is `(10 > 3) > 1` → `1 > 1` → `0`.
- **Overflow is undefined behavior.** Validate input ranges so it can't happen.

## What went wrong and how I handled it

| Problem | Cause | Fix | Lesson |
| --- | --- | --- | --- |
| Money ended up in a `double` | Habit from other languages | All `int`, printed with `/ 100` and `% 100` | No `double` anywhere near money |
| "0 cent left over" | Condition `remainder > 1` | `remainder == 1 ? "cent" : "cents"` | Ask "which values are special?" |
| Shell prompt glued to my output | Missing `\n` | Every printed line ends with `\n` | This one keeps coming back: check every `printf` |
| Only tested one case | Only ran the happy path | Ran a table of six cases | One passing run proves little |

## Testing table I used

| bill | people | checks |
| --- | --- | --- |
| 1000 | 3 | normal, 1 cent left |
| 900 | 3 | no leftover (plural bug) |
| 5 | 10 | under a dollar: `$0.00` |
| abc | – | not a number |
| 1000001 | – | over the limit |

## FDE angle

`$0.00 each, 5 cents left` is correct by the spec but maybe not what a customer
wants. Code can be correct and still wrong for the customer. Spotting that gap
and asking "what should happen here?" is half the job.
