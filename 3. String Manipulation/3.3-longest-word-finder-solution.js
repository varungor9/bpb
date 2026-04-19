/**
 * longestWord.js
 *
 * Finds the longest word in a given sentence.
 */

function longestWord(sentence) {
  const words = sentence.match(/\b[a-zA-Z]+\b/g) || [];
  let longest = '';

  for (let w of words) {
    if (w.length > longest.length) {
      longest = w;
    }
  }

  return longest;
}

// Example usage
console.log(longestWord("The quick brown fox jumped over the lazy dog"));

/**
 * Explanation:
 * - Extract words using regex: \b[a-zA-Z]+\b
 *   → Matches sequences of alphabetic characters.
 *
 * - Traverse all extracted words:
 *   → Keep track of the longest word found so far.
 *   → Update whenever a longer word is encountered.
 *
 * - Return the longest word.
 *
 * Example:
 * Input: "The quick brown fox"
 * Output: "quick"
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */