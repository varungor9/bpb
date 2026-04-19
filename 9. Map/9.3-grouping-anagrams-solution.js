/**
 * groupAnagrams.js
 *
 * Groups words that are anagrams of each other.
 */

function groupAnagrams(words) {
  const map = new Map();

  for (const word of words) {
    // Sort characters to form a key (signature)
    const key = word.split('').sort().join('');

    if (!map.has(key)) {
      map.set(key, []);
    }

    map.get(key).push(word);
  }

  return Array.from(map.values());
}

// Example usage
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
// Output: [["eat","tea","ate"],["tan","nat"],["bat"]]

/**
 * Explanation:
 * - Each word is transformed into a sorted string:
 *   → "eat" → "aet"
 *   → "tea" → "aet"
 *
 * - Words with the same sorted form are anagrams.
 *
 * - Use a Map:
 *   → key = sorted word
 *   → value = list of anagrams
 *
 * Example:
 * ["eat","tea","tan","ate","nat","bat"]
 * → [["eat","tea","ate"],["tan","nat"],["bat"]]
 *
 * Time Complexity: O(n × k log k)
 *   → n = number of words
 *   → k = max word length
 *
 * Space Complexity: O(n × k)
 */