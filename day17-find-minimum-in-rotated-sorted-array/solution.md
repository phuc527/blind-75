# Day 17 · Find Minimum in Rotated Sorted Array

[#153 · Medium](https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/)

## Ý tưởng

Binary search, so sánh nums[m] với nums[r]. Nếu nums[m] > nums[r] thì min nằm bên phải m, ngược lại min nằm ở m hoặc bên trái.

## Độ phức tạp

Time O(log n) · Space O(1)

## Code

```js
function findMin(nums) {
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (nums[m] > nums[r]) l = m + 1;
    else r = m;
  }
  return nums[l];
}
```
