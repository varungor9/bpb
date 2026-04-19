/**
 * spiralMatrix.js
 *
 * Generates a spiral matrix of size n x n.
 */

function spiralMatrix(n) {
  let matrix = Array.from({ length: n }, () => Array(n).fill(0));
  let top = 0, bottom = n - 1, left = 0, right = n - 1;
  let num = 1;

  while (top <= bottom && left <= right) {
    // Left to Right (top row)
    for (let i = left; i <= right; i++) {
      matrix[top][i] = num++;
    }
    top++;

    // Top to Bottom (right column)
    for (let i = top; i <= bottom; i++) {
      matrix[i][right] = num++;
    }
    right--;

    // Right to Left (bottom row)
    if (top <= bottom) {
      for (let i = right; i >= left; i--) {
        matrix[bottom][i] = num++;
      }
      bottom--;
    }

    // Bottom to Top (left column)
    if (left <= right) {
      for (let i = bottom; i >= top; i--) {
        matrix[i][left] = num++;
      }
      left++;
    }
  }

  return matrix.map(row => row.join(' ')).join('\n');
}

// Example usage
console.log(spiralMatrix(3));

/**
 * Explanation:
 * - Use four boundaries:
 *   top, bottom, left, right
 *
 * - Fill the matrix layer by layer:
 *   1. Left → Right across the top row
 *   2. Top → Bottom down the right column
 *   3. Right → Left across the bottom row
 *   4. Bottom → Top up the left column
 *
 * - After each layer, shrink boundaries inward.
 * - Continue until all numbers (1 to n²) are filled.
 *
 * Example for n = 3:
 * 1 2 3
 * 8 9 4
 * 7 6 5
 *
 * Time Complexity: O(n²)
 * Space Complexity: O(n²)
 */