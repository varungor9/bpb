/**
 * longestPalindrome.js
 *
 * Finds the longest palindromic substring in a given string.
 */

function longestPalindrome(s) {
  if (s.length < 2) return s;

  let start = 0, end = 0;

  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      l--;
      r++;
    }
    return [l + 1, r - 1];
  }

  for (let i = 0; i < s.length; i++) {
    // Odd-length palindrome
    const [l1, r1] = expand(i, i);

    // Even-length palindrome
    const [l2, r2] = expand(i, i + 1);

    if (r1 - l1 > end - start) {
      [start, end] = [l1, r1];
    }

    if (r2 - l2 > end - start) {
      [start, end] = [l2, r2];
    }
  }

  return s.substring(start, end + 1);
}

// Example usage
console.log(longestPalindrome("babad")); // "bab" or "aba"
console.log(longestPalindrome("cbbd"));  // "bb"

/**
 * Explanation:
 * - A palindrome reads the same forward and backward.
 *
 * - For each index, treat it as a center:
 *   1. Expand for odd-length palindromes (center at i)
 *   2. Expand for even-length palindromes (center between i and i+1)
 *
 * - Expand outward while characters match.
 * - Track the longest valid palindrome found.
 *
 * Example:
 * "babad" → "bab" or "aba"
 *
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 */