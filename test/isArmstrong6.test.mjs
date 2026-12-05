import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong6 } from "../src/isArmstrong6.mjs";

test("isArmstrong6 tells Armstrong numbers apart", () => {
  assert.equal(isArmstrong6(153), true);
  assert.equal(isArmstrong6(154), false);
  assert.equal(isArmstrong6(0), true);
  assert.equal(isArmstrong6(9474), true);
});

test("isArmstrong6 throws RangeError for a negative or non-integer n", () => {
  assert.throws(() => isArmstrong6(-1), RangeError);
  assert.throws(() => isArmstrong6(1.5), RangeError);
});
