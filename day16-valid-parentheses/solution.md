# Day 16 · Valid Parentheses

[#20 · Easy](https://leetcode.com/problems/valid-parentheses/)

## Ý tưởng

Stack: gặp ngoặc mở thì push. Gặp ngoặc đóng thì pop và kiểm tra có khớp loại không. Cuối cùng stack phải rỗng.

## Độ phức tạp

Time O(n) · Space O(n)

## Code

```js
function isValid(s) {
  const pair = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const c of s) {
    if (c in pair) {
      if (stack.pop() !== pair[c]) return false;
    } else stack.push(c);
  }
  return stack.length === 0;
}
```
