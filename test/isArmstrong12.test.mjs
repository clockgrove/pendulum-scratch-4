import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong12 } from "../src/isArmstrong12.mjs";

test("isArmstrong12 tells Armstrong numbers apart", () => {
  assert.equal(isArmstrong12(153), true);
  assert.equal(isArmstrong12(154), false);
  assert.equal(isArmstrong12(0), true);
  assert.equal(isArmstrong12(9474), true);
});

test("isArmstrong12 throws RangeError for a negative or non-integer n", () => {
  const expected = { name: "RangeError", message: "isArmstrong12: n must be a non-negative integer" };
  assert.throws(() => isArmstrong12(-1), expected);
  assert.throws(() => isArmstrong12(1.5), expected);
});
