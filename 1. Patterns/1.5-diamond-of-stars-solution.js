/**
 * diamondOfDots.js
 *
 * Prints a diamond pattern using dots.
 */

function diamondOfDots(n) {
  let pattern = [];

  // Upper half (including middle row)
  for (let i = 1; i <= n; i++) {
    let spaces = ' '.repeat(n - i);
    let dots = '.'.repeat(2 * i - 1);
    pattern.push(spaces + dots);
  }

  // Lower half
  for (let i = n - 1; i >= 1; i--) {
    let spaces = ' '.repeat(n - i);
    let dots = '.'.repeat(2 * i - 1);
    pattern.push(spaces + dots);
  }

  return pattern.join('\n');
}

// Example usage
console.log(diamondOfDots(3));

/**
 * Explanation:
 * - The upper half forms a pyramid:
 *   Row i → (n - i) spaces + (2 * i - 1) dots
 * - The lower half forms an inverted pyramid:
 *   Row i → (n - i) spaces + (2 * i - 1) dots
 * - Each row is printed on a new line.
 *
 * Example for n = 3:
 *   .
 *  ...
 * .....
 *  ...
 *   .
 *
 * Time Complexity: O(n²)
 * Space Complexity: O(n²)
 */