# My pre-commit checklist

My own mistakes from C Basics chapters 1–6, turned into checks. Run through
this before every commit. A line gets added each time a mistake repeats.

## Output

- [ ] Every printed line ends with `\n` (missed in chapters 1, 2, 3, 5 and 6)
- [ ] Error messages say *what* is missing (`No valid bill entered...`), not just "Error"
- [ ] Output is useful to someone reading it at 3 AM

## Correctness

- [ ] Every variable gets a value when it's declared (`int bill = 0;`)
- [ ] No `double` for money; cents in an `int`
- [ ] Settings are named constants, and no literal copy is left behind (`MAX_WAIT` vs `30`)
- [ ] Every parameter is actually used (`n` vs a global `COUNT`)
- [ ] After copy-paste, every name was changed (`bill == -1` vs `people == -1`)
- [ ] Functions compute, callers print (`max_index` in ch 5, `pallet_summary` in ch 6)
- [ ] Pointer walks check the boundary first: `end > s && *(end - 1) ...`

## Tests

- [ ] Happy path, **and** every failure path
- [ ] `echo $?` after each run: 0 for success, 1 for failure
- [ ] Edge cases: 0, negative, empty input, too long, input that ends early
- [ ] After a refactor: same tests, same output
- [ ] All tests run from one command, with no editing the code between runs
- [ ] Empty input tested on purpose (`""`, `n = 0`)

## Build and repo

- [ ] `gcc -Wall -Wextra -std=c17 file.c -o build/file` with **zero warnings**
- [ ] Nothing from `build/`, no `.exe`, no `.env` in `git status`
- [ ] Commit message: present tense, about 50 characters, says what changed
- [ ] No leftover `// TODO` or debug `printf`s
