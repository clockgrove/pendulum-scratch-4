import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad11 } from "../src/isHarshad11.mjs";

test("isHarshad11: 18, 1 and 1729 are Harshad numbers", () => {
  assert.equal(isHarshad11(18), true);
  assert.equal(isHarshad11(1), true);
  assert.equal(isHarshad11(1729), true);
});

test("isHarshad11: 19 is not a Harshad number", () => {
  assert.equal(isHarshad11(19), false);
});

test("isHarshad11: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isHarshad11: n must be a positive integer" };
  assert.throws(() => isHarshad11(0), expected);
  assert.throws(() => isHarshad11(-18), expected);
  assert.throws(() => isHarshad11(1.5), expected);
});
