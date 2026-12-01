# Day 65 · Non-overlapping Intervals

[#435 · Medium](https://leetcode.com/problems/non-overlapping-intervals/)

## Ý tưởng

Greedy: sort theo điểm cuối, luôn giữ interval kết thúc sớm nhất vì nó chừa nhiều chỗ nhất cho các interval sau. Interval nào chồng với cái vừa giữ thì xóa.

## Độ phức tạp

Time O(n log n) · Space O(1)

## Code

```js
function eraseOverlapIntervals(intervals) {
  intervals.sort((a, b) => a[1] - b[1]);
  let count = 0;
  let end = -Infinity;
  for (const [s, e] of intervals) {
    if (s >= end) end = e;
    else count++;
  }
  return count;
}
```
