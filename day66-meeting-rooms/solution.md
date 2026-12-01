# Day 66 · Meeting Rooms

[#252 · Easy](https://leetcode.com/problems/meeting-rooms/)

## Ý tưởng

Sort theo giờ bắt đầu, rồi kiểm tra có cuộc họp nào bắt đầu trước khi cuộc họp trước nó kết thúc không.

## Độ phức tạp

Time O(n log n) · Space O(1)

## Code

```js
function canAttendMeetings(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < intervals[i - 1][1]) return false;
  }
  return true;
}
```
