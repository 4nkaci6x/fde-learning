# Chapter 8: How software gets built in a team

**The path of one change:** task → branch → pull request → review → tests in CI → merge → deploy → release. Each step catches a different kind of mistake.

## Main points

- **Acceptance criteria:** checks that say when a task is done. They often turn straight into tests.
- **Pull request:** "here are my changes, please check them before they join the shared code."
- **CI (continuous integration):** a server runs the tests on every pull request. Red means don't merge.
- **Deploy** puts the new version on the servers. **Release** lets customers use it.
- **Roll back** first, find the bug second.

## A test

```js
import test from "node:test";
import assert from "node:assert/strict";
import { needsDeposit } from "./deposit.js";

test("a party of 8 pays a deposit", () => {
  assert.equal(needsDeposit(8), true);
});
```

Run every test in the folder: `node --test`

**Modules:** `export function ...` shares a function, `import { name } from "./file.js"` brings it in. Node needs `"type": "module"` in package.json, and the `.js` in the path.

## Beyond the book

1. **Test the edges.** If the rule changes at 8, test 7 and 8. Most wrong comparisons (`>` or `>=`) only show there.
2. **Test the no.** Pass a function, so the test can catch the error:

   ```js
   assert.throws(() => needsDeposit("abc"), /party size/);
   ```

3. **See it fail once.** A test you have never seen fail may not be checking anything.
4. **CI reads the exit code.** `node --test` exits with 0 when all pass and 1 when any fail.

## On the job

Write tests from the customer's rule, not from the code. The code may be what's wrong.
