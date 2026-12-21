# C Basics, chapter 7: Memory with malloc and free

Dates: Dec 16–20, 2026 · Ticket CB-7 at Kestrel Freight, "The import dies on busy nights"
Builds: `weights.c`, `trimmed.c`, `manifest.c`

## What happened

Kestrel's nightly import kept packages in `int weights[100];`. On a holiday
night with 340 shipments it wrote past the end and crashed at 2:07 AM, so
Dale's 7 AM report never arrived. Priya: "Don't just make it bigger, make it
grow with the data."

- **`weights.c`:** a growing array. `push_weight()` doubles the capacity with
  `realloc`. Replayed a 340-package and a 5,000-package night: totals matched
  n(n+1)/2 exactly. Later fixed a silent stop on bad data (`N/A`).
- **`trimmed.c`:** `trimmed_copy()` returns a new heap string without trailing
  spaces, so Marcus keeps his raw record untouched.
- **`manifest.c`:** reads every zone line, stores a trimmed copy of each in a
  growing array of `char *`, prints them, and frees strings first, then the
  array. Passed 1,000 lines.

## Key ideas

- **Stack vs heap.** Locals live on the stack and vanish when the function
  returns. `malloc` memory lives on the heap until you `free` it, and its
  size can be decided while the program runs.
- **`malloc(n * sizeof *p)`** sizes from the pointer's own type. Check for `NULL`.
- **Grow through a temporary:**
  ```c
  int *bigger = realloc(arr, new_cap * sizeof *arr);
  if (bigger == NULL) { /* arr is still valid and still yours */ }
  arr = bigger;
  ```
  Never `p = realloc(p, ...)`: a failure would lose your only pointer.
- **Update the capacity only after `realloc` succeeds** (compute first, write last).
- **`int **arr`:** to let a function change the caller's *pointer*, pass the
  pointer's address. Inside: `*arr` is the caller's pointer, `(*arr)[i]` an
  element, `**arr` the first element. `(*count)++`, not `count++`.
- **Ownership:** whoever finishes with a block frees it. A function that
  returns new memory hands ownership to its caller ("the caller must free it").
- **Strings need length + 1 bytes**, and you write the `'\0'` yourself after
  `memcpy` or a copy loop.
- **Two levels of heap:** an array of `char *` where each string is its own
  block. 1 array + 4 strings = 5 mallocs = 5 frees. **Strings first, then the
  array**, in one `free_lines()` used by every exit.
- **Pointers into a growing array dangle after `realloc` moves it.** Indexes
  survive a move; pointers don't.

## What went wrong and how I handled it

| Problem | Cause | Fix | Lesson |
| --- | --- | --- | --- |
| Thought the book's `if (bigger == NULL)` was backwards | Read it as "do the success steps" | It's the failure branch; success code comes after it | Early return: handle failure, then carry on |
| Didn't understand `int **arr` | New level of indirection | "To change X, pass its address", one level up | One `*` per level you go through |
| `*arr[*count] = value;` | `[]` binds tighter than `*` | `(*arr)[*count] = value;` | Parentheses when mixing `*` and `[]` |
| `count++` in `push_weight` | Moved the local pointer, not `main`'s count | `(*count)++` | Change the value, not the pointer |
| Capacity never grew | Forgot `*capacity = new_capacity;` | Added it after `*arr = bigger;` | Every output must be written |
| `push_weight` freed the array on failure | Freed in the wrong place | Return `false`; `main` frees before quitting | Free where you decide you're done |
| Tested 5 weights for a 340-package crash | Didn't replay the incident | `seq 1 340` and `seq 1 5000` | Test the scenario that actually failed |
| Import stopped silently at `N/A` | `scanf` returning 0 ended the loop like EOF | Keep `scanf`'s result; non-EOF means bad data → stderr, exit 1 | A partial report that looks complete is worse than a crash |
| Exit code 130 | Ran without piped input; pressed Ctrl+C | Pipe the input in | 128 + signal: 130 = Ctrl+C |

## Tests used

```bash
printf "%s\n" 1200 450 9800 3100 700 | ./build/weights
seq 1 340 | ./build/weights                 # the night that crashed
printf "%s\n" 1200 450 N/A 3100 | ./build/weights; echo $?
printf "west    \nEAST\n\nnorth  \n" | ./build/manifest
./build/manifest < /dev/null; echo $?       # no input
for i in $(seq 1 1000); do echo "zone$i    "; done | ./build/manifest | tail -n 2
leaks --atExit -- ./build/manifest < /dev/null   # Mac
```

## Close-out I wrote for Dale

> The import is fixed, so the 7 AM report is safe. It now makes room as
> packages come in, so there's no limit, even on the biggest nights. I replayed
> a 340-package night and a 5,000-package night, and both reports came out
> complete and correct. I'll check tomorrow's 7 AM report myself.

## FDE angle

"It worked until the list got bigger" is a classic production bug: fixed-size
buffers, pointers into arrays that move, and leaks in services that run for
weeks. And in any library, the first question about a function that returns a
pointer is: who frees this?

## Parked for later

- Run `leaks --atExit` on the Mac for `weights`, `trimmed` and `manifest`.
- Move the first "Out of memory" in `weights.c` to stderr.
- Try the `goto cleanup` pattern and the "grow, then copy" order in `manifest.c`.
- Run Valgrind on a Linux VM in the home lab.
