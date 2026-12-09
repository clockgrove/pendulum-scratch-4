import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad10 } from "../src/isHarshad10.mjs";

test("isHarshad10: 18, 1 and 1729 are Harshad numbers", () => {
  assert.equal(isHarshad10(18), true);
  assert.equal(isHarshad10(1), true);
  assert.equal(isHarshad10(1729), true);
});

test("isHarshad10: 19 is not a Harshad number", () => {
  assert.equal(isHarshad10(19), false);
});

test("isHarshad10: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isHarshad10: n must be a positive integer" };
  assert.throws(() => isHarshad10(0), expected);
  assert.throws(() => isHarshad10(-18), expected);
  assert.throws(() => isHarshad10(1.5), expected);
});
