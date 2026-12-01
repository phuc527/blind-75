# Day 54 · Coin Change

[#322 · Medium](https://leetcode.com/problems/coin-change/)

## Ý tưởng

dp[a] = min(dp[a - c] + 1) với mọi đồng xu c. Tính từ dưới lên, bắt đầu từ dp[0] = 0. Greedy (lấy xu lớn trước) sai với các bộ xu như [1,3,4].

## Độ phức tạp

Time O(amount · số loại xu) · Space O(amount)

## Code

```js
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}
```
