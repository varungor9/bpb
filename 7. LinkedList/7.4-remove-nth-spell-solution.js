/**
 * removeNthFromEnd.js
 *
 * Removes the nth node from the end of a linked list.
 */

// Definition for singly-linked list node
class Node {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function removeNthFromEnd(head, n) {
  const dummy = new Node(0);
  dummy.next = head;

  let fast = dummy;
  let slow = dummy;

  // Move fast pointer n steps ahead
  for (let i = 0; i < n; i++) {
    fast = fast.next;
  }

  // Move both pointers until fast reaches end
  while (fast.next) {
    fast = fast.next;
    slow = slow.next;
  }

  // Remove the nth node from end
  slow.next = slow.next.next;

  return dummy.next;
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

let updated = removeNthFromEnd(head, 2);
let result = [];
while (updated) {
  result.push(updated.val);
  updated = updated.next;
}
console.log(result); // [1, 2, 3, 5]

/**
 * Explanation:
 * - Use two pointers (fast & slow).
 * - Move fast pointer n steps ahead.
 * - Then move both until fast reaches end.
 * - slow will be just before the node to remove.
 *
 * - Use dummy node to handle edge cases (like removing head).
 *
 * Example:
 * [1,2,3,4,5], n = 2 → [1,2,3,5]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */