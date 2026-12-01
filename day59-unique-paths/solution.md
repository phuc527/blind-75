# Day 59 · Unique Paths

[#62 · Medium](https://leetcode.com/problems/unique-paths/)

## Ý tưởng

paths[i][j] = paths[i-1][j] + paths[i][j-1]. Chỉ cần 1 hàng: dp[j] += dp[j-1]. Cách khác là dùng tổ hợp C(m+n-2, m-1).

## Độ phức tạp

Time O(m · n) · Space O(n)

## Code

```js
function uniquePaths(m, n) {
  const dp = new Array(n).fill(1);
  for (let i = 1; i < m; i++) for (let j = 1; j < n; j++) dp[j] += dp[j - 1];
  return dp[n - 1];
}
```
