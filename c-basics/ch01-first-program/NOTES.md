# C Basics, chapter 1: Your first program

Dates: Dec 12–13, 2026 · Builds: `hello.c`, `status.c`

## What happened

I restarted C Basics from chapter 1. I compiled and ran my first programs, then
built `status.c`: a tiny "health check" that a shell script can trust through
its exit code.

## Key ideas

- **Compiler.** `gcc` turns `hello.c` (source code) into an executable (machine
  code). Change the code and you must compile again, or you run the old program.
- **Build command:** `gcc -Wall -Wextra -std=c17 file.c -o build/file`
  - `-Wall -Wextra`: turn on warnings. Treat every warning as a bug to fix.
  - `-std=c17`: use a standard version of C.
- **`\n` is not automatic.** `printf("A"); printf("B\n");` prints `AB`.
- **Exit status.** What `main` returns becomes the program's exit code.
  `0` = success, anything else = failure. Check it with `echo $?`.
- **Exit codes are per process**, not per function. Functions pass values with
  `return`; the exit code is what the whole program tells the shell, CI or
  Kubernetes.
- **Only one byte survives.** `return 256;` gives `0` (a failure that looks
  like success!) and `return -1;` gives `255`. Use small codes from 0 to 255.

## Shell patterns

```bash
./status && echo "HEALTHY" || echo "UNHEALTHY"          # looks like if/else, but isn't
if ./status; then echo "HEALTHY"; else echo "UNHEALTHY"; fi   # the safe form
```

`A && B || C` is a trap: if `B` fails, `C` runs too.
`true && false || echo UNHEALTHY` prints UNHEALTHY on a healthy system.

## What went wrong and how I handled it

| Problem | Cause | Fix | Lesson |
| --- | --- | --- | --- |
| Didn't know how to write the one-line shell check | `&&` and `\|\|` were new | Experimented with `true` and `false` first | Test a new tool on tiny inputs before using it for real |
| My check could only ever say HEALTHY | `return 0` was hardcoded | Changed it to `return 2` and watched the else branch run | A check you've never seen fail isn't tested |

## Habits I picked up

- Compile with warnings on, every time.
- Make output useful to the person reading it at 3 AM (`disk: ok`, `db: FAILED`),
  not just "health check".

## FDE angle

CI pipelines, shell scripts and Kubernetes all decide "worked or failed" from
the exit code. A program that returns 0 on failure makes everything above it lie.

## Parked for later

- What Kubernetes does with exit code 1 in a Deployment (restarts it,
  CrashLoopBackOff) versus a Job (counts a failed attempt, retries up to
  backoffLimit). Comes back in Kubernetes Basics.
