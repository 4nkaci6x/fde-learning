# C Basics, chapter 5: Arrays and strings

Dates: Dec 14–15, 2026 · Builds: `find_price.c`, `max_price.c`, `make_upper.c`
Also fixed my Windows compiler setup this chapter.

## What happened

- `find_price.c`: look up a menu code in any case (`lat`, `LAT`), using my own
  `equals_ignore_case()` and `find_index()`.
- `max_price.c`: `max_index()` returns the position of the biggest value.
- `make_upper.c`: uppercase a string in place, which proved that arrays behave
  differently from plain variables when passed to a function.

## Key ideas

- **A string is a `char` array ending in `'\0'`**, the null terminator. It's a
  sentinel: a 0 byte never appears inside normal text.
- **`sizeof` measures the box, `strlen` counts the text.** `char a[6] = "Latte";`
  → `sizeof a` is 6, `strlen(a)` is 5.
- **No room for `'\0'` = undefined behavior.** `char b[5] = "Latte";` compiles,
  but `strlen(b)` walks off the end. It can even pass your tests by luck.
- **Compare text with `strcmp(a, b) == 0`**, never `==`.
- **Cast for `<ctype.h>`:** `(char)toupper((unsigned char)c)`. Bytes above 127
  can be negative in a signed `char`, which is undefined behavior for `toupper`.
- **`return a[i] == b[i];`** after a compare loop checks both strings ended
  together. Without it, `latte` matches `LAT`.
- **Arrays decay to pointers when passed.** `make_upper(name)` changed `main`'s
  array, because the function got the *address* of `name[0]`. Inside the
  function, `sizeof s` is 8 (the size of an address), so pass the length
  separately (`max_index(values, n)`).
- **Return an index, not a value.** A position lets the caller read every
  parallel array (`codes[i]`, `prices[i]`). `-1` is a safe "not found" because
  real indexes are never negative.
- **Start "best so far" from real data** (`values[0]`), never a made-up 0.
  With `{-5, -2, -9}`, a start of 0 gives a wrong answer.

## What went wrong and how I handled it

| Problem | Cause | Fix | Lesson |
| --- | --- | --- | --- |
| Moved arrays to globals | Easier to reach from the function | Back inside `main`, passed as parameters | Globals let functions cheat; parameters make them honest |
| Loop used `COUNT`, ignored `n` | Same bug as `MAX_WAIT` vs `30` | `i < n` | A parameter you don't use is a bug |
| "Not found" exited 0 | No `return` at the end of `main` | `return 1` on failure | Check exit codes on failure paths too |
| `max_index` printed a message | Function doing the caller's job | Message moved to `main` | Functions compute; callers talk |
| `%zu` warning | A Chocolatey GCC 12 was first in PATH | `which gcc`, `gcc --version`, fixed PATH | Before debugging code, check which tool runs |
| GCC failed silently (exit 1, no message) | Git Bash loaded Git's old DLLs into MSYS2's `cc1.exe` | Put `/c/msys64/ucrt64/bin` first in `~/.bashrc` (or use the Mac) | Diagnose with `echo $?`, `gcc -v` and `ldd` |

## Debugging toolkit from the toolchain hunt

```bash
which gcc            # which program actually runs?
gcc --version        # which version?
echo $?              # did it really succeed?
gcc -v file.c        # show every step; see where it stops
ldd /path/to/program # which DLLs it loads, and from where
```

## FDE angle

"It works on my machine" usually means two machines run different tools.
Checking *which* tool and *which* version is the first step on a customer's
server too.
