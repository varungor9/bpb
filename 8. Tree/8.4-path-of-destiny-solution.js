/**
 * maxPathSum.js
 *
 * Finds the maximum path sum in a binary tree.
 * A path can start and end at any node.
 */

// Definition for binary tree node
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function maxPathSum(root) {
  let maxSum = -Infinity;

  function dfs(node) {
    if (!node) return 0;

    // Ignore negative contributions
    const left = Math.max(dfs(node.left), 0);
    const right = Math.max(dfs(node.right), 0);

    // Update global max using current node as highest point
    maxSum = Math.max(maxSum, node.val + left + right);

    // Return max path sum including current node
    return node.val + Math.max(left, right);
  }

  dfs(root);
  return maxSum;
}

// Example usage
const root = new TreeNode(1,
  new TreeNode(2),
  new TreeNode(3)
);

console.log(maxPathSum(root)); // 6

/**
 * Explanation:
 * - Use post-order DFS traversal.
 *
 * - For each node:
 *   → Compute max contribution from left and right subtrees
 *   → Ignore negative paths (treat as 0)
 *
 * - Update global max:
 *   → node.val + left + right (path passing through node)
 *
 * - Return:
 *   → node.val + max(left, right) (single path upwards)
 *
 * Example:
 *   1
 *  / \
 * 2   3
 * → Max path: 2 → 1 → 3 = 6
 *
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */