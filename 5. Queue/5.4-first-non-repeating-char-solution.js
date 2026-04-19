/**
 * firstNonRepeating.js
 *
 * Finds the first non-repeating character at each step
 * in a stream of characters.
 */

function firstNonRepeating(s) {
  const freq = {};
  const q = [];
  const res = [];

  for (let ch of s) {
    // Update frequency
    freq[ch] = (freq[ch] || 0) + 1;

    // Add to queue
    q.push(ch);

    // Remove repeating characters from front
    while (q.length > 0 && freq[q[0]] > 1) {
      q.shift();
    }

    // Record result
    res.push(q.length > 0 ? q[0] : "-1");
  }

  return res;
}

// Example usage
console.log(firstNonRepeating("aabc")); // ["a", "-1", "b", "b"]

/**
 * Explanation:
 * - Maintain:
 *   → freq map for character counts
 *   → queue for order of appearance
 *
 * - For each character:
 *   → Update frequency
 *   → Push into queue
 *   → Remove elements from front if they repeat
 *
 * - The front of queue (if any) is the first non-repeating character.
 *
 * Example:
 * "aabc" → ["a", "-1", "b", "b"]
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1) (bounded by character set, e.g., 26 letters)
 */