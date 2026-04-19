/**
 * distinctElementsInWindow.js
 *
 * Finds the number of distinct elements in every window of size k.
 */

function distinctElementsInWindow(arr, k) {
  const map = new Map();
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    // Add current element to map
    map.set(arr[i], (map.get(arr[i]) || 0) + 1);

    // When window size reaches k
    if (i >= k - 1) {
      // Record number of distinct elements
      result.push(map.size);

      // Remove element going out of window
      const removeEl = arr[i - k + 1];
      map.set(removeEl, map.get(removeEl) - 1);

      if (map.get(removeEl) === 0) {
        map.delete(removeEl);
      }
    }
  }

  return result;
}

// Example usage
console.log(distinctElementsInWindow([1, 2, 1, 3, 4, 2, 3], 4));
// Output: [3, 4, 4, 3]

/**
 * Explanation:
 * - Use sliding window technique with a frequency map.
 *
 * - For each element:
 *   → Add it to the map (increase count)
 *
 * - When window size reaches k:
 *   → Record map.size (number of distinct elements)
 *   → Remove the element exiting the window
 *   → Decrease its frequency or delete if zero
 *
 * Example:
 * [1,2,1,3,4,2,3], k = 4
 * → Windows: [1,2,1,3], [2,1,3,4], ...
 * → Result: [3,4,4,3]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(k)
 */