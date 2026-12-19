### Approach: Stack

We use a Stack to keep track of the indexes of opening parentheses `(` and an array to store the characters of the string.

First, we convert the string into an array using `split("")` because strings are immutable in JavaScript, while arrays allow us to modify individual characters.

We traverse the array character by character:

- If we find an opening parenthesis `(`, we push its index into the Stack.
- If we find a closing parenthesis `)` and the Stack is not empty, we pop the last opening parenthesis index because we have found a valid pair.
- If the Stack is empty, it means there is no matching opening parenthesis, so we replace the current closing parenthesis with an empty string.
- All lowercase characters are kept unchanged.

After traversing the string, any indexes remaining in the Stack represent unmatched opening parentheses. We remove them by replacing those positions with empty strings.

Finally, we use `join("")` to convert the array back into a string and return the valid result.

### Complexity Analysis
- **Time Complexity:** O(n) – We traverse the string once, and each parenthesis is pushed and popped at most once.
- **Space Complexity:** O(n) – We use an array and a Stack to store characters and indexes.

**Key Concept:** The Stack helps us identify unmatched opening parentheses, while the array allows us to remove invalid parentheses without affecting the remaining characters.S