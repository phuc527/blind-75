# Day 64 · Merge Intervals

[#56 · Medium](https://leetcode.com/problems/merge-intervals/)

## Ý tưởng

Sort theo điểm đầu. Nếu interval hiện tại bắt đầu trước khi interval cuối trong kết quả kết thúc thì nới rộng điểm cuối, không thì thêm interval mới.

## Độ phức tạp

Time O(n log n) · Space O(n)

## Code

```js
function merge(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const res = [intervals[0]];
  for (const [s, e] of intervals.slice(1)) {
    const last = res[res.length - 1];
    if (s <= last[1]) last[1] = Math.max(last[1], e);
    else res.push([s, e]);
  }
  return res;
}
```
