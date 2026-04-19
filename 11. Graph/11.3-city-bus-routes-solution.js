/**
 * minBuses.js
 *
 * Finds the minimum number of steps (buses/edges)
 * to reach from start to target using BFS.
 */

function minBuses(n, routes, start, target) {
  const graph = new Map();

  // Build adjacency list
  for (const [a, b] of routes) {
    if (!graph.has(a)) graph.set(a, []);
    if (!graph.has(b)) graph.set(b, []);
    graph.get(a).push(b);
    graph.get(b).push(a);
  }

  const visited = new Set([start]);
  const queue = [[start, 0]]; // [node, distance]

  while (queue.length) {
    const [node, dist] = queue.shift();

    // Target reached
    if (node === target) return dist;

    for (const next of graph.get(node) || []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([next, dist + 1]);
      }
    }
  }

  return -1; // Target not reachable
}

// Example usage
console.log(minBuses(5, [[1,2],[2,3],[3,4],[4,5]], 1, 5)); // 4

/**
 * Explanation:
 * - Represent routes as an undirected graph.
 *
 * - Use BFS (Breadth-First Search):
 *   → Start from `start`
 *   → Explore neighbors level by level
 *   → Track distance (number of steps)
 *
 * - First time reaching `target` gives shortest path.
 *
 * Example:
 * 1 → 2 → 3 → 4 → 5
 * Steps = 4
 *
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 */