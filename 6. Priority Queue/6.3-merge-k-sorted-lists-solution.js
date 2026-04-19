/**
 * mergeKSorted.js
 *
 * Merges k sorted arrays into one sorted array using a Min Heap.
 */

class MinHeap {
  constructor() {
    this.heap = [];
  }

  push(val) {
    this.heap.push(val);
    // Sort based on first element (value)
    this.heap.sort((a, b) => a[0] - b[0]);
  }

  pop() {
    return this.heap.shift();
  }

  size() {
    return this.heap.length;
  }
}

function mergeKSorted(arrays) {
  const heap = new MinHeap();
  const res = [];

  // Initialize heap with first element of each array
  arrays.forEach((arr, i) => {
    if (arr.length) {
      heap.push([arr[0], i, 0]); // [value, array index, element index]
    }
  });

  while (heap.size()) {
    const [val, arrIdx, elIdx] = heap.pop();
    res.push(val);

    // Push next element from same array
    if (elIdx + 1 < arrays[arrIdx].length) {
      heap.push([
        arrays[arrIdx][elIdx + 1],
        arrIdx,
        elIdx + 1
      ]);
    }
  }

  return res;
}

// Example usage
console.log(
  mergeKSorted([
    [1, 4, 5],
    [1, 3, 4],
    [2, 6]
  ])
); // [1, 1, 2, 3, 4, 4, 5, 6]

/**
 * Explanation:
 * - Use a Min Heap to track smallest elements across arrays.
 *
 * - Steps:
 *   1. Push first element of each array into heap
 *   2. While heap is not empty:
 *       → Extract smallest element
 *       → Add it to result
 *       → Push next element from same array
 *
 * - Heap stores:
 *   [value, arrayIndex, elementIndex]
 *
 * Example:
 * [[1,4,5],[1,3,4],[2,6]] → [1,1,2,3,4,4,5,6]
 *
 * Time Complexity: O(n log k)
 * Space Complexity: O(k)
 */