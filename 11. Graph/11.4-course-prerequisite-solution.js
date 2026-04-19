/**
 * canFinish.js
 *
 * Determines if all courses can be finished given prerequisites.
 * (Cycle detection in a directed graph using DFS)
 */

function canFinish(numCourses, prerequisites) {
  const graph = new Map();

  // Build adjacency list
  for (const [a, b] of prerequisites) {
    if (!graph.has(a)) graph.set(a, []);
    graph.get(a).push(b);
  }

  const visiting = new Set(); // Nodes in current DFS path
  const visited = new Set();  // Fully processed nodes

  function dfs(course) {
    // Cycle detected
    if (visiting.has(course)) return false;

    // Already processed
    if (visited.has(course)) return true;

    visiting.add(course);

    for (const pre of graph.get(course) || []) {
      if (!dfs(pre)) return false;
    }

    visiting.delete(course);
    visited.add(course);

    return true;
  }

  // Check all courses
  for (let i = 0; i < numCourses; i++) {
    if (!dfs(i)) return false;
  }

  return true;
}

// Example usage
console.log(canFinish(2, [[1, 0]]));       // true
console.log(canFinish(2, [[1, 0], [0, 1]])); // false

/**
 * Explanation:
 * - Represent courses as a directed graph.
 *
 * - Use DFS to detect cycles:
 *   → visiting: nodes in current recursion stack
 *   → visited: nodes already processed
 *
 * - If a node is revisited while in "visiting":
 *   → cycle exists → cannot finish courses
 *
 * Example:
 * [1,0], [0,1] → cycle → false
 *
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 */