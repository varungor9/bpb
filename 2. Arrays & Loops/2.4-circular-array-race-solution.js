/**
 * circularStartPoint.js
 *
 * Finds the starting index from which a circular journey
 * can be completed given net energy values.
 */

function circularStartPoint(arr) {
  let total = 0, tank = 0, start = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
    tank += arr[i];

    // If tank becomes negative, reset start
    if (tank < 0) {
      start = i + 1;
      tank = 0;
    }
  }

  // If total energy is non-negative, return valid start
  return total >= 0 ? start % arr.length : -1;
}

// Example usage
console.log(circularStartPoint([1, -2, 3, -1, 2])); // Example output

/**
 * Explanation:
 * - We track:
 *   total → overall energy balance
 *   tank  → current running energy
 *   start → candidate starting index
 *
 * - Traverse the array:
 *   - Add each value to total and tank
 *   - If tank < 0:
 *       → current start is invalid
 *       → move start to next index
 *       → reset tank
 *
 * - After traversal:
 *   - If total < 0 → journey impossible → return -1
 *   - Else → return valid start index
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */