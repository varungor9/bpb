/**
 * evalPostfix.js
 *
 * Evaluates a postfix (Reverse Polish Notation) expression.
 */

function evalPostfix(exp) {
  const stack = [];
  const tokens = exp.split(' ');

  for (let token of tokens) {
    // If token is a number, push to stack
    if (!isNaN(token)) {
      stack.push(Number(token));
    } else {
      // Pop two operands
      const b = stack.pop();
      const a = stack.pop();

      // Apply operator
      switch (token) {
        case '+':
          stack.push(a + b);
          break;
        case '-':
          stack.push(a - b);
          break;
        case '*':
          stack.push(a * b);
          break;
        case '/':
          stack.push(a / b);
          break;
      }
    }
  }

  return stack.pop();
}

// Example usage
console.log(evalPostfix("2 3 1 * + 9 -")); // -4

/**
 * Explanation:
 * - Split the expression into tokens.
 * - Use a stack to evaluate:
 *
 *   → If token is a number → push to stack
 *   → If token is an operator:
 *       - Pop two values (a, b)
 *       - Apply operation (a operator b)
 *       - Push result back
 *
 * - Continue until one value remains.
 *
 * Example:
 * "2 3 1 * + 9 -" → ((2 + (3 * 1)) - 9) = -4
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */