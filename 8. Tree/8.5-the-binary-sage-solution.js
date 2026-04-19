/**
 * lowestCommonAncestor.js
 *
 * Finds the Lowest Common Ancestor (LCA) of two nodes in a Binary Search Tree.
 */

// Definition for binary tree node
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function lowestCommonAncestor(root, p, q) {
  while (root) {
    // Both nodes lie in left subtree
    if (p.val < root.val && q.val < root.val) {
      root = root.left;
    }
    // Both nodes lie in right subtree
    else if (p.val > root.val && q.val > root.val) {
      root = root.right;
    }
    // Split point found
    else {
      return root;
    }
  }
  return null;
}

// Example usage
const root = new TreeNode(6,
  new TreeNode(2,
    new TreeNode(0),
    new TreeNode(4,
      new TreeNode(3),
      new TreeNode(5)
    )
  ),
  new TreeNode(8,
    new TreeNode(7),
    new TreeNode(9)
  )
);

const p = root.left;       // Node 2
const q = root.left.right; // Node 4

console.log(lowestCommonAncestor(root, p, q).val); // 2

/**
 * Explanation:
 * - Uses BST property:
 *   → Left subtree values < root
 *   → Right subtree values > root
 *
 * - Traverse from root:
 *   → If both p and q are smaller → go left
 *   → If both are larger → go right
 *   → Else → current node is LCA (split point)
 *
 * Example:
 * BST: [6,2,8,0,4,7,9]
 * p = 2, q = 4 → LCA = 2
 *
 * Time Complexity: O(h)
 * Space Complexity: O(1)
 */