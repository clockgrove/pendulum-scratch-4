import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad6 } from "../src/isHarshad6.mjs";

test("isHarshad6: 18, 1 and 1729 are Harshad numbers", () => {
  assert.equal(isHarshad6(18), true);
  assert.equal(isHarshad6(1), true);
  assert.equal(isHarshad6(1729), true);
});

test("isHarshad6: 19 is not a Harshad number", () => {
  assert.equal(isHarshad6(19), false);
});

test("isHarshad6: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isHarshad6: n must be a positive integer" };
  assert.throws(() => isHarshad6(0), expected);
  assert.throws(() => isHarshad6(-18), expected);
  assert.throws(() => isHarshad6(1.5), expected);
});
