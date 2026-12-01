# Day 53 · Decode Ways

[#91 · Medium](https://leetcode.com/problems/decode-ways/)

## Ý tưởng

dp[i] = (s[i] ≠ '0' ? dp[i-1] : 0) + (2 chữ số s[i-1..i] nằm trong 10..26 ? dp[i-2] : 0). Giống Climbing Stairs nhưng có thêm điều kiện.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function numDecodings(s) {
  let prev2 = 1;
  let prev1 = s[0] === "0" ? 0 : 1;
  for (let i = 1; i < s.length; i++) {
    let cur = 0;
    if (s[i] !== "0") cur += prev1;
    const two = Number(s.slice(i - 1, i + 1));
    if (two >= 10 && two <= 26) cur += prev2;
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}
```
