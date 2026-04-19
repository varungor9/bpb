/**
 * findAbsentees.js
 *
 * Finds names of people who registered but did not attend.
 */

function findAbsentees(registered, attended) {
  const regSet = new Set(registered);
  const attSet = new Set(attended);

  // Find names present in registered but not in attended
  const absentees = [...regSet].filter(name => !attSet.has(name));

  // Return sorted list
  return absentees.sort();
}

// Example usage
console.log(
  findAbsentees(
    ["Alice", "Bob", "Charlie", "David"],
    ["Bob", "David"]
  )
); // ["Alice", "Charlie"]

/**
 * Explanation:
 * - Convert arrays to sets for fast lookup.
 *
 * - Use filter to perform set difference:
 *   → Keep names that are in registered but NOT in attended
 *
 * - Sort the result alphabetically.
 *
 * Example:
 * Registered: ["Alice","Bob","Charlie"]
 * Attended: ["Bob"]
 * → ["Alice","Charlie"]
 *
 * Time Complexity: O(n log n) (due to sorting)
 * Space Complexity: O(n)
 */