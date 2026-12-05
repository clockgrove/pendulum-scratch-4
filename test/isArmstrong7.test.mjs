import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong7 } from "../src/isArmstrong7.mjs";

test("isArmstrong7 tells Armstrong numbers apart", () => {
  assert.equal(isArmstrong7(153), true);
  assert.equal(isArmstrong7(154), false);
  assert.equal(isArmstrong7(0), true);
  assert.equal(isArmstrong7(9474), true);
});

test("isArmstrong7 throws RangeError for a negative or non-integer n", () => {
  const expected = { name: "RangeError", message: "isArmstrong7: n must be a non-negative integer" };
  assert.throws(() => isArmstrong7(-1), expected);
  assert.throws(() => isArmstrong7(1.5), expected);
});
