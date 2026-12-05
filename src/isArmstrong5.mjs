/** Whether the non-negative integer `n` equals the sum of its decimal digits each raised to the number of its digits. Throws a RangeError for a negative or non-integer `n`. */
export function isArmstrong5(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("isArmstrong5: n must be a non-negative integer");
  }
  const digits = String(n);
  let total = 0;
  for (const digit of digits) {
    total += Number(digit) ** digits.length;
  }
  return total === n;
}
