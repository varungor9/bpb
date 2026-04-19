/**
 * mergeTwoLists.js
 *
 * Merges two sorted linked lists into one sorted list.
 */

// Definition for singly-linked list node
class Node {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function mergeTwoLists(l1, l2) {
  const dummy = new Node(0);
  let tail = dummy;

  while (l1 && l2) {
    if (l1.val < l2.val) {
      tail.next = l1;
      l1 = l1.next;
    } else {
      tail.next = l2;
      l2 = l2.next;
    }
    tail = tail.next;
  }

  // Attach remaining nodes
  tail.next = l1 || l2;

  return dummy.next;
}

// Example usage
const l1 = new Node(1, new Node(3, new Node(5)));
const l2 = new Node(2, new Node(4, new Node(6)));

let merged = mergeTwoLists(l1, l2);
let result = [];
while (merged) {
  result.push(merged.val);
  merged = merged.next;
}
console.log(result); // [1, 2, 3, 4, 5, 6]

/**
 * Explanation:
 * - Use a dummy node to simplify list construction.
 *
 * - Traverse both lists:
 *   → Compare current nodes
 *   → Attach smaller node to result
 *   → Move pointer forward
 *
 * - After loop:
 *   → Attach remaining nodes from either list
 *
 * Example:
 * l1 = [1,3,5], l2 = [2,4,6]
 * → [1,2,3,4,5,6]
 *
 * Time Complexity: O(n + m)
 * Space Complexity: O(1)
 */