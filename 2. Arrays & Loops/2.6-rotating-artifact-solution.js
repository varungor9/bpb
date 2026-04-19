/**
 * rotateMatrixLayers.js
 *
 * Rotates each layer (ring) of a matrix by k steps.
 */

function rotateMatrixLayers(matrix, k) {
  const m = matrix.length;
  const n = matrix[0].length;
  const layers = Math.floor(Math.min(m, n) / 2);

  for (let l = 0; l < layers; l++) {
    const elements = [];

    // Extract top row
    for (let j = l; j < n - l; j++) {
      elements.push(matrix[l][j]);
    }

    // Extract right column
    for (let i = l + 1; i < m - l - 1; i++) {
      elements.push(matrix[i][n - l - 1]);
    }

    // Extract bottom row
    for (let j = n - l - 1; j >= l; j--) {
      elements.push(matrix[m - l - 1][j]);
    }

    // Extract left column
    for (let i = m - l - 2; i > l; i--) {
      elements.push(matrix[i][l]);
    }

    const len = elements.length;
    const rot = k % len;

    // Rotate elements
    const rotated = elements
      .slice(len - rot)
      .concat(elements.slice(0, len - rot));

    // Refill top row
    let idx = 0;
    for (let j = l; j < n - l; j++) {
      matrix[l][j] = rotated[idx++];
    }

    // Refill right column
    for (let i = l + 1; i < m - l - 1; i++) {
      matrix[i][n - l - 1] = rotated[idx++];
    }

    // Refill bottom row
    for (let j = n - l - 1; j >= l; j--) {
      matrix[m - l - 1][j] = rotated[idx++];
    }

    // Refill left column
    for (let i = m - l - 2; i > l; i--) {
      matrix[i][l] = rotated[idx++];
    }
  }

  return matrix;
}

// Example usage
const matrix = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16]
];

console.log(rotateMatrixLayers(matrix, 2));

/**
 * Explanation:
 * - Treat the matrix as concentric layers (rings).
 *
 * For each layer:
 * 1. Extract boundary elements into an array.
 * 2. Rotate the array by k % length.
 * 3. Write rotated values back into the matrix.
 *
 * - Using k % length avoids unnecessary full rotations.
 *
 * Example:
 * Input matrix (4x4), k = 2
 *
 * Time Complexity: O(m × n)
 * Space Complexity: O(min(m, n))
 */