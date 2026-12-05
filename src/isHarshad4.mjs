import { digitSum } from "./math.mjs";

export function isHarshad4(n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new RangeError("isHarshad4: n must be a positive integer");
  }
  return n % digitSum(n) === 0;
}
