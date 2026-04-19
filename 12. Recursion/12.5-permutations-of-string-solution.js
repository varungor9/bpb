/**
 * permute.js
 *
 * Generates all permutations of a given string.
 */

function permute(str) {
  const res = [];
  const chars = str.split('');

  function backtrack(start) {
    // Base case: one complete permutation formed
    if (start === chars.length - 1) {
      res.push(chars.join(''));
      return;
    }

    for (let i = start; i < chars.length; i++) {
      // Swap current index with start
      [chars[start], chars[i]] = [chars[i], chars[start]];

      // Recurse for next position
      backtrack(start + 1);

      // Backtrack: restore original order
      [chars[start], chars[i]] = [chars[i], chars[start]];
    }
  }

  backtrack(0);
  return res;
}

// Example usage
console.log(permute("abc")); 
// ["abc", "acb", "bac", "bca", "cba", "cab"]

/**
 * Explanation:
 * - Use backtracking to explore all permutations.
 *
 * - At each index:
 *   → Swap current element with every possible position
 *   → Recurse for next index
 *   → Undo swap (backtrack)
 *
 * - This ensures all permutations are generated.
 *
 * Example:
 * "abc" → 6 permutations (3!)
 *
 * Time Complexity: O(n × n!)
 * Space Complexity: O(n)
 */