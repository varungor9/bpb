/**
 * longestConsecutive.js
 *
 * Finds the length of the longest consecutive sequence in an array.
 */

function longestConsecutive(nums) {
  const set = new Set(nums);
  let maxLen = 0;

  for (const num of set) {
    // Start only if it's the beginning of a sequence
    if (!set.has(num - 1)) {
      let current = num;
      let length = 1;

      // Expand forward
      while (set.has(current + 1)) {
        current++;
        length++;
      }

      maxLen = Math.max(maxLen, length);
    }
  }

  return maxLen;
}

// Example usage
console.log(longestConsecutive([100, 4, 200, 1, 3, 2])); // 4

/**
 * Explanation:
 * - Use a Set for O(1) lookups.
 *
 * - For each number:
 *   → Only start counting if (num - 1) does not exist
 *     (i.e., it's the start of a sequence)
 *
 * - Expand forward to count consecutive numbers.
 *
 * Example:
 * [100, 4, 200, 1, 3, 2]
 * → Sequence: [1,2,3,4] → length = 4
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */