# Day 67 · Meeting Rooms II

[#253 · Medium](https://leetcode.com/problems/meeting-rooms-ii/)

## Ý tưởng

Tách giờ bắt đầu và giờ kết thúc ra 2 mảng rồi sort. Duyệt các giờ bắt đầu: nếu chưa có cuộc họp nào kết thúc (start < ends[j]) thì cần thêm phòng, ngược lại thì dùng lại phòng vừa trống (j++).

## Độ phức tạp

Time O(n log n) · Space O(n)

## Code

```js
function minMeetingRooms(intervals) {
  const starts = intervals.map((x) => x[0]).sort((a, b) => a - b);
  const ends = intervals.map((x) => x[1]).sort((a, b) => a - b);
  let rooms = 0;
  let j = 0;
  for (let i = 0; i < starts.length; i++) {
    if (starts[i] < ends[j]) rooms++;
    else j++;
  }
  return rooms;
}
```
