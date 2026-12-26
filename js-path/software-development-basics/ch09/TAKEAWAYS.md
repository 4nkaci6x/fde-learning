# Chapter 9: Working with AI coding assistants

**The one fact behind every rule:** an assistant predicts a likely answer. It sounds just as sure when it is wrong.

## Main points

- **Good at:** explaining code and errors, small common functions, first drafts, test ideas.
- **Bad at:** rules nobody told it, recent changes, unusual cases, saying "I'm not sure".
- **A good question has:** context, the exact code or error, what you want, and limits. One task at a time.
- **The loop:** ask, read every line, run, test, own it.
- **While learning:** try first, then ask.

## Unusual cases to test every time

- Empty list
- Missing or blank value
- Zero
- A tie, or two equal values
- Anything that wraps around: midnight, month end, new year

## Beyond the book

1. **Give it the rules first.** Most wrong AI code comes from a rule it was never told. Paste the acceptance criteria into the question.
2. **Swap real data for made-up data with the same shape.** The assistant needs the format, not the patient.

   ```js
   { id: "TEST-1", arrived: "09:00", seen: "09:30" }
   ```

3. **Check a package before you install it.** Assistants sometimes invent package names, and attackers publish harmful packages under those names.

## On the job

In a code review, "the AI wrote it" is not an answer. If you commit it, it is yours.
