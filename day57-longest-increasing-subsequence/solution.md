# Day 57 · Longest Increasing Subsequence

[#300 · Medium](https://leetcode.com/problems/longest-increasing-subsequence/)

## Ý tưởng

Patience sorting: tails[i] = phần tử cuối nhỏ nhất của các dãy tăng dài i+1. Với mỗi x, binary search vị trí đầu tiên có tails ≥ x rồi thay bằng x. Độ dài của tails là đáp án. Cách DP O(n²) dễ hiểu hơn nếu m muốn bắt đầu từ đó.

## Độ phức tạp

Time O(n log n) · Space O(n)

## Code

```js
function lengthOfLIS(nums) {
  const tails = [];
  for (const x of nums) {
    let l = 0;
    let r = tails.length;
    while (l < r) {
      const m = (l + r) >> 1;
      if (tails[m] < x) l = m + 1;
      else r = m;
    }
    tails[l] = x;
  }
  return tails.length;
}
```
