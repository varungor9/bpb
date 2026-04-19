/**
 * subarraySum.js
 *
 * Counts the number of subarrays whose sum equals k.
 */

function subarraySum(nums, k) {
  const map = new Map();

  // Base case: prefix sum 0 occurs once
  map.set(0, 1);

  let sum = 0;
  let count = 0;

  for (const num of nums) {
    sum += num;

    // Check if there is a prefix sum that makes current sum - k
    if (map.has(sum - k)) {
      count += map.get(sum - k);
    }

    // Update prefix sum frequency
    map.set(sum, (map.get(sum) || 0) + 1);
  }

  return count;
}

// Example usage
console.log(subarraySum([1, 1, 1], 2)); // 2

/**
 * Explanation:
 * - Use prefix sum technique.
 *
 * - Maintain a map:
 *   → key = prefix sum
 *   → value = frequency of that sum
 *
 * - For each element:
 *   → Update running sum
 *   → Check if (sum - k) exists:
 *       - If yes → there exists a subarray ending here with sum = k
 *
 * - Add current sum to map.
 *
 * Example:
 * nums = [1,1,1], k = 2
 * → Subarrays: [1,1] (index 0-1), [1,1] (index 1-2)
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */