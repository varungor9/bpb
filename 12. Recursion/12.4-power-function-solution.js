/**
 * power.js
 *
 * Computes x raised to the power n using
 * exponentiation by squaring.
 */

function power(x, n) {
  // Base case
  if (n === 0) return 1;

  // Handle negative exponent
  if (n < 0) return 1 / power(x, -n);

  // If n is even
  if (n % 2 === 0) {
    return power(x * x, n / 2);
  }

  // If n is odd
  return x * power(x * x, Math.floor(n / 2));
}

// Example usage
console.log(power(2, 10)); // 1024
console.log(power(2, -2)); // 0.25

/**
 * Explanation:
 * - Instead of multiplying x n times,
 *   we use exponentiation by squaring.
 *
 * - Key idea:
 *   → x^n = (x²)^(n/2)  if n is even
 *   → x^n = x * (x²)^(n/2) if n is odd
 *
 * - This reduces the problem size by half each time.
 *
 * - Handle negative exponent:
 *   → x^-n = 1 / x^n
 *
 * Example:
 * 2^10 → 1024
 *
 * Time Complexity: O(log n)
 * Space Complexity: O(log n)
 */