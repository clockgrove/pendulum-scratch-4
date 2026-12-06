import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad8 } from "../src/isHarshad8.mjs";

test("isHarshad8: 18, 1 and 1729 are Harshad numbers", () => {
  assert.equal(isHarshad8(18), true);
  assert.equal(isHarshad8(1), true);
  assert.equal(isHarshad8(1729), true);
});

test("isHarshad8: 19 is not a Harshad number", () => {
  assert.equal(isHarshad8(19), false);
});

test("isHarshad8: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isHarshad8: n must be a positive integer" };
  assert.throws(() => isHarshad8(0), expected);
  assert.throws(() => isHarshad8(-18), expected);
  assert.throws(() => isHarshad8(1.5), expected);
});
