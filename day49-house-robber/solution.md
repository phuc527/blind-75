# Day 49 · House Robber

[#198 · Medium](https://leetcode.com/problems/house-robber/)

## Ý tưởng

dp[i] = max(dp[i-1], dp[i-2] + nums[i]): bỏ qua nhà i, hoặc cướp nhà i cộng với kết quả tốt nhất tới nhà i-2. Chỉ cần giữ 2 biến.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function rob(nums) {
  let prev = 0;
  let cur = 0;
  for (const x of nums) [prev, cur] = [cur, Math.max(cur, prev + x)];
  return cur;
}
```
