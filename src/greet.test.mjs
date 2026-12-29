import assert from "node:assert/strict";
import { test } from "node:test";
import { goodbye, greet } from "./greet.mjs";

test("greets by name, or everyone", () => {
  assert.equal(greet("Ada"), "Hello, Ada!");
  assert.equal(greet("  "), "Hello, everyone!");
});

test("greet takes a different ending", () => {
  assert.equal(greet("Ada", "."), "Hello, Ada.");
  assert.equal(greet("", "?"), "Hello, everyone?");
});

test("goodbye takes a different ending", () => {
  assert.equal(goodbye("Ada", "."), "Goodbye, Ada.");
  assert.equal(goodbye("", "?"), "Goodbye, everyone?");
});

test("says goodbye by name, or to everyone", () => {
  assert.equal(goodbye("Ada"), "Goodbye, Ada!");
  assert.equal(goodbye(), "Goodbye, everyone!");
});
