import { digitSum } from "./math.mjs";

export function isHarshad8(n) {
  if (!Number.isInteger(n) || n <= 0) {
    throw new RangeError("isHarshad8: n must be a positive integer");
  }
  return n % digitSum(n) === 0;
}
