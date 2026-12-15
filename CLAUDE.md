# fde-learning

My self-study repo for the FDE learning tracker. Every computer pulls this repo, so the rules here apply on all of them.

## Where my next task lives

- The one list of what to do next is the "Next up" section of my course book: https://claude.ai/artifact/J1fkzcfqmtdHbkYEkNeu1D
- Before giving me build tasks, read "Next up" and give exactly those. Don't invent another list.
- When a build is done, or new builds are set, update "Next up" first, then the C Basics row of the FDE learning tracker (https://claude.ai/artifact/MsQF75DJq6eZkc7o2RVWBF).

## Main track

- Since 2026-12-15: FiftyPage C Basics (14 chapters). The JavaScript path is paused.
- One folder per chapter: `c-basics/chNN-topic/`. Executables go in that folder's `build/` (git ignores `build/` and `*.exe`).
- Each chapter's builds arrive as a Kestrel ticket numbered C-<chapter>.

## Building C

- Always: `gcc -std=c23 -Wall -Wextra file.c -o build/file.exe`, with zero warnings.
- Windows: use MSYS2 UCRT64 gcc (`C:\msys64\ucrt64\bin`). In Git Bash it must come before Git's own `/mingw64/bin` on PATH, or gcc fails silently with exit code 1. `~/.bashrc` needs:
  `export PATH="/c/msys64/ucrt64/bin:$PATH"`
- Linux (Ubuntu): `sudo apt install build-essential`, then check that `gcc --version` supports `-std=c23` (gcc 14 or newer).

## Starting on any computer

1. `git pull` before working.
2. Commit and push when a build works, so the other computers get it.
