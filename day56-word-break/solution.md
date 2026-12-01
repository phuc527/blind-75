# Day 56 · Word Break

[#139 · Medium](https://leetcode.com/problems/word-break/)

## Ý tưởng

dp[i] = true nếu s[0..i) tách được, tức là có j với dp[j] đúng và s[j..i) nằm trong dict. Dùng Set để tra cứu O(1).

## Độ phức tạp

Time O(n² · L) (do slice) · Space O(n)

## Code

```js
function wordBreak(s, wordDict) {
  const dict = new Set(wordDict);
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && dict.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
    }
  }
  return dp[s.length];
}
```
