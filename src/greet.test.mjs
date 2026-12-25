import assert from "node:assert/strict";
import { test } from "node:test";
import { greet } from "./greet.mjs";

test("greets by name, or everyone", () => {
  assert.equal(greet("Ada"), "Hello, Ada!");
  assert.equal(greet("  "), "Hello, everyone!");
});
