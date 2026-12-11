/** Whether the non-negative integer `n` equals the sum of its decimal digits each raised to the number of its digits. Throws a RangeError for a negative or non-integer `n`. */
export function isArmstrong12(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError("isArmstrong12: n must be a non-negative integer");
  }
  // BigInt keeps the plain decimal digits for n >= 1e21, where String(n) uses exponent notation.
  const digits = BigInt(n).toString();
  let total = 0;
  for (const digit of digits) {
    total += Number(digit) ** digits.length;
  }
  return total === n;
}
