/**
 * compressString.js
 *
 * Compresses a string using character counts.
 * Returns the original string if compression is not shorter.
 */

function compressString(s) {
  let compressed = '';
  let count = 1;

  for (let i = 1; i <= s.length; i++) {
    if (s[i] === s[i - 1]) {
      count++;
    } else {
      compressed += s[i - 1] + count;
      count = 1;
    }
  }

  return compressed.length < s.length ? compressed : s;
}

// Example usage
console.log(compressString("aabcccccaaa")); // "a2b1c5a3"
console.log(compressString("abc"));         // "abc"

/**
 * Explanation:
 * - Traverse the string once.
 * - Count consecutive identical characters.
 * - When character changes:
 *   → Append previous character + count to result.
 *   → Reset count.
 *
 * - After traversal:
 *   → Compare compressed length with original.
 *   → Return shorter one.
 *
 * Example:
 * "aabcccccaaa" → "a2b1c5a3"
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */