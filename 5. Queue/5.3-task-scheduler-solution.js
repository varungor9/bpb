/**
 * taskScheduler.js
 *
 * Simulates processing of tasks in a queue (FIFO order).
 */

function taskScheduler(jobs) {
  const queue = [...jobs];
  const executed = [];

  while (queue.length > 0) {
    // Process job from the front of the queue
    executed.push(queue.shift());
  }

  return executed;
}

// Example usage
console.log(taskScheduler(["A", "B", "C", "D"])); // ["A", "B", "C", "D"]

/**
 * Explanation:
 * - Use a queue (FIFO - First In, First Out).
 *
 * - Steps:
 *   → Copy jobs into a queue
 *   → While queue is not empty:
 *       - Remove first job using shift()
 *       - Add it to executed list
 *
 * - Final result is the order of execution.
 *
 * Example:
 * ["A", "B", "C"] → ["A", "B", "C"]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */