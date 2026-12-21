# Errors from breaking waitlist.html

## 1. Misspelled `console` as `consol`

- **Message:** `Uncaught ReferenceError: consol is not defined`
- **Kind:** ReferenceError: a name the browser doesn't know
- **Problem:** `consol` isn't defined anywhere
- **Place:** waitlist.html, line 11
- **What still ran:** the lines before line 11 printed; nothing after it ran, so "4 parties waiting" was missing from the page
- **Fix:** spelled it `console`

## 2. Deleted a closing quote

- **Message:** `Uncaught SyntaxError: Invalid or unexpected token`
- **Kind:** SyntaxError: the browser couldn't read the code at all
- **Problem:** a string was opened with `'` but never closed
- **Place:** waitlist.html, line 9, character 19
- **What still ran:** nothing: no party lines in the console
- **Fix:** added the missing `'`

## 3. Deleted a closing parenthesis

- **Message:** `Uncaught SyntaxError: missing ) after argument list`
- **Kind:** SyntaxError
- **Problem:** `console.log(` was opened but never closed
- **Place:** waitlist.html, line 10, character 37
- **What still ran:** nothing
- **Fix:** added the missing `)`

## What I learned

A **SyntaxError** stops the whole script before any line runs, because the browser can't read it.
A **ReferenceError** happens while the script runs, so the lines before it have already run.
