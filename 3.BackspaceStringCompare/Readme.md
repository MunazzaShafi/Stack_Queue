### 844. Backspace String Compare

**Approach: Stack**

**Description:**

This solution uses a Stack to process both strings and compare their final results. A helper function `processString()` handles the backspace operation for each string.

- Loop through each character of the string.
- If the character is `#`, remove the last character from the stack using `pop()`, but only if the stack is not empty.
- Otherwise, add the character to the stack using `push()`.
- After processing both strings, convert the stacks into strings using `join('')`.
- Compare the final strings using `===` and return `true` if they are equal; otherwise, return `false`.

**Complexity Analysis:**
- **Time Complexity:** O(n + m), where n and m are the lengths of the two strings. Each character is processed once.
- **Space Complexity:** O(n + m), because two stacks are used to store the processed characters.

**Key Concepts:** Stack, String Manipulation, Helper Function.