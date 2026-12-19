### Approach: Two Counters

We use two variables, `open` and `moves`, to count unmatched parentheses and the minimum number of insertions required.

We traverse the string character by character. If the current character is an opening parenthesis `(`, we increment `open`. If it is a closing parenthesis `)` and an unmatched opening parenthesis is available, we decrement `open` to match the pair. Otherwise, we increment `moves` because a missing opening parenthesis needs to be inserted.

After traversing the string, we add the remaining value of `open` to `moves` because each unmatched opening parenthesis needs a closing parenthesis.

Finally, we return `moves + open` as the minimum number of insertions required to make the string valid.

### Complexity Analysis
- **Time Complexity:** O(n) – We traverse the string only once.
- **Space Complexity:** O(1) – We use only two variables, regardless of the input size.

**Key Concept:** Two counters are sufficient to track unmatched opening and closing parentheses without using an extra Stack.