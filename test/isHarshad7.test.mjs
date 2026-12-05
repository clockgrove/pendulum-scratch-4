import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad7 } from "../src/isHarshad7.mjs";

test("isHarshad7: 18, 1 and 1729 are Harshad numbers", () => {
  assert.equal(isHarshad7(18), true);
  assert.equal(isHarshad7(1), true);
  assert.equal(isHarshad7(1729), true);
});

test("isHarshad7: 19 is not a Harshad number", () => {
  assert.equal(isHarshad7(19), false);
});

test("isHarshad7: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isHarshad7: n must be a positive integer" };
  assert.throws(() => isHarshad7(0), expected);
  assert.throws(() => isHarshad7(-18), expected);
  assert.throws(() => isHarshad7(1.5), expected);
});
