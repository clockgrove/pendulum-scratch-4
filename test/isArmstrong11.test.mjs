import { test } from "node:test";
import assert from "node:assert/strict";
import { isArmstrong11 } from "../src/isArmstrong11.mjs";

test("isArmstrong11 tells Armstrong numbers apart", () => {
  assert.equal(isArmstrong11(153), true);
  assert.equal(isArmstrong11(154), false);
  assert.equal(isArmstrong11(0), true);
  assert.equal(isArmstrong11(9474), true);
});

test("isArmstrong11 throws RangeError for a negative or non-integer n", () => {
  const expected = { name: "RangeError", message: "isArmstrong11: n must be a non-negative integer" };
  assert.throws(() => isArmstrong11(-1), expected);
  assert.throws(() => isArmstrong11(1.5), expected);
});
