# Day 58 · Combination Sum IV

[#377 · Medium](https://leetcode.com/problems/combination-sum-iv/)

## Ý tưởng

dp[t] = tổng dp[t - n] với mọi n trong nums. Vòng ngoài duyệt target, vòng trong duyệt nums, nên các hoán vị được đếm riêng. Đảo 2 vòng thì thành bài đếm tổ hợp (Coin Change II).

## Độ phức tạp

Time O(target · n) · Space O(target)

## Code

```js
function combinationSum4(nums, target) {
  const dp = new Array(target + 1).fill(0);
  dp[0] = 1;
  for (let t = 1; t <= target; t++) {
    for (const n of nums) if (n <= t) dp[t] += dp[t - n];
  }
  return dp[target];
}
```
