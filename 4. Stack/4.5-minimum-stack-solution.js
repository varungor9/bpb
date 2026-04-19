/**
 * MinStack.js
 *
 * Stack that supports push, pop, top, and retrieving
 * the minimum element in constant time.
 */

class MinStack {
  constructor() {
    this.stack = [];
    this.minStack = [];
  }

  push(x) {
    this.stack.push(x);

    // Push the current minimum
    this.minStack.push(
      this.minStack.length === 0
        ? x
        : Math.min(x, this.minStack[this.minStack.length - 1])
    );
  }

  pop() {
    this.stack.pop();
    this.minStack.pop();
  }

  top() {
    return this.stack[this.stack.length - 1];
  }

  getMin() {
    return this.minStack[this.minStack.length - 1];
  }
}

// Example usage
const minStack = new MinStack();
minStack.push(5);
minStack.push(2);
minStack.push(8);
console.log(minStack.getMin()); // 2
minStack.pop();
console.log(minStack.top());    // 2
console.log(minStack.getMin()); // 2

/**
 * Explanation:
 * - Maintain two stacks:
 *   1. stack → stores all elements
 *   2. minStack → stores minimum at each level
 *
 * - On push:
 *   → Insert element into stack
 *   → Insert min(current, previous min) into minStack
 *
 * - On pop:
 *   → Remove from both stacks
 *
 * - getMin():
 *   → Return top of minStack (current minimum)
 *
 * Time Complexity: O(1) per operation
 * Space Complexity: O(n)
 */