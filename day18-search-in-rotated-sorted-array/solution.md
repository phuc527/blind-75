# Day 18 · Search in Rotated Sorted Array

[#33 · Medium](https://leetcode.com/problems/search-in-rotated-sorted-array/)

## Ý tưởng

Binary search: tại m, luôn có ít nhất 1 nửa đã sort. Kiểm tra target có nằm trong khoảng của nửa sort đó không để quyết định đi trái hay phải.

## Độ phức tạp

Time O(log n) · Space O(1)

## Code

```js
function search(nums, target) {
  let l = 0;
  let r = nums.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (nums[m] === target) return m;
    if (nums[l] <= nums[m]) {
      if (nums[l] <= target && target < nums[m]) r = m - 1;
      else l = m + 1;
    } else {
      if (nums[m] < target && target <= nums[r]) l = m + 1;
      else r = m - 1;
    }
  }
  return -1;
}
```
