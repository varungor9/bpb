/**
 * nextGreaterElement.js
 *
 * Finds the next greater element for each element in the array.
 * If no greater element exists, returns -1 for that position.
 */

function nextGreaterElement(nums) {
  const res = Array(nums.length).fill(-1);
  const stack = [];

  for (let i = 0; i < nums.length; i++) {
    // Resolve elements waiting for a greater value
    while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
      const idx = stack.pop();
      res[idx] = nums[i];
    }

    // Push current index onto stack
    stack.push(i);
  }

  return res;
}

// Example usage
console.log(nextGreaterElement([2, 1, 2, 4, 3])); // [4, 2, 4, -1, -1]

/**
 * Explanation:
 * - Use a stack to store indices of elements.
 *
 * - Traverse array from left to right:
 *   → While current element is greater than stack top:
 *       - Pop index from stack
 *       - Assign current element as next greater
 *
 * - Push current index to stack.
 *
 * - Elements left in stack have no greater element → remain -1.
 *
 * Example:
 * [2, 1, 2, 4, 3] → [4, 2, 4, -1, -1]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */