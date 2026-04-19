/**
 * fibonacci.js
 *
 * Computes the nth Fibonacci number using memoization.
 */

function fibonacci(n, memo = {}) {
  // Base cases
  if (n < 2) return n;

  // Return cached result if available
  if (memo[n]) return memo[n];

  // Store computed result in memo
  memo[n] =
    fibonacci(n - 1, memo) +
    fibonacci(n - 2, memo);

  return memo[n];
}

// Example usage
console.log(fibonacci(10)); // 55

/**
 * Explanation:
 * - Fibonacci sequence:
 *   F(n) = F(n-1) + F(n-2)
 *
 * - Naive recursion is exponential due to repeated work.
 *
 * - Memoization:
 *   → Store already computed values in `memo`
 *   → Reuse them instead of recomputing
 *
 * - This reduces complexity significantly.
 *
 * Example:
 * fibonacci(10) → 55
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */