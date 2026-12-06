import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong8 } from "../src/isArmstrong8.mjs";

test("isArmstrong8 tells Armstrong numbers apart", () => {
  assert.equal(isArmstrong8(153), true);
  assert.equal(isArmstrong8(154), false);
  assert.equal(isArmstrong8(0), true);
  assert.equal(isArmstrong8(9474), true);
});

test("isArmstrong8 throws RangeError for a negative or non-integer n", () => {
  const expected = { name: "RangeError", message: "isArmstrong8: n must be a non-negative integer" };
  assert.throws(() => isArmstrong8(-1), expected);
  assert.throws(() => isArmstrong8(1.5), expected);
});
