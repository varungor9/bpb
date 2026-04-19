/**
 * isMirror.js
 *
 * Checks if two binary trees are mirror images of each other.
 */

// Definition for binary tree node
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

function isMirror(t1, t2) {
  // Both nodes are null → mirror
  if (!t1 && !t2) return true;

  // One is null, the other is not → not mirror
  if (!t1 || !t2) return false;

  // Check current value and recurse on opposite children
  return (
    t1.val === t2.val &&
    isMirror(t1.left, t2.right) &&
    isMirror(t1.right, t2.left)
  );
}

// Example usage
const tree1 = new TreeNode(1,
  new TreeNode(2),
  new TreeNode(3)
);

const tree2 = new TreeNode(1,
  new TreeNode(3),
  new TreeNode(2)
);

console.log(isMirror(tree1, tree2)); // true

/**
 * Explanation:
 * - Two trees are mirrors if:
 *   → Root values are equal
 *   → Left subtree of one equals right subtree of the other
 *   → Right subtree of one equals left subtree of the other
 *
 * - Recursively compare:
 *   (t1.left ↔ t2.right) and (t1.right ↔ t2.left)
 *
 * Example:
 *   1         1
 *  / \       / \
 * 2   3     3   2
 * → Mirror → true
 *
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */