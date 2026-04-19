/**
 * verticalOrder.js
 *
 * Performs vertical order traversal of a binary tree.
 */

// Definition for binary tree node
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function verticalOrder(root) {
  if (!root) return [];

  const map = new Map();
  const queue = [{ node: root, col: 0 }];
  let min = 0, max = 0;

  while (queue.length > 0) {
    const { node, col } = queue.shift();

    if (!map.has(col)) {
      map.set(col, []);
    }
    map.get(col).push(node.val);

    // Track column boundaries
    min = Math.min(min, col);
    max = Math.max(max, col);

    // Traverse children with updated column index
    if (node.left) {
      queue.push({ node: node.left, col: col - 1 });
    }
    if (node.right) {
      queue.push({ node: node.right, col: col + 1 });
    }
  }

  // Collect results from leftmost column to rightmost
  const result = [];
  for (let i = min; i <= max; i++) {
    result.push(map.get(i));
  }

  return result;
}

// Example usage
const root = new TreeNode(3,
  new TreeNode(9),
  new TreeNode(20,
    new TreeNode(15),
    new TreeNode(7)
  )
);

console.log(verticalOrder(root)); // [[9], [3,15], [20], [7]]

/**
 * Explanation:
 * - Use BFS (level-order traversal) with column indexing.
 *
 * - For each node:
 *   → Store value in map[col]
 *   → Left child → col - 1
 *   → Right child → col + 1
 *
 * - Track min and max column indices.
 * - Output columns from leftmost (min) to rightmost (max).
 *
 * Example:
 *     3
 *    / \
 *   9  20
 *      / \
 *     15  7
 *
 * → [[9], [3,15], [20], [7]]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */