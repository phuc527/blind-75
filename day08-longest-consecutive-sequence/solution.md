# Day 8 · Longest Consecutive Sequence

[#128 · Medium](https://leetcode.com/problems/longest-consecutive-sequence/)

## Ý tưởng

Bỏ vào Set. Chỉ bắt đầu đếm từ số n khi n-1 không có trong Set (n là đầu dãy), rồi đếm n+1, n+2, ... Mỗi số chỉ được đếm 1 lần.

## Độ phức tạp

Time O(n) · Space O(n)

## Code

```js
function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const n of set) {
    if (set.has(n - 1)) continue;
    let len = 1;
    while (set.has(n + len)) len++;
    best = Math.max(best, len);
  }
  return best;
}
```
