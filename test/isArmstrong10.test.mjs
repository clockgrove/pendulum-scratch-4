import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong10 } from "../src/isArmstrong10.mjs";

test("isArmstrong10 tells Armstrong numbers apart", () => {
  assert.equal(isArmstrong10(153), true);
  assert.equal(isArmstrong10(154), false);
  assert.equal(isArmstrong10(0), true);
  assert.equal(isArmstrong10(9474), true);
});

test("isArmstrong10 throws RangeError for a negative or non-integer n", () => {
  const expected = { name: "RangeError", message: "isArmstrong10: n must be a non-negative integer" };
  assert.throws(() => isArmstrong10(-1), expected);
  assert.throws(() => isArmstrong10(1.5), expected);
});
