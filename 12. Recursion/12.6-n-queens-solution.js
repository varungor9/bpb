/**
 * solveNQueens.js
 *
 * Solves the N-Queens problem and returns all valid board configurations.
 */

function solveNQueens(n) {
  const solutions = [];

  // Initialize board with '.'
  const board = Array(n)
    .fill()
    .map(() => Array(n).fill('.'));

  function isSafe(row, col) {
    for (let i = 0; i < row; i++) {
      // Check column
      if (board[i][col] === 'Q') return false;

      // Check left diagonal
      if (col - (row - i) >= 0 && board[i][col - (row - i)] === 'Q') {
        return false;
      }

      // Check right diagonal
      if (col + (row - i) < n && board[i][col + (row - i)] === 'Q') {
        return false;
      }
    }
    return true;
  }

  function backtrack(row) {
    // All queens placed
    if (row === n) {
      solutions.push(board.map(r => r.join('')));
      return;
    }

    for (let col = 0; col < n; col++) {
      if (isSafe(row, col)) {
        // Place queen
        board[row][col] = 'Q';

        // Recurse to next row
        backtrack(row + 1);

        // Backtrack
        board[row][col] = '.';
      }
    }
  }

  backtrack(0);
  return solutions;
}

// Example usage
console.log(solveNQueens(4));
/*
[
  [".Q..","...Q","Q...","..Q."],
  ["..Q.","Q...","...Q",".Q.."]
]
*/

/**
 * Explanation:
 * - Place queens row by row.
 *
 * - For each position:
 *   → Check if it's safe (column + diagonals)
 *   → If safe:
 *       - Place queen
 *       - Recurse to next row
 *       - Backtrack (remove queen)
 *
 * - Continue until all rows are filled.
 *
 * Example:
 * n = 4 → 2 valid solutions
 *
 * Time Complexity: O(n!)
 * Space Complexity: O(n²)
 */