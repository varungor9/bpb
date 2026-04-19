/**
 * largestRectangleArea.js
 *
 * Finds the largest rectangle area in a histogram.
 */

function largestRectangleArea(heights) {
  const stack = [];
  let maxArea = 0;

  // Add sentinel bar to flush stack at the end
  heights.push(0);

  for (let i = 0; i < heights.length; i++) {
    // Maintain increasing stack
    while (stack.length && heights[i] < heights[stack[stack.length - 1]]) {
      const height = heights[stack.pop()];

      // Calculate width
      const width =
        stack.length === 0
          ? i
          : i - stack[stack.length - 1] - 1;

      maxArea = Math.max(maxArea, height * width);
    }

    stack.push(i);
  }

  return maxArea;
}

// Example usage
console.log(largestRectangleArea([2, 1, 5, 6, 2, 3])); // 10

/**
 * Explanation:
 * - Use a monotonic increasing stack (stores indices).
 *
 * - Traverse bars:
 *   → While current bar is smaller than stack top:
 *       - Pop height
 *       - Compute area with:
 *         height × width
 *
 * - Width is determined by:
 *   → Current index (right boundary)
 *   → Previous smaller element (left boundary)
 *
 * - Add a sentinel (0) to process remaining bars.
 *
 * Example:
 * [2, 1, 5, 6, 2, 3] → max area = 10
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */