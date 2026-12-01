# Day 12 · Best Time to Buy and Sell Stock

[#121 · Easy](https://leetcode.com/problems/best-time-to-buy-and-sell-stock/)

## Ý tưởng

Duyệt 1 lượt, nhớ giá thấp nhất đã gặp. Lợi nhuận nếu bán hôm nay = giá hôm nay - giá thấp nhất.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function maxProfit(prices) {
  let minPrice = Infinity;
  let best = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);
    best = Math.max(best, p - minPrice);
  }
  return best;
}
```
