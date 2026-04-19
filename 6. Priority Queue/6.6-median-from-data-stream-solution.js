/**
 * MedianFinder.js
 *
 * Data structure to continuously add numbers and
 * retrieve the median efficiently.
 */

class MedianFinder {
  constructor() {
    this.low = [];  // Max-heap (simulated via sorting)
    this.high = []; // Min-heap (simulated via sorting)
  }

  addNum(num) {
    // Add to max-heap
    this.low.push(num);
    this.low.sort((a, b) => b - a);

    // Move largest from low to high
    this.high.push(this.low.shift());
    this.high.sort((a, b) => a - b);

    // Balance heaps
    if (this.high.length > this.low.length) {
      this.low.push(this.high.shift());
      this.low.sort((a, b) => b - a);
    }
  }

  findMedian() {
    if (this.low.length === this.high.length) {
      return (this.low[0] + this.high[0]) / 2;
    }
    return this.low[0];
  }
}

// Example usage
const mf = new MedianFinder();
mf.addNum(1);
mf.addNum(2);
console.log(mf.findMedian()); // 1.5
mf.addNum(3);
console.log(mf.findMedian()); // 2

/**
 * Explanation:
 * - Maintain two heaps:
 *   → low  (max-heap): smaller half of numbers
 *   → high (min-heap): larger half of numbers
 *
 * - On insertion:
 *   1. Add to low (max-heap)
 *   2. Move largest from low → high
 *   3. Rebalance so low has equal or one extra element
 *
 * - Median:
 *   → If equal sizes: average of both tops
 *   → Else: top of low
 *
 * Example:
 * Stream: [1,2,3]
 * → Medians: 1, 1.5, 2
 *
 * Time Complexity: O(log n) per insertion (ideal heap implementation)
 * Space Complexity: O(n)
 */