/**
 * mirrorRoom.js
 *
 * Prints a mirrored star pattern (diamond-like shape).
 */

function mirrorRoom(n) {
  let pattern = [];

  // Top half
  for (let i = 1; i <= n; i++) {
    let stars = '*'.repeat(i);
    let spaces = ' '.repeat(2 * (n - i));
    pattern.push(stars + spaces + stars);
  }

  // Bottom half (mirror)
  for (let i = n - 1; i >= 1; i--) {
    let stars = '*'.repeat(i);
    let spaces = ' '.repeat(2 * (n - i));
    pattern.push(stars + spaces + stars);
  }

  return pattern.join('\n');
}

// Example usage
console.log(mirrorRoom(3));

/**
 * Explanation:
 * Each row consists of:
 * - Left stars: i
 * - Middle spaces: 2 * (n - i)
 * - Right stars: i
 *
 * Top half builds increasing pattern (1 → n)
 * Bottom half mirrors it (n-1 → 1)
 *
 * Example for n = 3:
 * *    *
 * **  **
 * ******
 * **  **
 * *    *
 *
 * Time Complexity: O(n²)
 * Space Complexity: O(n²)
 */