# Chapter 7: Errors and debugging

## Main points

- **Syntax error:** the code breaks the grammar. Nothing runs at all.
- **Runtime error:** the program stops at a line it can't do. Earlier lines already ran.
- **Logic error:** no message, just a wrong answer. You only find it by checking the result.
- **Read an error in this order:** where (file:line), what kind, the message, then the first `at` line from your own file. Skip `node:internal` lines.
- **Debug in six steps:** reproduce, read, find the line, guess in one sentence, test the guess with `console.log`, fix and run again.
- **On a server,** the customer sees only a 500. The details are in the server log.

## Beyond the book

**The line that crashes is often not the line that's wrong.** Ask where the bad value came from, and walk back to it.

**Throw your own errors.** Stop bad data at the door with a clear reason:

```javascript
if (quantity <= 0) {
  throw new Error(`bad quantity "${quantity}"`);
}
```

**Catch only when you can do something useful, and never stay silent:**

```javascript
try {
  save(order);
} catch (error) {
  console.error(error.message);
}
```

**Data from files and forms is text.** Convert it once, as it comes in:

- `"400" + 50` gives `"40050"`
- `"95" > "1200"` is `true`: text compares character by character
- `Number("12x0")` is `NaN`, but `Number("")` is `0`, so check for blanks first

## On the job

When a client says "the numbers are wrong", reproduce it with their file before you change any code.
