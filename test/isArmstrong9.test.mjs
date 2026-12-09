import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong9 } from "../src/isArmstrong9.mjs";

test("isArmstrong9 tells Armstrong numbers apart", () => {
  assert.equal(isArmstrong9(153), true);
  assert.equal(isArmstrong9(154), false);
  assert.equal(isArmstrong9(0), true);
  assert.equal(isArmstrong9(9474), true);
});

test("isArmstrong9 throws RangeError for a negative or non-integer n", () => {
  const expected = { name: "RangeError", message: "isArmstrong9: n must be a non-negative integer" };
  assert.throws(() => isArmstrong9(-1), expected);
  assert.throws(() => isArmstrong9(1.5), expected);
});
