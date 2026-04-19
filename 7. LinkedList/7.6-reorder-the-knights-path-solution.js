/**
 * reorderList.js
 *
 * Reorders a linked list in-place:
 * L0 → L1 → L2 → ... → Ln
 * becomes:
 * L0 → Ln → L1 → Ln-1 → L2 → Ln-2 ...
 */

// Definition for singly-linked list node
class Node {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function reorderList(head) {
  if (!head || !head.next) return;

  // Step 1: Find middle of the list
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Step 2: Reverse second half
  let prev = null;
  let curr = slow.next;
  slow.next = null;

  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }

  // Step 3: Merge two halves
  let first = head;
  let second = prev;

  while (second) {
    const tmp1 = first.next;
    const tmp2 = second.next;

    first.next = second;
    second.next = tmp1;

    first = tmp1;
    second = tmp2;
  }
}

// Example usage
const head = new Node(1,
  new Node(2,
    new Node(3,
      new Node(4,
        new Node(5)
      )
    )
  )
);

reorderList(head);

// Print result
let curr = head;
const result = [];
while (curr) {
  result.push(curr.val);
  curr = curr.next;
}
console.log(result); // [1, 5, 2, 4, 3]

/**
 * Explanation:
 * - Step 1: Find middle using slow & fast pointers
 * - Step 2: Reverse second half of the list
 * - Step 3: Merge both halves alternately
 *
 * Example:
 * [1,2,3,4,5] → [1,5,2,4,3]
 *
 * - Combines three key linked list techniques:
 *   → Middle finding
 *   → Reversal
 *   → Merging
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */