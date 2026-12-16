# C Basics, chapter 4: Functions

Date: Dec 14, 2026 · Build: `split.c` with `read_int()`

## What happened

The retry loop was copied twice in `split.c`. I pulled it into one function,
`int read_int(int min, int max)`, which returns the number or `-1` when the
input runs out.

## Key ideas

- **Pass by value.** A function gets a *copy* of each argument. Changing the
  copy doesn't touch the caller's variable (`set_to_five(bill)` left `bill` at 0).
- **How to find a function's parameters:** put the duplicated copies side by
  side. What's the same goes inside; what differs becomes a parameter.
  Make the copies the same shape first (I gave `people` a max of 100).
- **The function does the general work; the caller does the specific words.**
  `read_int` reads a valid number; `main` prints the prompts and error messages.
- **Prototype** (`int read_int(int min, int max);` above `main`) lets you call
  a function defined further down.
- **Sentinel:** a special return value that means "failed", like `-1`. It only
  works when it can never be a real answer. For a temperature, every integer is
  valid, so a sentinel can't work (fixed properly in chapter 6).
- **Early return:** handle the bad case first and leave; no `else` needed after.

## What went wrong and how I handled it

| Problem | Cause | Fix | Lesson |
| --- | --- | --- | --- |
| Didn't know how to start the function | New skill | Started from a skeleton with TODOs | Moving code is easier than inventing it |
| Program printed a negative payment and exited 0 | Copy-paste bug: checked `bill == -1` after reading `people` | `if (people == -1)` | The most dangerous bugs give wrong answers, not crashes |
| Didn't see that bug at first | Only tested the happy path | Ran every path: normal, EOF at each question, bad then good | A path you never run is a path you never tested |
| Leftover `// TODO` comments | Forgot to clean up | Deleted them | A TODO in finished code says work is missing |

## Test set for any input program

```bash
echo "2000 3"   | ./build/split; echo $?            # normal → 0
echo "abc"      | ./build/split; echo $?            # EOF at question 1 → 1
echo "2000 abc" | ./build/split; echo $?            # EOF at question 2 → 1
printf "%s\n" -5 2000 0 3 | ./build/split; echo $?  # bad then good → 0
```

## FDE angle

Duplicated code means a bug fixed in one place is still alive in the other.
Refactor, then rerun every test and check that the output didn't change.
