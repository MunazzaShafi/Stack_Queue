Approach: Stack

We use a Stack to remove adjacent duplicate characters from the string. We traverse the string character by character and compare each character with the top element of the stack.

If the current character is the same as the top character of the stack, we remove the top element using pop(). Otherwise, we add the current character to the stack using push().

After processing all characters, we use join("") to convert the stack into a string and return the final result.
Complexity Analysis
- Time Complexity: O(n) – We traverse the string once, and each character is pushed and popped at most once.
- Space Complexity: O(n) – We use a stack to store characters.

Key Concept: Stack helps remove adjacent duplicates efficiently because each new character is compared with the most recently added character.