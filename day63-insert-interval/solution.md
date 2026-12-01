# Day 63 · Insert Interval

[#57 · Medium](https://leetcode.com/problems/insert-interval/)

## Ý tưởng

Chia 3 đoạn: các interval kết thúc trước new (giữ nguyên), các interval chồng với new (gộp min/max), các interval còn lại (giữ nguyên).

## Độ phức tạp

Time O(n) · Space O(n)

## Code

```js
function insert(intervals, newInterval) {
  const res = [];
  const n = intervals.length;
  let i = 0;
  while (i < n && intervals[i][1] < newInterval[0]) res.push(intervals[i++]);
  let [s, e] = newInterval;
  while (i < n && intervals[i][0] <= e) {
    s = Math.min(s, intervals[i][0]);
    e = Math.max(e, intervals[i][1]);
    i++;
  }
  res.push([s, e]);
  while (i < n) res.push(intervals[i++]);
  return res;
}
```
