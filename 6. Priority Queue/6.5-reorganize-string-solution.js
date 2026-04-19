/**
 * reorganizeString.js
 *
 * Rearranges a string so that no two adjacent characters are the same.
 * Returns empty string if not possible.
 */

function reorganizeString(s) {
  const freq = {};

  // Count frequency of each character
  for (let ch of s) {
    freq[ch] = (freq[ch] || 0) + 1;
  }

  // Max heap (simulated using sorting)
  const heap = Object.entries(freq).sort((a, b) => b[1] - a[1]);

  let res = '';
  let prev = null;

  while (heap.length > 0) {
    let [ch, count] = heap.shift();

    // Append current character
    res += ch;
    count--;

    // Push previous character back into heap if exists
    if (prev) {
      heap.push(prev);
    }

    // Update prev if current still has remaining count
    prev = count > 0 ? [ch, count] : null;

    // Re-sort to maintain max heap behavior
    heap.sort((a, b) => b[1] - a[1]);
  }

  return res.length === s.length ? res : '';
}

// Example usage
console.log(reorganizeString("aab")); // "aba"
console.log(reorganizeString("aaab")); // ""

/**
 * Explanation:
 * - Count frequency of each character.
 *
 * - Use a max-priority queue (simulated via sorting):
 *   → Always pick the character with highest frequency
 *
 * - To avoid adjacent duplicates:
 *   → Store previous character temporarily
 *   → Reinsert it only after using a different character
 *
 * - If result length < original length:
 *   → Not possible → return ""
 *
 * Example:
 * "aab" → "aba"
 *
 * Time Complexity: O(n log 26) ≈ O(n)
 * Space Complexity: O(1)
 */