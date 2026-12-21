# Setup

Both machines run the same Node.js LTS, so code behaves the same on each.

## Windows PC (Windows 11)

- Node.js v26.15.1, npm v11.21.3
- Installed from: the official LTS installer (.msi) from nodejs.org
- Editor: VS Code
- Terminal: Git Bash

## MacBook Pro M5

- Node.js v26.15.1, npm v11.21.3
- Installed from: [the macOS installer (.pkg) from nodejs.org, or Homebrew?]
- Editor: VS Code

## Problems and fixes

**Windows had two versions of Node, and the wrong one ran.**

- `node --version` showed v27.0.0-alpha, a test build, not the LTS.
- `which -a node` listed two: `~/.nvm/...` (from nvm) first, then `/c/Program Files/nodejs/node`.
- Cause: my `~/.bashrc` loaded nvm (the Linux/Mac version manager) into Git Bash, which put its alpha Node first in PATH.
- Fix: removed the nvm lines from `~/.bashrc` (backup in `~/.bashrc.bak`), installed the LTS from nodejs.org, opened a new terminal.
- Check: `which -a node` now lists only `/c/Program Files/nodejs/node`.

**Lesson:** when a tool's version is wrong, run `which -a <tool>` first, to see which copy actually runs.
