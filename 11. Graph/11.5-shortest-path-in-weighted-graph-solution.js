/**
 * dijkstra.js
 *
 * Finds the shortest distance from start to target
 * using Dijkstra’s algorithm (non-negative weights).
 */

function dijkstra(n, edges, start, target) {
  const graph = new Map();

  // Build adjacency list
  for (const [u, v, w] of edges) {
    if (!graph.has(u)) graph.set(u, []);
    if (!graph.has(v)) graph.set(v, []);
    graph.get(u).push([v, w]);
    graph.get(v).push([u, w]); // Undirected graph
  }

  const dist = Array(n).fill(Infinity);
  dist[start] = 0;

  const pq = [[0, start]]; // [distance, node]

  while (pq.length) {
    // Simple priority queue using sort
    pq.sort((a, b) => a[0] - b[0]);
    const [d, node] = pq.shift();

    // Early exit if target reached
    if (node === target) return d;

    // Skip outdated entries
    if (d > dist[node]) continue;

    for (const [next, w] of graph.get(node) || []) {
      const newDist = d + w;

      if (newDist < dist[next]) {
        dist[next] = newDist;
        pq.push([newDist, next]);
      }
    }
  }

  return dist[target];
}

// Example usage
console.log(
  dijkstra(
    5,
    [
      [0, 1, 2],
      [1, 2, 4],
      [0, 3, 1],
      [3, 2, 2],
      [2, 4, 1]
    ],
    0,
    4
  )
); // 4

/**
 * Explanation:
 * - Represent graph using adjacency list.
 *
 * - Maintain distance array:
 *   → dist[i] = shortest known distance from start to i
 *
 * - Use a priority queue (min-heap):
 *   → Always process node with smallest distance first
 *
 * - For each node:
 *   → Relax edges (update distances if shorter path found)
 *
 * - Stop early if target is reached.
 *
 * Example:
 * Shortest path from 0 → 4 = 4
 *
 * Time Complexity: O((V + E) log V) (ideal heap)
 * Space Complexity: O(V + E)
 */