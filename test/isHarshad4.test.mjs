import { test } from "node:test";
import assert from "node:assert/strict";
import { isHarshad4 } from "../src/isHarshad4.mjs";

test("isHarshad4: 18, 1 and 1729 are Harshad numbers", () => {
  assert.equal(isHarshad4(18), true);
  assert.equal(isHarshad4(1), true);
  assert.equal(isHarshad4(1729), true);
});

test("isHarshad4: 19 is not a Harshad number", () => {
  assert.equal(isHarshad4(19), false);
});

test("isHarshad4: zero, negative and non-integer throw RangeError", () => {
  const expected = { name: "RangeError", message: "isHarshad4: n must be a positive integer" };
  assert.throws(() => isHarshad4(0), expected);
  assert.throws(() => isHarshad4(-18), expected);
  assert.throws(() => isHarshad4(1.5), expected);
});
