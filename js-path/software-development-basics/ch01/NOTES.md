# Software Development Basics, chapter 1: What software developers do

Date: Dec 20, 2026 · Ticket JS-1.1 at Juniper, "Day one on the waitlist project"
Builds: `SETUP.md`, `juniper-map.md`, `waitlist-plan.md`

## What happened

First day of the JavaScript path, and my first rotation ticket away from
Kestrel. Sofia (Juniper) wants a waitlist app: guests check in from their
phones, the host stand sees the line live. Priya asked for three things before
any code: machines set up, a map of Juniper's systems, and a first plan.

## Key ideas

- **An app's journey:** idea → plan → design → code → test → save → ship → run
  and watch, then around again for every change.
- **Front end** runs in the browser or on the phone (what people touch).
  **Back end** runs on a server (does the work). **Data** lives in a database
  or, sometimes, a spreadsheet on one office PC.
- **An FDE's first week is the first three steps:** map what exists, find the
  smallest useful version, ask before building.
- **Use the LTS** (long-term support) version of a tool, and the **same version
  on every machine**.

## What went wrong and how I handled it

| Problem | Cause | Fix | Lesson |
| --- | --- | --- | --- |
| Windows ran Node v27.0.0-alpha | nvm (the Linux/Mac version manager), loaded from `~/.bashrc` in Git Bash, put its alpha Node first in PATH | Removed the nvm lines from `~/.bashrc` (backup kept), installed the LTS from nodejs.org | `which -a <tool>` shows every copy and which one wins |
| Windows and Mac had different majors (27 vs 24) | Installed at different times, different ways | Both on v26.15.1, npm v11.21.3 | Same versions everywhere avoids "works on my machine" |
| Map said "Yes" and "Database" everywhere | Didn't know what the back-end column meant | Named the computer doing the work and whose database; marked guesses "(assumed)" | A map is useful only if it says where, and who |
| Plan included SMS, offers and statuses | Good ideas, too many for version 1 | Cut to add, see, mark seated or gone; ideas became questions | The smallest useful version is what can ship and teach you something soon |
| Questions asked three things at once | Tried to cover every case | One question each, in Sofia's words | A busy owner answers one thing at a time |

## The finding that mattered most

Supply orders and staff scheduling have **no back end**: they live in a
spreadsheet on Andre's office computer, probably with no backup.

## Commands

```bash
which -a node       # every node on the PATH, first one wins
node --version
npm --version
grep -n -i nvm ~/.bashrc ~/.bash_profile ~/.profile 2>/dev/null
cp ~/.bashrc ~/.bashrc.bak    # back up before editing
```

## FDE angle

Before building anything at a customer: map what's already there, mark your
guesses, agree on a tiny first slice, and ask short questions. And write down
every machine gotcha you fix, because the next person will hit it too.
