import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad12 } from "../src/isHarshad12.mjs";

test("isHarshad12: 18, 1 and 1729 are Harshad numbers", () => {
  assert.equal(isHarshad12(18), true);
  assert.equal(isHarshad12(1), true);
  assert.equal(isHarshad12(1729), true);
});

test("isHarshad12: 19 is not a Harshad number", () => {
  assert.equal(isHarshad12(19), false);
});

test("isHarshad12: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isHarshad12: n must be a positive integer" };
  assert.throws(() => isHarshad12(0), expected);
  assert.throws(() => isHarshad12(-18), expected);
  assert.throws(() => isHarshad12(1.5), expected);
});
