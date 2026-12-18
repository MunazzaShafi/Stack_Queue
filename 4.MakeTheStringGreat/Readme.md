Approach: Stack
We use a Stack to make the string good. We traverse the string character by character and compare each character with the top element of the stack.

If both characters are the same letter but have opposite cases (uppercase and lowercase), their ASCII values differ by 32. In this case, we remove the previous character using pop() and do not add the current character.

Otherwise, we push the current character into the stack using push().

After processing all characters, we use join("") to convert the stack into a string and return the final result.
Complexity Analysis
- Time Complexity: O(n) – We traverse the string once, and each character is pushed and popped at most once.
- Space Complexity: O(n) – We use a stack to store characters.