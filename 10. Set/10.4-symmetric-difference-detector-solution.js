/**
 * symmetricDifference.js
 *
 * Computes the symmetric difference between two arrays.
 * (Elements present in either set but not both)
 */

function symmetricDifference(a, b) {
  const setA = new Set(a);
  const setB = new Set(b);

  const result = [...setA]
    .filter(x => !setB.has(x)) // Elements only in A
    .concat(
      [...setB].filter(x => !setA.has(x)) // Elements only in B
    );

  // Return sorted result
  return result.sort((x, y) => x - y);
}

// Example usage
console.log(symmetricDifference([1, 2, 3], [2, 3, 4])); // [1, 4]

/**
 * Explanation:
 * - Convert arrays to sets for O(1) lookups.
 *
 * - Find:
 *   → Elements in A but not in B
 *   → Elements in B but not in A
 *
 * - Combine both results → symmetric difference.
 *
 * - Sort the final result.
 *
 * Example:
 * A = [1,2,3], B = [2,3,4]
 * → [1,4]
 *
 * Time Complexity: O(n log n) (due to sorting)
 * Space Complexity: O(n)
 */