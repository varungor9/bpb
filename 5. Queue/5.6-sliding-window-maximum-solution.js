/**
 * maxSlidingWindow.js
 *
 * Finds the maximum in each sliding window of size k.
 */

function maxSlidingWindow(nums, k) {
  const deque = []; // stores indices
  const result = [];

  for (let i = 0; i < nums.length; i++) {
    // Remove indices outside the current window
    while (deque.length && deque[0] <= i - k) {
      deque.shift();
    }

    // Maintain decreasing order in deque
    while (deque.length && nums[deque[deque.length - 1]] < nums[i]) {
      deque.pop();
    }

    // Add current index
    deque.push(i);

    // Window starts producing results when i >= k - 1
    if (i >= k - 1) {
      result.push(nums[deque[0]]);
    }
  }

  return result;
}

// Example usage
console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));
// Output: [3, 3, 5, 5, 6, 7]

/**
 * Explanation:
 * - Use a deque to store indices of elements.
 *
 * - Maintain properties:
 *   → Front always holds index of maximum element
 *   → Elements in deque are in decreasing order
 *
 * - For each element:
 *   → Remove indices out of current window (i - k)
 *   → Remove smaller elements from back
 *   → Add current index
 *   → Record max when window size is reached
 *
 * Example:
 * nums = [1,3,-1,-3,5,3,6,7], k = 3
 * → [3,3,5,5,6,7]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(k)
 */