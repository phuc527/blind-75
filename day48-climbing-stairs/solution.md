# Day 48 · Climbing Stairs

[#70 · Easy](https://leetcode.com/problems/climbing-stairs/)

## Ý tưởng

ways(n) = ways(n-1) + ways(n-2), chính là dãy Fibonacci. Chỉ cần giữ 2 giá trị gần nhất.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function climbStairs(n) {
  let a = 1;
  let b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}
```
