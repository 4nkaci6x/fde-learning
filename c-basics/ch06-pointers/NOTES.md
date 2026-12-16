# C Basics, chapter 6: Pointers

Dates: Dec 15–16, 2026 · Ticket CB-6 at Kestrel Freight
Builds: `swap.c`, `pallet.c`, `zone.c`

## What happened

- **`swap.c`:** swapped two ints through pointers. That needed a prototype and `&m, &n`.
- **`pallet.c`:** `pallet_summary()` returns three answers (lightest, heaviest,
  total) through output pointers, and `true` or `false` for "did it work".
- **`zone.c`:** Marcus's AS/400 pads zone codes to 8 characters (`"west    "`).
  I wrote `trim_right()` with pointers only, then `find_rate()` to look up the
  shipping rate ignoring case. Quote for 12 kg west: `$16.80`.

## Key ideas

- **`&x`** = where `x` lives (its address). **`int *p`** = a variable holding an
  address. **`*p`** = the thing at that address: read it or change it.
- **Pass an address and a function can fill in your variable.** It's still pass
  by value, but what gets copied is the address, like handing over your desk
  number instead of a photo of your cup.
- **Output parameters + `bool` beat sentinels.** "Did it work?" travels in the
  return value, the answer through a pointer. Every number, `-1` included, stays
  a valid answer (the reefer at -1°F problem).
- **Guard, compute in locals, write last.** Check every input and output
  pointer first (early returns), work in local variables, and only write the
  outputs once everything worked. On failure, the caller's variables are untouched.
- **`long long` for totals** that could pass about 2.1 billion. Print with `%lld`.
- **`NULL` = points at nothing.** Dereferencing it crashes (segmentation fault).
  A pointer that was never given an address is worse: it holds garbage and can
  silently overwrite other variables.
- **Array of pointers:** `const char *zones[] = {"EAST", "NORTH"};` lets each
  string have its own length (`char codes[5][4]` can't hold 5-letter codes).
- **String literals are read-only.** Use `char s[] = "..."` for text you'll change.
- **Walking a string with a pointer:**
  ```c
  char *end = s;
  while (*end != '\0') { end++; }                       // to the end
  while (end > s && *(end - 1) == ' ') { end--; }       // back over spaces
  *end = '\0';                                          // cut here
  ```
  `end > s` must come first: short-circuit stops the read before the string.

## What went wrong and how I handled it

| Problem | Cause | Fix | Lesson |
| --- | --- | --- | --- |
| GCC died silently on Windows (exit 1, no message) | Git Bash loaded Git's old DLLs into MSYS2's `cc1.exe` | Put `/c/msys64/ucrt64/bin` first in PATH; worked on the Mac meanwhile | `echo $?`, `gcc -v` and `ldd` find tool problems |
| `swap.c` wouldn't build | No prototype; passed `m` instead of `&m` | Prototype above `main`, call `swap(&m, &n)` | A pointer parameter needs an address |
| `ld: cannot find build/pallet` | Typed `=o` instead of `-o` | `-o build/pallet` | "Can't find the file I meant to create" → check the flags around it |
| `pallet_summary` printed "Pallet empty" | Function doing the caller's job; wrong for a NULL pointer too | Message moved to the caller | Functions compute; callers talk (third time!) |
| Edited the array and recompiled between test runs | Tests not written into the program | `report()` helper; all tests in one run | Tests must be repeatable with one command |
| `trim_right` read the byte before the string | Missing `end > s` check; output was right by luck | `while (end > s && *(end - 1) == ' ')` | Correct output doesn't prove correct code. Undefined behavior can pass every test |
| "Pallet is empty" with no `\n` | Same old habit | Added `\n` | Fifth chapter in a row: check every `printf` |

## Commands

```bash
gcc -Wall -Wextra -std=c23 zone.c -o build/zone
# Mac only: catch reads outside your memory
gcc -Wall -Wextra -std=c2x -g -fsanitize=address zone.c -o build/zone && ./build/zone
```

## Habits picked up

- Put the safe check on the left of `&&` whenever the right side could read
  bad memory.
- Test the empty case (`""`, `n = 0`) on purpose: that's where pointer code breaks.
- A function that can fail silently (`else if (n == 0)` and nothing else)
  hides bugs. Make every failure visible.

## FDE angle

Padded fixed-width fields from old systems (AS/400, COBOL, mainframes) are one
of the most common integration bugs. The fix is to accept the data as it
really arrives, not to change a 19-year-old system that other things depend on.

## Parked for later

- Run `zone.c` with `-fsanitize=address` on the Mac and see a
  stack-buffer-underflow report on the old version (chapter 11 covers sanitizers).
