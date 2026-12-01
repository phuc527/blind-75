# Day 61 · Maximum Subarray

[#53 · Medium](https://leetcode.com/problems/maximum-subarray/)

## Ý tưởng

Thuật toán Kadane: cur = max(x, cur + x), nghĩa là bắt đầu mảng con mới tại x nếu phần trước đang kéo tổng xuống.

## Độ phức tạp

Time O(n) · Space O(1)

## Code

```js
function maxSubArray(nums) {
  let best = nums[0];
  let cur = 0;
  for (const x of nums) {
    cur = Math.max(x, cur + x);
    best = Math.max(best, cur);
  }
  return best;
}
```
