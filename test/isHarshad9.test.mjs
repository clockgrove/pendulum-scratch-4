import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad9 } from "../src/isHarshad9.mjs";

test("isHarshad9: 18, 1 and 1729 are Harshad numbers", () => {
  assert.equal(isHarshad9(18), true);
  assert.equal(isHarshad9(1), true);
  assert.equal(isHarshad9(1729), true);
});

test("isHarshad9: 19 is not a Harshad number", () => {
  assert.equal(isHarshad9(19), false);
});

test("isHarshad9: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isHarshad9: n must be a positive integer" };
  assert.throws(() => isHarshad9(0), expected);
  assert.throws(() => isHarshad9(-18), expected);
  assert.throws(() => isHarshad9(1.5), expected);
});
