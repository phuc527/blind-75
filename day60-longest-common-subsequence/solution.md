# Day 60 · Longest Common Subsequence

[#1143 · Medium](https://leetcode.com/problems/longest-common-subsequence/)

## Ý tưởng

DP 2 chiều: ký tự khớp thì dp[i][j] = dp[i-1][j-1] + 1, không khớp thì max(dp[i-1][j], dp[i][j-1]). Chỉ cần giữ hàng trước.

## Độ phức tạp

Time O(m · n) · Space O(n)

## Code

```js
function longestCommonSubsequence(text1, text2) {
  const n = text2.length;
  let prev = new Array(n + 1).fill(0);
  for (let i = 1; i <= text1.length; i++) {
    const cur = new Array(n + 1).fill(0);
    for (let j = 1; j <= n; j++) {
      cur[j] =
        text1[i - 1] === text2[j - 1]
          ? prev[j - 1] + 1
          : Math.max(prev[j], cur[j - 1]);
    }
    prev = cur;
  }
  return prev[n];
}
```
