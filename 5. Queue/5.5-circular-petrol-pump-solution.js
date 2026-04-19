/**
 * circularTour.js
 *
 * Finds the starting petrol pump index from which a full circular
 * tour can be completed.
 */

function circularTour(petrol, distance) {
  let start = 0;
  let curr = 0;
  let total = 0;

  for (let i = 0; i < petrol.length; i++) {
    const diff = petrol[i] - distance[i];

    curr += diff;
    total += diff;

    // If current fuel becomes negative, reset start
    if (curr < 0) {
      start = i + 1;
      curr = 0;
    }
  }

  // If total fuel is non-negative, return start index
  return total >= 0 ? start : -1;
}

// Example usage
console.log(circularTour([4, 6, 7, 4], [6, 5, 3, 5])); // 1

/**
 * Explanation:
 * - Each station provides petrol[i] and requires distance[i].
 *
 * - Track:
 *   → curr  = current fuel balance
 *   → total = overall fuel balance
 *   → start = candidate starting index
 *
 * - Traverse all stations:
 *   → Add (petrol - distance) to curr and total
 *   → If curr < 0:
 *       - Cannot reach next station from current start
 *       - Move start to next index
 *       - Reset curr
 *
 * - After traversal:
 *   → If total < 0 → impossible → return -1
 *   → Else → return valid start index
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */