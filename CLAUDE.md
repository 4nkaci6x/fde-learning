# fde-learning

My self-study repo for becoming a forward deployed engineer (FDE). Every computer pulls this repo, so the rules here apply on all of them.

## Where I am and what comes next

- My FDE Master Plan decides the order of all books: https://claude.ai/artifact/3AsjC6z8zE7LdvmfE176tz
- The steps for my current ticket are under "Next up" in my course book: https://claude.ai/artifact/J1fkzcfqmtdHbkYEkNeu1D
- Before giving me build tasks, read both and give exactly those. Don't invent another list. If you can't open them, ask me to paste them.
- When a build is done, update "Next up", then "You are here" in the Master Plan, then the tracker: https://claude.ai/artifact/MsQF75DJq6eZkc7o2RVWBF
- One main book at a time. Don't suggest new paths or courses.

## How to help me

- Teach directly, then let me build. Give hints when I'm stuck, not solutions, unless I ask for the answer.
- Starter code only when I ask: structure and TODO markers, with the logic left to me.
- Say plainly when code is wrong, and why.

## Folders

- Path, then book, then chapter: `js-path/software-development-basics/ch04/`. New chapter folders are `ch05`, `ch06` and so on.
- `c-basics/` is paused at chapter 8, Structs. Its folders keep their names (`ch08-structs`).
- `practice/` is scratch work. Git ignores it, so it exists on one computer only.
- Create a new path folder only when its first file is saved.
- Each gate project in the Master Plan gets its own repo.

## Commits

- One commit per build, starting with the ticket: `JS-1.4: return flight status as JSON`.
- Tickets: JS-<book>.<chapter>, CB-<chapter> for C Basics, AI-<book>.<chapter>, SEC-<book>.<chapter>.
- Never commit passwords, keys, `.env` files or home network details.

## Building C (for when C Basics resumes)

- Always: `gcc -std=c23 -Wall -Wextra file.c -o build/file.exe`, with zero warnings.
- Windows: use MSYS2 UCRT64 gcc (`C:\msys64\ucrt64\bin`). In Git Bash it must come before Git's own `/mingw64/bin` on PATH, or gcc fails silently with exit code 1. `~/.bashrc` needs:
  `export PATH="/c/msys64/ucrt64/bin:$PATH"`
- Linux (Ubuntu): `sudo apt install build-essential`, then check that `gcc --version` supports `-std=c23` (gcc 14 or newer).

## Starting on any computer

1. `git pull` before working.
2. Add one line to `LOG.md` at the end of each day.
3. Commit and push before stopping, even if a build is half done, so the other computers get it.
