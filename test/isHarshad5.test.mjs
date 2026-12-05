import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad5 } from "../src/isHarshad5.mjs";

test("isHarshad5: 18, 1 and 1729 are Harshad numbers", () => {
  assert.equal(isHarshad5(18), true);
  assert.equal(isHarshad5(1), true);
  assert.equal(isHarshad5(1729), true);
});

test("isHarshad5: 19 is not a Harshad number", () => {
  assert.equal(isHarshad5(19), false);
});

test("isHarshad5: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isHarshad5: n must be a positive integer" };
  assert.throws(() => isHarshad5(0), expected);
  assert.throws(() => isHarshad5(-18), expected);
  assert.throws(() => isHarshad5(1.5), expected);
});
