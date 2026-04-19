/**
 * numberPyramid.js
 *
 * Prints a number pyramid pattern.
 */

function numberPyramid(n) {
  let pattern = '';
  let num = 1;

  for (let i = 1; i <= n; i++) {
    let row = '';
    for (let j = 1; j <= i; j++) {
      row += num++ + ' ';
    }
    pattern += row.trim() + '\n';
  }

  return pattern.trim();
}

// Example usage
console.log(numberPyramid(4));

/**
 * Explanation:
 * - Maintain a counter `num = 1` to track the next number.
 * - Loop through rows from i = 1 to n.
 * - For each row i:
 *   - Print i numbers consecutively.
 *   - Increment num after each print.
 * - Move to the next line after each row.
 *
 * Example for n = 4:
 * 1
 * 2 3
 * 4 5 6
 * 7 8 9 10
 *
 * Time Complexity: O(n²)
 * Space Complexity: O(n²)
 */