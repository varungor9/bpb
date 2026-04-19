/**
 * copyRandomList.js
 *
 * Creates a deep copy of a linked list where each node
 * has an additional random pointer.
 */

// Definition for linked list node with random pointer
class Node {
  constructor(val, next = null, random = null) {
    this.val = val;
    this.next = next;
    this.random = random;
  }
}

function copyRandomList(head) {
  if (!head) return null;

  // Step 1: Interleave cloned nodes
  let curr = head;
  while (curr) {
    const clone = new Node(curr.val);
    clone.next = curr.next;
    curr.next = clone;
    curr = clone.next;
  }

  // Step 2: Assign random pointers
  curr = head;
  while (curr) {
    if (curr.random) {
      curr.next.random = curr.random.next;
    }
    curr = curr.next.next;
  }

  // Step 3: Detach cloned list
  curr = head;
  const cloneHead = head.next;

  while (curr) {
    const clone = curr.next;
    curr.next = clone.next;
    clone.next = clone.next ? clone.next.next : null;
    curr = curr.next;
  }

  return cloneHead;
}

// Example usage (basic structure)
const node1 = new Node(1);
const node2 = new Node(2);
node1.next = node2;
node1.random = node2;
node2.random = node2;

const copied = copyRandomList(node1);
console.log(copied.val); // 1

/**
 * Explanation:
 * - Step 1: Insert cloned nodes between original nodes
 *   → Original: A → B → C
 *   → Modified: A → A' → B → B' → C → C'
 *
 * - Step 2: Assign random pointers:
 *   → clone.random = original.random.next
 *
 * - Step 3: Separate original and cloned lists
 *
 * - This avoids using extra space for mapping.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */