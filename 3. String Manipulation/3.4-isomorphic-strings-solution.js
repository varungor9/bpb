/**
 * isIsomorphic.js
 *
 * Checks if two strings are isomorphic.
 */

function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;

  const map1 = new Map();
  const map2 = new Map();

  for (let i = 0; i < s.length; i++) {
    const a = s[i], b = t[i];

    // Check consistency in both directions
    if (
      (map1.has(a) && map1.get(a) !== b) ||
      (map2.has(b) && map2.get(b) !== a)
    ) {
      return false;
    }

    map1.set(a, b);
    map2.set(b, a);
  }

  return true;
}

// Example usage
console.log(isIsomorphic("egg", "add")); // true
console.log(isIsomorphic("foo", "bar")); // false

/**
 * Explanation:
 * - Two strings are isomorphic if characters in one string
 *   can be replaced to get the other string.
 *
 * - Use two maps to maintain one-to-one mapping:
 *   map1: s → t
 *   map2: t → s
 *
 * - For each character pair:
 *   → Ensure mappings are consistent in both directions.
 *   → If mismatch occurs, return false.
 *
 * Example:
 * "egg" → "add" → true
 * "foo" → "bar" → false
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */