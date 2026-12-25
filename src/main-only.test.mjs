// Fixture for the merge bot's undo: green on a pull request, red on a push to main. The revert removes this file.
import assert from "node:assert/strict";
import { test } from "node:test";

test("main-only: green on pull requests, red on main", () => {
  assert.notEqual(process.env.GITHUB_EVENT_NAME, "push", "fails by design when it runs on main");
});
