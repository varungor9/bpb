/**
 * ladderLength.js
 *
 * Finds the length of the shortest transformation sequence
 * from beginWord to endWord using BFS.
 */

function ladderLength(beginWord, endWord, wordList) {
  const wordSet = new Set(wordList);

  // If endWord is not in dictionary, no transformation possible
  if (!wordSet.has(endWord)) return 0;

  const queue = [[beginWord, 1]]; // [current word, steps]

  while (queue.length) {
    const [word, steps] = queue.shift();

    if (word === endWord) return steps;

    // Try all one-letter transformations
    for (let i = 0; i < word.length; i++) {
      for (let c = 97; c <= 122; c++) {
        const newWord =
          word.slice(0, i) +
          String.fromCharCode(c) +
          word.slice(i + 1);

        if (wordSet.has(newWord)) {
          wordSet.delete(newWord); // Avoid revisiting
          queue.push([newWord, steps + 1]);
        }
      }
    }
  }

  return 0; // No valid transformation
}

// Example usage
console.log(
  ladderLength("hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"])
); // 5

/**
 * Explanation:
 * - Treat each word as a node in a graph.
 * - Edge exists if two words differ by one letter.
 *
 * - Use BFS:
 *   → Start from beginWord
 *   → Explore all one-letter transformations
 *   → Move level by level
 *
 * - First time reaching endWord gives shortest path.
 *
 * Example:
 * hit → hot → dot → dog → cog → length = 5
 *
 * Time Complexity: O(N × L²)
 *   → N = number of words
 *   → L = word length
 *
 * Space Complexity: O(N)
 */