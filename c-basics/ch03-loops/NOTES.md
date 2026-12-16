# C Basics, chapter 3: Decisions and loops

Dates: Dec 13–14, 2026 · Builds: `split.c` (re-prompting), `backoff.c`
Also set up the GitHub repo `fde-learning` this chapter.

## What happened

1. `split.c` now **asks again** after bad input instead of quitting, and stops
   cleanly when the input runs out.
2. `backoff.c` prints a retry schedule: wait 1 s, double each time, cap at 30 s,
   stop before the total passes 120 s. I planned it on paper first.

## Key ideas

- **Pick the loop by what you know.** `for` when you count; `while` when you
  wait for a condition.
- **`continue` in a `for` still runs the step (`i++`).** In a hand-written
  `while`, `continue` skips your `j++` too → infinite loop.
- **`if (x = 5)` assigns, it doesn't compare.** `-Wall` warns about it.
- **`switch` without `break` falls through** to the next case.
- **The input is a queue of characters.** `scanf("%d")` that fails takes
  *nothing*, so the bad text stays and must be thrown away:
  ```c
  int ch;
  while ((ch = getchar()) != '\n' && ch != EOF) { }
  if (ch == EOF) { /* input ended: give up */ }
  ```
- **`int ch`, not `char ch`:** `EOF` isn't a real character, and only an `int`
  can tell it apart reliably.
- **Short-circuit:** `A || B` skips `B` when `A` is true; `A && B` skips `B`
  when `A` is false. So `(scanf(...) != 1) || (bill < 0 ...)` never reads
  `bill` when `scanf` failed. Order matters: put the safety check first.
- **Exponential backoff:** retry with doubling waits, a cap and a total budget,
  so a struggling service gets room to recover.

## What went wrong and how I handled it

| Problem | Cause | Fix | Lesson |
| --- | --- | --- | --- |
| `-5 2000 0 3` test exited 1 when piped | All values on one line; "throw away the line" ate them all | `printf "%s\n" -5 2000 0 3 \| ./split` | When a test fails, check the test too |
| Out-of-range input quit, non-numbers re-asked | Two kinds of bad input, two behaviors | Put the range check inside the loop condition | Treat all bad input the same way |
| EOF exit printed nothing | No message before `return 1` | Specific message, starting with `\n` | Say *which* input was missing |
| `backoff` table: total 127 | Forgot the cap after doubling | Recomputed with the cap: 7 attempts, total 91 | Apply every rule on paper before coding |
| Two stop checks in one loop | `while (total <= 120)` plus `if ... break` | `while (total + wait <= BUDGET)` | One loop, one clear stop rule |
| `MAX_WAIT` changed but cap stayed 30 | Literal `30` left in the ternary | Use the constant everywhere | Test a setting by changing it |

## Git habits from the repo setup

- `.gitignore`: `*.exe`, `*.o`, `.env*`, `!.env.example`, `build/`, OS junk.
- Compile into `build/` (`mkdir -p build`) so nothing compiled gets committed.
- Never commit secrets.
- Commit messages: present tense, about 50 characters, say *what*:
  `Ignore all .env files and OS junk files`.
- Investigate history with `git log --oneline` and `git show --stat <id>`.
  Never rewrite history that's already pushed.

## FDE angle

Retry loops with no backoff take down services. Loops that never see EOF hang
CI jobs forever. Both bugs came up in this chapter.
