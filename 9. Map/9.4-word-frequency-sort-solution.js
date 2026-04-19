/**
 * frequencySort.js
 *
 * Sorts words based on frequency (descending),
 * and lexicographically (ascending) if frequencies are equal.
 */

function frequencySort(words) {
  const map = new Map();

  // Build frequency map
  for (const w of words) {
    map.set(w, (map.get(w) || 0) + 1);
  }

  // Sort based on frequency and lexicographical order
  return [...map.entries()]
    .sort((a, b) => {
      // Higher frequency first
      if (b[1] !== a[1]) return b[1] - a[1];
      // If same frequency → lexicographically smaller first
      return a[0].localeCompare(b[0]);
    })
    .map(([w]) => w);
}

// Example usage
console.log(frequencySort(["apple", "banana", "apple", "orange", "banana", "apple"]));
// Output: ["apple", "banana", "orange"]

/**
 * Explanation:
 * - Step 1: Count frequency of each word using a Map.
 *
 * - Step 2: Convert map to array of [word, frequency].
 *
 * - Step 3: Sort:
 *   → Primary: frequency (descending)
 *   → Secondary: word (lexicographically ascending)
 *
 * - Step 4: Extract only words from sorted entries.
 *
 * Example:
 * ["apple","banana","apple","orange","banana","apple"]
 * → apple:3, banana:2, orange:1
 * → ["apple","banana","orange"]
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */