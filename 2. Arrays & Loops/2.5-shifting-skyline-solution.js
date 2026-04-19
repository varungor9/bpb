/**
 * skylineVisibility.js
 *
 * Calculates how many buildings each building can see to its right.
 */

function skylineVisibility(heights) {
  const n = heights.length;
  const result = new Array(n).fill(0);
  const stack = [];

  for (let i = n - 1; i >= 0; i--) {
    let count = 0;

    // Pop all shorter buildings (they are visible)
    while (stack.length && heights[i] > stack[stack.length - 1]) {
      count++;
      stack.pop();
    }

    // If a taller building remains, it is also visible
    if (stack.length) count++;

    result[i] = count;

    // Push current building height onto stack
    stack.push(heights[i]);
  }

  return result;
}

// Example usage
console.log(skylineVisibility([10, 6, 8, 5, 11, 9])); // Example output

/**
 * Explanation:
 * - Traverse from right to left.
 * - Maintain a monotonic decreasing stack of heights.
 *
 * For each building:
 * - Pop all smaller buildings:
 *   → They are visible and do not block further view.
 * - If stack is not empty:
 *   → The next taller building is also visible (blocks further view).
 * - Store total visible count.
 * - Push current building onto stack.
 *
 * Example:
 * [10, 6, 8, 5, 11, 9]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */