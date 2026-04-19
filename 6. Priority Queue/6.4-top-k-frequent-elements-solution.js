/**
 * topKFrequent.js
 *
 * Finds the k most frequent elements in an array.
 */

function topKFrequent(nums, k) {
  const freq = new Map();

  // Build frequency map
  for (let n of nums) {
    freq.set(n, (freq.get(n) || 0) + 1);
  }

  const heap = [];

  // Maintain a min-heap of size k
  for (let [num, count] of freq) {
    heap.push([count, num]);

    // Sort by frequency (min-heap behavior)
    heap.sort((a, b) => a[0] - b[0]);

    // Keep only top k elements
    if (heap.length > k) {
      heap.shift();
    }
  }

  // Extract elements from heap
  return heap.map(x => x[1]).reverse();
}

// Example usage
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2)); // [1, 2]

/**
 * Explanation:
 * - Step 1: Count frequencies using a Map
 *
 * - Step 2: Use a min-heap (simulated via array + sort)
 *   → Store [frequency, element]
 *   → Keep heap size ≤ k
 *
 * - Step 3:
 *   → Remove smallest frequency when size exceeds k
 *   → Remaining elements are top k frequent
 *
 * - Reverse result to get highest frequency first
 *
 * Example:
 * [1,1,1,2,2,3], k=2 → [1,2]
 *
 * Time Complexity: O(n log k)
 * Space Complexity: O(n)
 */