/**
 * canBalanceTeams.js
 *
 * Determines if an array can be split into two subsets
 * with equal sum (Subset Sum problem).
 */

function canBalanceTeams(arr) {
  const total = arr.reduce((a, b) => a + b, 0);

  // If total is odd, equal partition is not possible
  if (total % 2 !== 0) return false;

  const target = total / 2;
  const dp = new Set([0]);

  for (let num of arr) {
    const newSums = new Set();

    for (let sum of dp) {
      if (sum + num === target) return true;
      if (sum + num < target) {
        newSums.add(sum + num);
      }
    }

    // Add new sums to dp
    for (let sum of newSums) {
      dp.add(sum);
    }
  }

  return dp.has(target);
}

// Example usage
console.log(canBalanceTeams([1, 5, 11, 5])); // true
console.log(canBalanceTeams([1, 2, 3, 5]));  // false

/**
 * Explanation:
 * - This is a classic Subset Sum problem.
 * - Goal: Check if a subset sums to total / 2.
 *
 * Steps:
 * 1. Compute total sum of array.
 * 2. If total is odd → cannot split equally.
 * 3. Use a Set (dp) to track possible subset sums.
 * 4. For each number:
 *    - Generate new sums from existing sums.
 *    - Check if target is reached early.
 * 5. Return whether target exists in dp.
 *
 * Example:
 * [1, 5, 11, 5] → total = 22 → target = 11 → true
 *
 * Time Complexity: O(n × target)
 * Space Complexity: O(target)
 */